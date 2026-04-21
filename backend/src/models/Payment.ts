import pool from '../database/connection';

export interface Payment {
  id: number;
  student_id: number;
  amount: number;
  type: 'Rent' | 'Mess' | 'Other';
  status: 'Paid' | 'Unpaid' | 'Partial';
  due_date: Date;
  paid_date?: Date;
  created_at: Date;
  updated_at: Date;
}

export class PaymentModel {
  static async create(payment: Omit<Payment, 'id' | 'created_at' | 'updated_at'>): Promise<Payment> {
    const query = `
      INSERT INTO payments (student_id, amount, type, status, due_date, paid_date)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const result = await pool.query(query, [
      payment.student_id,
      payment.amount,
      payment.type,
      payment.status,
      payment.due_date,
      payment.paid_date,
    ]);
    return result.rows[0];
  }

  static async findById(id: number): Promise<Payment | null> {
    const query = 'SELECT * FROM payments WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByStudentId(studentId: number): Promise<Payment[]> {
    const query = 'SELECT * FROM payments WHERE student_id = $1 ORDER BY due_date DESC';
    const result = await pool.query(query, [studentId]);
    return result.rows;
  }

  static async findPendingPayments(): Promise<Payment[]> {
    const query = `
      SELECT * FROM payments 
      WHERE status != $1 
      AND due_date < CURRENT_DATE 
      ORDER BY due_date ASC
    `;
    const result = await pool.query(query, ['Paid']);
    return result.rows;
  }

  static async update(id: number, updates: Partial<Payment>): Promise<Payment> {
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
      UPDATE payments
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}
