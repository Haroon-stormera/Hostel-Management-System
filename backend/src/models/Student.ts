import db from '../database/connection';

export interface Student {
  id: number;
  name: string;
  roll_number: string;
  phone: string;
  email: string;
  guardian_name: string;
  guardian_phone: string;
  address: string;
  hostel_id: number;
  user_id?: number;
  created_at: string;
  updated_at: string;
}

export class StudentModel {
  static async create(student: Omit<Student, 'id' | 'created_at' | 'updated_at'>): Promise<Student> {
    const query = `
      INSERT INTO students (name, roll_number, phone, email, guardian_name, guardian_phone, address, hostel_id, user_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const result = await db().run(query, [
      student.name,
      student.roll_number,
      student.phone,
      student.email,
      student.guardian_name,
      student.guardian_phone,
      student.address,
      student.hostel_id,
      student.user_id,
    ]);

    const newStudent = await this.findById(result.lastID!);
    return newStudent!;
  }

  static async findById(id: number): Promise<Student | null> {
    const query = 'SELECT * FROM students WHERE id = ?';
    const result = await db().get(query, [id]);
    return result || null;
  }

  static async findByRollNumber(rollNumber: string): Promise<Student | null> {
    const query = 'SELECT * FROM students WHERE roll_number = ?';
    const result = await db().get(query, [rollNumber]);
    return result || null;
  }

  static async findByHostelId(hostelId: number): Promise<Student[]> {
    const query = 'SELECT * FROM students WHERE hostel_id = ?';
    const result = await db().all(query, [hostelId]);
    return result;
  }

  static async findAll(): Promise<Student[]> {
    const query = 'SELECT * FROM students ORDER BY name';
    const result = await db().all(query);
    return result;
  }

  static async update(id: number, updates: Partial<Student>): Promise<Student> {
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
      UPDATE students
      SET ${fields.join(', ')}
      WHERE id = ?
    `;

    await db().run(query, values);
    const updatedStudent = await this.findById(id);
    return updatedStudent!;
  }

  static async delete(id: number): Promise<boolean> {
    const query = 'DELETE FROM students WHERE id = ?';
    const result = await db().run(query, [id]);
    return result.changes! > 0;
  }
}
