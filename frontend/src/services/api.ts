import axios, { AxiosError, AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Load token from localStorage
    this.token = localStorage.getItem('token');
    if (this.token) {
      this.client.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
    }

    // Response interceptor for token refresh
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Clear token and redirect to login
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
    delete this.client.defaults.headers.common['Authorization'];
  }

  // Auth endpoints
  login(email: string, password: string) {
    return this.client.post('/auth/login', { email, password });
  }

  register(data: any) {
    return this.client.post('/auth/register', data);
  }

  getCurrentUser() {
    return this.client.get('/auth/me');
  }

  // Student endpoints
  createStudent(data: any) {
    return this.client.post('/students', data);
  }

  getStudents() {
    return this.client.get('/students');
  }

  getStudent(id: number) {
    return this.client.get(`/students/${id}`);
  }

  updateStudent(id: number, data: any) {
    return this.client.put(`/students/${id}`, data);
  }

  deleteStudent(id: number) {
    return this.client.delete(`/students/${id}`);
  }

  // Room endpoints
  createRoom(data: any) {
    return this.client.post('/rooms', data);
  }

  getRooms(hostelId?: number) {
    const params = hostelId ? { hostel_id: hostelId } : {};
    return this.client.get('/rooms', { params });
  }

  getAvailableRooms(hostelId: number) {
    return this.client.get(`/rooms/available/${hostelId}`);
  }

  updateRoom(id: number, data: any) {
    return this.client.put(`/rooms/${id}`, data);
  }

  deleteRoom(id: number) {
    return this.client.delete(`/rooms/${id}`);
  }

  // Bed endpoints
  createBed(data: any) {
    return this.client.post('/rooms/bed', data);
  }

  getBedsByRoom(roomId: number) {
    return this.client.get(`/rooms/beds/${roomId}`);
  }

  getAvailableBeds(roomId: number) {
    return this.client.get(`/rooms/beds/available/${roomId}`);
  }

  updateBed(id: number, data: any) {
    return this.client.put(`/rooms/bed/${id}`, data);
  }

  // Allocation endpoints
  allocateBed(data: any) {
    return this.client.post('/allocations', data);
  }

  getAllocations() {
    return this.client.get('/allocations');
  }

  getAllocationsByStudent(studentId: number) {
    return this.client.get(`/allocations/student/${studentId}`);
  }

  checkoutStudent(allocationId: number) {
    return this.client.put(`/allocations/${allocationId}/checkout`);
  }

  // Payment endpoints
  createPayment(data: any) {
    return this.client.post('/services/payments', data);
  }

  getPaymentsByStudent(studentId: number) {
    return this.client.get(`/services/payments/student/${studentId}`);
  }

  getPendingPayments() {
    return this.client.get('/services/payments/pending');
  }

  updatePayment(id: number, data: any) {
    return this.client.put(`/services/payments/${id}`, data);
  }

  // Complaint endpoints
  submitComplaint(data: any) {
    return this.client.post('/services/complaints', data);
  }

  getComplaints() {
    return this.client.get('/services/complaints');
  }

  getComplaintsByStudent(studentId: number) {
    return this.client.get(`/services/complaints/student/${studentId}`);
  }

  getPendingComplaints() {
    return this.client.get('/services/complaints/pending');
  }

  updateComplaint(id: number, data: any) {
    return this.client.put(`/services/complaints/${id}`, data);
  }

  // Health check
  checkHealth() {
    return this.client.get('/health');
  }
}

export default new ApiClient();
