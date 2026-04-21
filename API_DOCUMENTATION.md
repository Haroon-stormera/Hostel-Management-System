# Hostel Management System - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints except login and register require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 1. Authentication Endpoints

### Register User
**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "Student",
  "phone": "9876543210"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Student"
  }
}
```

---

### Login
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Student"
  }
}
```

---

### Get Current User
**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Student"
}
```

---

## 2. Student Endpoints

### Create Student
**Endpoint:** `POST /students`

**Authorization:** Super Admin, Warden

**Request Body:**
```json
{
  "name": "Jane Doe",
  "roll_number": "A001",
  "phone": "9876543210",
  "email": "jane@example.com",
  "guardian_name": "Mr. Doe",
  "guardian_phone": "9876543211",
  "address": "123 Main Street",
  "hostel_id": 1
}
```

**Response (201):**
```json
{
  "message": "Student created",
  "student": {
    "id": 1,
    "name": "Jane Doe",
    "roll_number": "A001",
    ...
  }
}
```

---

### Get All Students
**Endpoint:** `GET /students`

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Jane Doe",
    "roll_number": "A001",
    ...
  }
]
```

---

### Get Student by ID
**Endpoint:** `GET /students/:id`

**Response (200):**
```json
{
  "id": 1,
  "name": "Jane Doe",
  ...
}
```

---

### Update Student
**Endpoint:** `PUT /students/:id`

**Authorization:** Super Admin, Warden

**Request Body:** (Partial update)
```json
{
  "phone": "9876543212"
}
```

**Response (200):**
```json
{
  "message": "Student updated",
  "student": { ... }
}
```

---

### Delete Student
**Endpoint:** `DELETE /students/:id`

**Authorization:** Super Admin

**Response (200):**
```json
{
  "message": "Student deleted"
}
```

---

## 3. Room Endpoints

### Create Room
**Endpoint:** `POST /rooms`

**Authorization:** Super Admin, Warden

**Request Body:**
```json
{
  "room_number": "A101",
  "floor": "1",
  "capacity": 4,
  "hostel_id": 1,
  "status": "Available"
}
```

**Response (201):**
```json
{
  "message": "Room created",
  "room": { ... }
}
```

---

### Get All Rooms
**Endpoint:** `GET /rooms?hostel_id=1`

**Response (200):**
```json
[
  {
    "id": 1,
    "room_number": "A101",
    ...
  }
]
```

---

### Get Available Rooms
**Endpoint:** `GET /rooms/available/:hostel_id`

**Response (200):**
```json
[
  {
    "id": 1,
    "room_number": "A101",
    "status": "Available",
    ...
  }
]
```

---

## 4. Bed Endpoints

### Create Bed
**Endpoint:** `POST /rooms/bed`

**Authorization:** Super Admin, Warden

**Request Body:**
```json
{
  "bed_number": "A101-1",
  "room_id": 1,
  "status": "Available"
}
```

**Response (201):**
```json
{
  "message": "Bed created",
  "bed": { ... }
}
```

---

### Get Beds by Room
**Endpoint:** `GET /rooms/beds/:room_id`

**Response (200):**
```json
[
  {
    "id": 1,
    "bed_number": "A101-1",
    "status": "Available"
  }
]
```

---

## 5. Payment Endpoints

### Create Payment
**Endpoint:** `POST /services/payments`

**Authorization:** Super Admin, Warden

**Request Body:**
```json
{
  "student_id": 1,
  "amount": 5000,
  "type": "Rent",
  "status": "Unpaid",
  "due_date": "2024-02-01"
}
```

**Response (201):**
```json
{
  "message": "Payment record created",
  "payment": { ... }
}
```

---

### Get Payments by Student
**Endpoint:** `GET /services/payments/student/:student_id`

**Response (200):**
```json
[
  {
    "id": 1,
    "student_id": 1,
    "amount": 5000,
    "type": "Rent",
    "status": "Unpaid",
    "due_date": "2024-02-01"
  }
]
```

---

### Get Pending Payments
**Endpoint:** `GET /services/payments/pending`

**Authorization:** Super Admin, Warden

**Response (200):**
```json
[
  {
    "id": 1,
    "student_id": 1,
    "amount": 5000,
    "status": "Unpaid"
  }
]
```

---

### Update Payment
**Endpoint:** `PUT /services/payments/:id`

**Authorization:** Super Admin, Warden

**Request Body:**
```json
{
  "status": "Paid",
  "paid_date": "2024-01-15"
}
```

**Response (200):**
```json
{
  "message": "Payment updated",
  "payment": { ... }
}
```

---

## 6. Complaint Endpoints

### Submit Complaint
**Endpoint:** `POST /services/complaints`

**Request Body:**
```json
{
  "student_id": 1,
  "type": "Maintenance",
  "description": "Water leakage in room",
  "status": "Pending",
  "priority": "High"
}
```

**Response (201):**
```json
{
  "message": "Complaint submitted",
  "complaint": { ... }
}
```

---

### Get All Complaints
**Endpoint:** `GET /services/complaints`

**Authorization:** Super Admin, Warden

**Response (200):**
```json
[
  {
    "id": 1,
    "student_id": 1,
    "type": "Maintenance",
    "status": "Pending"
  }
]
```

---

### Get Complaints by Student
**Endpoint:** `GET /services/complaints/student/:student_id`

**Response (200):**
```json
[
  {
    "id": 1,
    "type": "Maintenance",
    "description": "Water leakage in room",
    "status": "Pending"
  }
]
```

---

### Get Pending Complaints
**Endpoint:** `GET /services/complaints/pending`

**Authorization:** Super Admin, Warden

**Response (200):**
```json
[
  {
    "id": 1,
    "type": "Maintenance",
    "priority": "High",
    "status": "Pending"
  }
]
```

---

### Update Complaint
**Endpoint:** `PUT /services/complaints/:id`

**Authorization:** Super Admin, Warden

**Request Body:**
```json
{
  "status": "Resolved",
  "description": "Water leakage repaired"
}
```

**Response (200):**
```json
{
  "message": "Complaint updated",
  "complaint": { ... }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Email and password required"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied"
}
```

### 404 Not Found
```json
{
  "message": "Student not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": {}
}
```

---

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'
```

### Create Student (with token)
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Jane Doe","roll_number":"A001","phone":"9876543210","email":"jane@example.com","guardian_name":"Mr. Doe","guardian_phone":"9876543211","address":"123 Main Street","hostel_id":1}'
```

---

## Rate Limiting
Currently not implemented. Recommended for production.

## Pagination
Currently not implemented. Consider adding for large datasets.

## Filtering & Sorting
Consider implementing advanced filtering and sorting for endpoints returning lists.
