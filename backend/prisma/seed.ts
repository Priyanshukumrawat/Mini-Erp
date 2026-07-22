import bcrypt from 'bcryptjs';
import { PrismaClient, Role, CustomerType, CustomerStatus, StockMovementType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const existingUsers = await prisma.user.count();
  if (existingUsers > 0 && process.env.FORCE_SEED !== 'true') {
    console.log('Users already exist — skipping seed (set FORCE_SEED=true to reset).');
    return;
  }

  await prisma.challanItem.deleteMany();
  await prisma.salesChallan.deleteMany();
  await prisma.stockMovement.deleteMany();
  await prisma.followUpNote.deleteMany();
  await prisma.product.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.user.deleteMany();
  await prisma.challanCounter.deleteMany();

  const password = await bcrypt.hash('Password@123', 10);

  const [admin, sales, warehouse, accounts] = await Promise.all([
    prisma.user.create({
      data: { email: 'admin@erp.local', password, name: 'System Administrator', role: Role.ADMIN },
    }),
    prisma.user.create({
      data: { email: 'sales@erp.local', password, name: 'Sales Executive', role: Role.SALES },
    }),
    prisma.user.create({
      data: { email: 'warehouse@erp.local', password, name: 'Warehouse Manager', role: Role.WAREHOUSE },
    }),
    prisma.user.create({
      data: { email: 'accounts@erp.local', password, name: 'Accounts Manager', role: Role.ACCOUNTS },
    }),
  ]);

  const customers = await Promise.all([
    prisma.customer.create({
  data: {
  name: 'Amit Verma',
  mobile: '9876501234',
  email: 'amit@vertextech.in',
  businessName: 'Vertex Technologies',
  gstNumber: '27AACCV1234A1Z5',
  customerType: CustomerType.WHOLESALE,
  address: 'Vijay Nagar, Indore',
  status: CustomerStatus.ACTIVE,
  followUpDate: new Date(Date.now() + 7 * 86400000),
  notes: 'Monthly bulk orders',
}
    }),
    prisma.customer.create({
    data: {
  name: 'Neha Sharma',
  mobile: '9827345610',
  email: 'neha@skyline.in',
  businessName: 'Skyline Distributors',
  customerType: CustomerType.RETAIL,
  address: 'AB Road, Indore',
  status: CustomerStatus.LEAD,
  followUpDate: new Date(Date.now() + 2 * 86400000),
  notes: 'Interested in office supplies',
}
    }),
    prisma.customer.create({
      data: {
  name: 'Rahul Mehta',
  mobile: '9893012345',
  email: 'rahul@novaelectronics.in',
  businessName: 'Nova Electronics',
  gstNumber: '23AACCN5678B1Z2',
  customerType: CustomerType.DISTRIBUTOR,
  address: 'Palasia, Indore',
  status: CustomerStatus.ACTIVE,
  notes: 'Priority corporate customer',
}
    }),
  ]);

  await prisma.followUpNote.create({
    data: {
      customerId: customers[1].id,
      note: 'Requested updated quotation.',
      createdById: sales.id,
    },
  });

  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Wireless Mouse',
sku: 'WM-101',
category: 'Accessories',
unitPrice: 799,
currentStock: 150,
minStockAlert: 25,
location: 'Warehouse A - Shelf 1',
      },
    }),
    prisma.product.create({
      data: {
        name: 'Mechanical Keyboard',
sku: 'MK-205',
category: 'Accessories',
unitPrice: 2499,
currentStock: 75,
minStockAlert: 15,
location: 'Warehouse A - Shelf 3',
      },
    }),
    prisma.product.create({
      data: {
       name: 'USB-C Dock',
sku: 'DOCK-310',
category: 'Computer Peripherals',
unitPrice: 3499,
currentStock: 18,
minStockAlert: 10,
location: 'Warehouse B - Shelf 2',
      },
    }),
    prisma.product.create({
      data: {
        name: 'Portable SSD 1TB',
sku: 'SSD-1TB',
category: 'Storage',
unitPrice: 6999,
currentStock: 40,
minStockAlert: 8,
location: 'Warehouse B - Shelf 5',
      },
    }),
  ]);

  for (const p of products) {
    await prisma.stockMovement.create({
      data: {
        productId: p.id,
        quantity: p.currentStock,
        type: StockMovementType.IN,
        reason: 'Initial Inventory Setup',
        createdById: warehouse.id,
      },
    });
  }

  await prisma.challanCounter.create({ data: { id: 1, counter: 0 } });

  console.log('Database initiated successfully.');
  console.log('Login credentials (password for all: Password@123):');
  console.log(`  Admin:     ${admin.email}`);
  console.log(`  Sales:     ${sales.email}`);
  console.log(`  Warehouse: ${warehouse.email}`);
  console.log(`  Accounts:  ${accounts.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
