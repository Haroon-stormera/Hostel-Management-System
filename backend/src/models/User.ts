import db from '../database/connection';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'Super Admin' | 'Warden' | 'Staff' | 'Student';
  hostel_id?: number;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export class UserModel {
  static async create(user: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const query = `
      INSERT INTO users (name, email, password, role, hostel_id, phone)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const result = await db().run(query, [
      user.name,
      user.email,
      hashedPassword,
      user.role,
      user.hostel_id,
      user.phone,
    ]);

    const newUser = await this.findById(result.lastID!);
    return newUser!;
  }

  static async findByEmail(email: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE email = ?';
    const result = await db().get(query, [email]);
    return result || null;
  }

  static async findById(id: number): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE id = ?';
    const result = await db().get(query, [id]);
    return result || null;
  }

  static async findAll(): Promise<User[]> {
    const query = 'SELECT * FROM users';
    const result = await db().all(query);
    return result;
  }

  static async update(id: number, updates: Partial<User>): Promise<User> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'created_at') {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    fields.push(`updated_at = datetime('now')`);
    values.push(id);

    const query = `
      UPDATE users
      SET ${fields.join(', ')}
      WHERE id = ?
    `;

    await db().run(query, values);
    const updatedUser = await this.findById(id);
    return updatedUser!;
  }

  static async delete(id: number): Promise<boolean> {
    const query = 'DELETE FROM users WHERE id = ?';
    const result = await db().run(query, [id]);
    return result.changes! > 0;
  }

  static async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
