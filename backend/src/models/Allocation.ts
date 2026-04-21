import pool from '../database/connection';

export interface Allocation {
  id: number;
  student_id: number;
  bed_id: number;
  check_in: Date;
  check_out?: Date;
  status: 'Active' | 'Inactive';
  created_at: Date;
  updated_at: Date;
}

export class AllocationModel {
  static async create(allocation: Omit<Allocation, 'id' | 'created_at' | 'updated_at'>): Promise<Allocation> {
    const query = `
      INSERT INTO allocations (student_id, bed_id, check_in, check_out, status)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result = await pool.query(query, [
      allocation.student_id,
      allocation.bed_id,
      allocation.check_in,
      allocation.check_out,
      allocation.status,
    ]);
    return result.rows[0];
  }

  static async findById(id: number): Promise<Allocation | null> {
    const query = 'SELECT * FROM allocations WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByStudentId(studentId: number): Promise<Allocation[]> {
    const query = 'SELECT * FROM allocations WHERE student_id = $1 ORDER BY check_in DESC';
    const result = await pool.query(query, [studentId]);
    return result.rows;
  }

  static async findActiveAllocations(): Promise<Allocation[]> {
    const query = 'SELECT * FROM allocations WHERE status = $1 ORDER BY check_in DESC';
    const result = await pool.query(query, ['Active']);
    return result.rows;
  }

  static async update(id: number, updates: Partial<Allocation>): Promise<Allocation> {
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
      UPDATE allocations
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}
