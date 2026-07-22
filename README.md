# Mini ERP

A full-stack Business Management & Inventory System built using React, Express, PostgreSQL, and Prisma. This application helps businesses manage clients, inventory, stock movements, and sales orders with role-based access control.



## Features

- Secure JWT Authentication
- Role-Based Access (Administrator, Sales Executive, Warehouse Manager, Accounts Manager)
- Client Management (Add, Update, Search)
- Inventory Management
- Stock In / Stock Out Tracking
- Sales Order Management
- Dashboard Analytics
- Responsive Admin Interface



## Technology Stack

| Layer | Technology |
|--------|------------|
| Frontend | React + TypeScript + Vite |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT + bcrypt |



## User Roles

- Administrator
- Sales Executive
- Warehouse Manager
- Accounts Manager



## Modules

### Dashboard
- Business overview
- Client statistics
- Inventory summary
- Sales overview

### Client Management
- Add Client
- Update Client
- Search Client
- Follow-up Management

### Inventory Management
- Add Inventory Items
- Update Inventory
- Stock Monitoring
- Low Stock Alerts

### Sales Orders
- Create Orders
- Track Order Status
- Pending & Completed Orders
- Stock Updates


## Login Credentials

Password for all users:

```
Password@123
```

| Role | Email |
|------|-------|
| Administrator | admin@erp.local |
| Sales Executive | sales@erp.local |
| Warehouse Manager | warehouse@erp.local |
| Accounts Manager | accounts@erp.local |



## Local Setup

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Backend URL

```
http://localhost:4000
```



### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL

```
http://localhost:5173
```



## Environment Variables

### Backend

```
DATABASE_URL
JWT_SECRET
JWT_EXPIRES_IN
PORT
CORS_ORIGIN
```

### Frontend

```
VITE_API_URL
```



## Project Structure

```
NexFlow-ERP/
│
├── backend/
│   ├── prisma/
│   ├── src/
│
├── frontend/
│   ├── src/
│
├── postman/
│
└── README.md
```



## Future Enhancements

- Invoice Generation
- Email Notifications
- Reports & Analytics
- Product Images
- Multi-Warehouse Support
- Export to Excel/PDF



