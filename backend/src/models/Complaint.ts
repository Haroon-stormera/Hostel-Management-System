import pool from '../database/connection';

export interface Complaint {
  id: number;
  student_id: number;
  type: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High';
  created_at: Date;
  updated_at: Date;
}

export class ComplaintModel {
  static async create(complaint: Omit<Complaint, 'id' | 'created_at' | 'updated_at'>): Promise<Complaint> {
    const query = `
      INSERT INTO complaints (student_id, type, description, status, priority)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result = await pool.query(query, [
      complaint.student_id,
      complaint.type,
      complaint.description,
      complaint.status,
      complaint.priority,
    ]);
    return result.rows[0];
  }

  static async findById(id: number): Promise<Complaint | null> {
    const query = 'SELECT * FROM complaints WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByStudentId(studentId: number): Promise<Complaint[]> {
    const query = 'SELECT * FROM complaints WHERE student_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [studentId]);
    return result.rows;
  }

  static async findAll(): Promise<Complaint[]> {
    const query = 'SELECT * FROM complaints ORDER BY priority DESC, created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findPendingComplaints(): Promise<Complaint[]> {
    const query = `
      SELECT * FROM complaints 
      WHERE status IN ($1, $2) 
      ORDER BY priority DESC, created_at ASC
    `;
    const result = await pool.query(query, ['Pending', 'In Progress']);
    return result.rows;
  }

  static async update(id: number, updates: Partial<Complaint>): Promise<Complaint> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'created_at') {
        fields.push(`${key} = $${paramCount}`);
        values.push(value);
        paramCount++;
      }
    });

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const query = `
      UPDATE complaints
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}
