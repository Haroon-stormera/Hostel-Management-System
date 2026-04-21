import pool from '../database/connection';

export interface Hostel {
  id: number;
  name: string;
  location: string;
  address: string;
  contact: string;
  created_at: Date;
  updated_at: Date;
}

export interface Staff {
  id: number;
  name: string;
  role: string;
  phone: string;
  hostel_id: number;
  user_id?: number;
  created_at: Date;
  updated_at: Date;
}

export class HostelModel {
  static async create(hostel: Omit<Hostel, 'id' | 'created_at' | 'updated_at'>): Promise<Hostel> {
    const query = `
      INSERT INTO hostels (name, location, address, contact)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result = await pool.query(query, [hostel.name, hostel.location, hostel.address, hostel.contact]);
    return result.rows[0];
  }

  static async findById(id: number): Promise<Hostel | null> {
    const query = 'SELECT * FROM hostels WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findAll(): Promise<Hostel[]> {
    const query = 'SELECT * FROM hostels ORDER BY name';
    const result = await pool.query(query);
    return result.rows;
  }

  static async update(id: number, updates: Partial<Hostel>): Promise<Hostel> {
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
      UPDATE hostels
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}

export class StaffModel {
  static async create(staff: Omit<Staff, 'id' | 'created_at' | 'updated_at'>): Promise<Staff> {
    const query = `
      INSERT INTO staffs (name, role, phone, hostel_id, user_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result = await pool.query(query, [staff.name, staff.role, staff.phone, staff.hostel_id, staff.user_id]);
    return result.rows[0];
  }

  static async findById(id: number): Promise<Staff | null> {
    const query = 'SELECT * FROM staffs WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByHostelId(hostelId: number): Promise<Staff[]> {
    const query = 'SELECT * FROM staffs WHERE hostel_id = $1 ORDER BY name';
    const result = await pool.query(query, [hostelId]);
    return result.rows;
  }

  static async findAll(): Promise<Staff[]> {
    const query = 'SELECT * FROM staffs ORDER BY name';
    const result = await pool.query(query);
    return result.rows;
  }

  static async update(id: number, updates: Partial<Staff>): Promise<Staff> {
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
      UPDATE staffs
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}
