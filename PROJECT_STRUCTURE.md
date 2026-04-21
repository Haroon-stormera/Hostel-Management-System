# Hostel Management System - Project Overview

## 🎯 Project Summary

This is a **full-stack Hostel Management System** built according to the UML diagram specifications. It provides comprehensive features for managing hostel operations including:

- **Room & Bed Management** - Allocate students to rooms and beds
- **Student Management** - Maintain student records and information
- **Fee/Payment Tracking** - Manage and track fee payments
- **Complaint System** - Log and resolve student complaints
- **Staff Management** - Manage hostel staff
- **Role-Based Access Control** - Different permissions for Admin, Warden, Staff, and Students

---

## 📊 Project Structure

```
Hostel Management System/
│
├── backend/                          # Node.js + Express API Server
│   ├── src/
│   │   ├── database/
│   │   │   ├── connection.ts        # PostgreSQL connection config
│   │   │   └── schema.sql           # Database schema and tables
│   │   ├── models/                  # Data models
│   │   │   ├── User.ts              # User model & methods
│   │   │   ├── Student.ts           # Student model & methods
│   │   │   ├── Room.ts              # Room & Bed models
│   │   │   ├── Allocation.ts        # Student-to-Bed allocation
│   │   │   ├── Payment.ts           # Payment management
│   │   │   ├── Complaint.ts         # Complaint tracking
│   │   │   └── Hostel.ts            # Hostel & Staff models
│   │   ├── routes/                  # API endpoint routes
│   │   │   ├── auth.ts              # Login, Register, Current user
│   │   │   ├── students.ts          # Student CRUD operations
│   │   │   ├── rooms.ts             # Room & Bed management
│   │   │   ├── allocations.ts       # Bed allocation endpoints
│   │   │   └── services.ts          # Payments & Complaints
│   │   ├── middleware/
│   │   │   └── auth.ts              # JWT authentication & authorization
│   │   └── index.ts                 # Main server file
│   ├── package.json                 # Backend dependencies
│   ├── tsconfig.json                # TypeScript configuration
│   ├── Dockerfile                   # Docker containerization
│   ├── .env.example                 # Environment variables template
│   └── .gitignore
│
├── frontend/                        # React.js Web Application
│   ├── src/
│   │   ├── components/              # React components
│   │   │   └── (To be implemented)
│   │   ├── pages/                   # Page components
│   │   │   └── (To be implemented)
│   │   ├── services/                # API client & utilities
│   │   │   ├── api.ts               # API client class
│   │   │   ├── auth.ts              # Authentication utilities
│   │   │   └── validation.ts        # Form validation utilities
│   │   ├── App.tsx                  # Main app component
│   │   ├── main.tsx                 # Entry point
│   │   ├── index.css                # Global styles
│   │   └── App.css                  # App styles
│   ├── package.json                 # Frontend dependencies
│   ├── tsconfig.json                # TypeScript configuration
│   ├── vite.config.ts               # Vite build configuration
│   ├── Dockerfile                   # Docker containerization
│   ├── index.html                   # HTML template
│   └── .gitignore
│
├── docker-compose.yml               # Multi-container orchestration
├── README.md                        # Project documentation
├── SETUP_GUIDE.md                   # Installation & setup guide
├── API_DOCUMENTATION.md             # Complete API reference
└── PROJECT_STRUCTURE.md             # This file

```

---

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **CORS**: Enabled for cross-origin requests

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS (configured)
- **State Management**: (To be implemented - Context API or Redux)

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Version Control**: Git

---

## 🗄️ Database Schema

### Tables Overview

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| **users** | User authentication | id, name, email, password, role, hostel_id |
| **hostels** | Hostel information | id, name, location, address, contact |
| **students** | Student records | id, name, roll_number, email, hostel_id, user_id |
| **rooms** | Room management | id, room_number, floor, capacity, hostel_id |
| **beds** | Bed inventory | id, bed_number, room_id, status |
| **allocations** | Student allocations | id, student_id, bed_id, check_in, check_out, status |
| **payments** | Fee management | id, student_id, amount, type, status, due_date |
| **complaints** | Issue tracking | id, student_id, type, description, status, priority |
| **staffs** | Staff management | id, name, role, phone, hostel_id, user_id |

---

## 🔐 User Roles & Permissions

