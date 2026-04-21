# Hostel Management System - Quick Reference

## 🚀 Start Development

### Terminal 1: Backend API
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

### Terminal 2: Frontend App
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

---

## 📝 Key Commands

### Backend
```bash
npm run dev      # Start development server
npm run build    # Compile TypeScript
npm start        # Run production build
npm test         # Run tests
```

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview build
npm run lint     # Run linter
```

---

## 🔑 Test Credentials

**Super Admin:**
- Email: admin@example.com
- Password: AdminPass123
- Role: Super Admin

**Warden:**
- Email: warden@example.com
- Password: WardenPass123
- Role: Warden

**Student:**
- Email: student@example.com
- Password: StudentPass123
- Role: Student

---

## 📞 API Test Examples

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123",
    "role": "Student"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

---

## 🗄️ Database Commands

### Connect to Database
```bash
psql -U postgres -d hostel_management
```

### View Tables
```sql
\dt
```

### View Users
```sql
SELECT * FROM users;
```

### View Students
```sql
SELECT * FROM students;
```

### View Allocations
```sql
SELECT * FROM allocations;
```

---

## 🛠️ Troubleshooting Quick Fixes

### Database Connection Error
```bash
# Check PostgreSQL is running
# Windows: services.msc → postgresql-x64 → Running
# macOS: brew services list
# Linux: sudo service postgresql status

# Test connection
psql -U postgres
```

### Port Already in Use
```bash
# Change port in backend/.env or kill process
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Documentation Files

| File | Content |
|------|---------|
| README.md | Project overview |
| SETUP_GUIDE.md | Installation guide |
| API_DOCUMENTATION.md | API endpoints |
| PROJECT_STRUCTURE.md | Code structure |
| QUICK_REFERENCE.md | This file |

---

## 🎯 Common Tasks

### Add a New API Endpoint
1. Create controller logic
2. Add route in `/src/routes/`
3. Import route in `src/index.ts`
4. Add JWT middleware if needed
5. Document in API_DOCUMENTATION.md

### Add Frontend Component
1. Create component in `src/components/`
2. Import API service from `services/api.ts`
3. Add route in `App.tsx` if it's a page
4. Style with Tailwind CSS

### Add Database Table
1. Add table definition to `src/database/schema.sql`
2. Create model in `src/models/`
3. Add CRUD methods to model
4. Create routes for the model

---

## 🚀 Deployment Checklist

- [ ] Update JWT_SECRET in .env
- [ ] Set NODE_ENV=production
- [ ] Configure production database
- [ ] Setup HTTPS/SSL
- [ ] Configure CORS for frontend URL
- [ ] Setup environment variables
- [ ] Test all endpoints
- [ ] Setup monitoring/logging
- [ ] Backup database regularly
- [ ] Setup CI/CD pipeline

---

## 📞 Support Resources

- **Backend Issues**: Check terminal output, console logs
- **Frontend Issues**: Check browser console (F12)
- **Database Issues**: Check PostgreSQL logs
- **API Issues**: Test with cURL or Postman
- **General**: Review documentation files

---

## 🎓 Learning Tips

1. **Start with Authentication**
   - Understand JWT tokens
   - Test login/register flow
   - Verify token in API calls

2. **Then Build CRUD Operations**
   - Create operations (POST)
   - Read operations (GET)
   - Update operations (PUT)
   - Delete operations (DELETE)

3. **Frontend Components**
   - Start with forms
   - Add data tables
   - Implement filters
   - Add real-time updates

4. **Testing**
   - Use Postman or Thunder Client
   - Test all endpoints
   - Verify error handling
   - Check validation

---

## ✨ Pro Tips

1. Use VS Code extensions:
   - REST Client (test API)
   - PostgreSQL (manage DB)
   - Thunder Client (API testing)
   - Tailwind CSS IntelliSense

2. Always commit working code to Git

3. Keep .env files in .gitignore

4. Use meaningful variable/function names

5. Add comments for complex logic

6. Test on multiple browsers

7. Use TypeScript strict mode

8. Implement proper error handling

---

## 🔗 Useful Links

- [Express.js Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [Vite Docs](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [JWT Guide](https://jwt.io/)

---

**Last Updated**: April 21, 2026
**Version**: 1.0.0
