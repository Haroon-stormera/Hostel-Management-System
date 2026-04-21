// Authentication utilities
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('token');
};

export const getToken = (): string | null => {
  return localStorage.getItem('token');
};

export const setToken = (token: string): void => {
  localStorage.setItem('token', token);
};

export const clearToken = (): void => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setUser = (user: any): void => {
  localStorage.setItem('user', JSON.stringify(user));
};

// Role-based access control
export const hasRole = (role: string): boolean => {
  const user = getUser();
  return user && user.role === role;
};

export const hasAnyRole = (roles: string[]): boolean => {
  const user = getUser();
  return user && roles.includes(user.role);
};

export const canManageStudents = (): boolean => {
  return hasAnyRole(['Super Admin', 'Warden']);
};

export const canManageRooms = (): boolean => {
  return hasAnyRole(['Super Admin', 'Warden']);
};

export const canManagePayments = (): boolean => {
  return hasAnyRole(['Super Admin', 'Warden']);
};

export const canViewComplaints = (): boolean => {
  return hasAnyRole(['Super Admin', 'Warden']);
};