| Role | Permissions |
|------|-----------|
| **Super Admin** | Full system access, Create/Edit all entities, View all data |
| **Warden** | Manage hostel, students, rooms, payments, complaints |
| **Staff** | Handle complaints, assist students, view records |
| **Student** | View own profile, allocations, payments, submit complaints |

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Students
- `POST /api/students` - Create student
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Rooms
- `POST /api/rooms` - Create room
- `GET /api/rooms` - Get rooms
- `GET /api/rooms/available/:hostel_id` - Get available rooms
- `PUT /api/rooms/:id` - Update room
- `DELETE /api/rooms/:id` - Delete room

### Beds
- `POST /api/rooms/bed` - Create bed
- `GET /api/rooms/beds/:room_id` - Get beds by room
- `GET /api/rooms/beds/available/:room_id` - Get available beds
- `PUT /api/rooms/bed/:id` - Update bed

### Allocations
- `POST /api/allocations` - Allocate bed to student
- `GET /api/allocations` - Get all allocations
- `GET /api/allocations/student/:student_id` - Get student allocations
- `PUT /api/allocations/:id/checkout` - Check out student

### Payments
- `POST /api/services/payments` - Create payment record
- `GET /api/services/payments/student/:student_id` - Get student payments
- `GET /api/services/payments/pending` - Get pending payments
- `PUT /api/services/payments/:id` - Update payment

### Complaints
- `POST /api/services/complaints` - Submit complaint
- `GET /api/services/complaints` - Get all complaints
- `GET /api/services/complaints/student/:student_id` - Get student complaints
- `GET /api/services/complaints/pending` - Get pending complaints
- `PUT /api/services/complaints/:id` - Update complaint

---

## 🚀 Getting Started

### Quick Start (5 minutes)

1. **Install Dependencies**
   ```bash
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```

2. **Configure Database**
   - Create PostgreSQL database: `hostel_management`
   - Update `.env` with database credentials
   - Load schema: `psql -U postgres -d hostel_management -f backend/src/database/schema.sql`

3. **Start Services**
   ```bash
   # Terminal 1: Backend
   cd backend && npm run dev
   
   # Terminal 2: Frontend
   cd frontend && npm run dev
   ```

4. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - API Health: http://localhost:5000/api/health

For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)

---

## 📝 Implementation Status

### ✅ Completed
- Database schema and models
- API routes and endpoints
- Authentication middleware
- User, Student, Room, Bed, Allocation, Payment, Complaint models
- TypeScript configuration for backend and frontend
- Docker and Docker Compose setup
- Environment configuration

### 🔄 In Progress
- Frontend components (UI/UX)
- Form validation and error handling
- Request/response interceptors

### ⏳ TODO
- Student management dashboard
- Room allocation interface
- Payment tracking dashboard
- Complaint management system
- Reports and analytics
- Email notifications
- SMS alerts
- Unit tests
- Integration tests
- Production deployment
- API documentation (Swagger/OpenAPI)

---

## 🔧 Configuration Files

### Backend `.env`
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hostel_management
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

### Frontend `.env.local`
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| `README.md` | Project overview and features |
| `SETUP_GUIDE.md` | Installation and configuration guide |
| `API_DOCUMENTATION.md` | Complete API endpoint reference |
| `backend/src/database/schema.sql` | Database structure |
| `backend/src/models/*` | Data access layer |
| `backend/src/routes/*` | API endpoints |
| `frontend/src/services/api.ts` | API client |
| `frontend/src/services/auth.ts` | Authentication utilities |
| `docker-compose.yml` | Container orchestration |

---

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Introduction](https://jwt.io/introduction)
- [Vite Guide](https://vitejs.dev/guide/)

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Database connection failed | Check PostgreSQL is running, verify credentials in .env |
| Port already in use | Change PORT in .env or kill existing process |
| Module not found | Run `npm install` again |
| CORS errors | Ensure backend CORS middleware is enabled |
| Token expires quickly | Adjust JWT_EXPIRE in .env |

See [SETUP_GUIDE.md](SETUP_GUIDE.md#troubleshooting) for more troubleshooting tips.

---

## 📞 Support & Contact

For questions or issues:
1. Check the relevant documentation file
2. Review the API documentation
3. Check browser console for error details
4. Check backend logs for server errors

---

## 📄 License

This project is licensed under the MIT License.

---

## 🎉 Next Steps

1. Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for installation
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API endpoints
3. Start implementing frontend components
4. Add unit and integration tests
5. Deploy to production

Happy coding! 🚀
