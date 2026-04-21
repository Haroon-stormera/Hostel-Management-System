# Hostel Management System

A comprehensive full-stack application for managing hostel operations including room allocation, fee payments, complaint tracking, and staff management.

## 🏗️ Architecture

### Tech Stack
- **Backend**: Node.js + Express.js + TypeScript
- **Database**: PostgreSQL
- **Frontend**: React.js + TypeScript + Vite
- **Authentication**: JWT
- **API**: RESTful

### Project Structure

```
Hostel Management System/
├── backend/
│   ├── src/
│   │   ├── database/
│   │   │   ├── connection.ts      # Database connection
│   │   │   └── schema.sql         # Database schema
│   │   ├── models/                # Data models
│   │   │   ├── User.ts
│   │   │   ├── Student.ts
│   │   │   ├── Room.ts
│   │   │   ├── Allocation.ts
│   │   │   ├── Payment.ts
│   │   │   ├── Complaint.ts
│   │   │   └── Hostel.ts
│   │   ├── routes/                # API routes
│   │   │   └── auth.ts
│   │   ├── controllers/           # Business logic
│   │   ├── middleware/            # Auth & error handling
│   │   └── index.ts               # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/            # React components
│   │   ├── pages/                 # Page components
│   │   ├── services/              # API services
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
│
└── README.md
```

## 📋 Database Schema

### Core Tables
- **Users**: Authentication and authorization
- **Hostels**: Hostel information and details
- **Students**: Student data with guardian information
- **Rooms**: Room information and capacity
- **Beds**: Individual bed allocation within rooms
- **Allocations**: Student to bed assignments
- **Payments**: Fee tracking and payment status
- **Complaints**: Student complaints and issues
- **Staff**: Staff member information

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- PostgreSQL (v12+)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database credentials:
   ```env
   PORT=5000
   NODE_ENV=development
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=hostel_management
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=7d
   ```

4. **Create PostgreSQL Database**
   ```sql
   CREATE DATABASE hostel_management;
   ```

5. **Run database schema**
   ```bash
   psql -U postgres -d hostel_management -f src/database/schema.sql
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Application runs on `http://localhost:3000`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Health Check
- `GET /api/health` - Server health status

## 👥 User Roles

1. **Super Admin** - Full system access
2. **Warden** - Hostel-level management
3. **Staff** - Support and maintenance
4. **Student** - Student users

## 📦 Building for Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control (RBAC)
- CORS enabled
- Environment variables for sensitive data

## 📝 Next Steps

1. **Add more API routes** for students, rooms, payments, complaints
2. **Implement controllers** with business logic
3. **Build React components** for UI
4. **Add form validation** and error handling
5. **Implement pagination** for large datasets
6. **Add unit tests** with Jest
7. **Deploy** to cloud platform (AWS, Azure, Vercel)

## 🛠️ Development Commands

### Backend
```bash
npm run dev      # Start development server
npm run build    # Compile TypeScript
npm start        # Run compiled code
npm run migrate  # Run database migrations
npm test         # Run tests
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📚 Key Features to Implement

### Room Management Module
- Add/Edit/Delete rooms
- Room capacity and availability tracking
- Bed allocation visualization

### Student Management Module
- Student registration and profile
- Guardian information tracking
- Room allocation history

### Fee/Payment Module
- Create fee records
- Track payment status
- Generate fee reports
- Payment reminders

### Complaint Module
- Submit complaints
- Track complaint status
- Assign to staff
- Resolution tracking

### Reporting Module
- Occupancy reports
- Payment reports
- Complaint resolution time
- Staff performance reports

## 🐛 Troubleshooting

**Database Connection Error**
- Ensure PostgreSQL is running
- Check DB credentials in `.env`
- Verify database exists

**Port Already in Use**
- Change PORT in `.env` for backend
- Change port in `vite.config.ts` for frontend

**Module Not Found**
- Run `npm install` again
- Clear node_modules and reinstall

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For issues and questions, please create an issue or contact the development team.
