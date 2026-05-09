# LeaveEase - Leave Management System

## Description
LeaveEase is a full-stack Leave Management System built with the MERN stack.
It allows employees to apply for leaves, managers to approve/reject them,
and admins to manage all users and roles.

## Tech Stack
- Frontend: React.js, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT + bcrypt

## Roles
- Employee: Apply for leave, view leave history and balance
- Manager: View and approve/reject team leave requests
- Admin: Manage all users, change roles, view all leaves

## Features
- JWT Authentication
- Role-Based Access Control (RBAC)
- Apply Leave with type, date range and reason
- Approve/Reject leave requests
- Dashboard with real-time stats
- Admin panel for user management
- Responsive UI with Tailwind CSS

## How to Run

### Backend
cd backend
npm install
npm run dev

### Frontend
cd frontend
npm install
npm run dev

## Login Credentials for Testing
- Admin: admin@leavesync.com / 123456
- Register as Employee or Manager to test other roles