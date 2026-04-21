import pool from '../database/connection';

export interface Room {
  id: number;
  room_number: string;
  floor: string;
  capacity: number;
  hostel_id: number;
  status: 'Available' | 'Occupied';
  created_at: Date;
  updated_at: Date;
}

export interface Bed {
  id: number;
  bed_number: string;
  room_id: number;
  status: 'Available' | 'Occupied';
  created_at: Date;
  updated_at: Date;
}

export class RoomModel {
  static async create(room: Omit<Room, 'id' | 'created_at' | 'updated_at'>): Promise<Room> {
    const query = `
      INSERT INTO rooms (room_number, floor, capacity, hostel_id, status)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result = await pool.query(query, [
      room.room_number,
      room.floor,
      room.capacity,
      room.hostel_id,
      room.status,
    ]);
    return result.rows[0];
  }

  static async findById(id: number): Promise<Room | null> {
    const query = 'SELECT * FROM rooms WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByHostelId(hostelId: number): Promise<Room[]> {
    const query = 'SELECT * FROM rooms WHERE hostel_id = $1 ORDER BY floor, room_number';
    const result = await pool.query(query, [hostelId]);
    return result.rows;
  }

  static async findAvailableRooms(hostelId: number): Promise<Room[]> {
    const query = 'SELECT * FROM rooms WHERE hostel_id = $1 AND status = $2 ORDER BY floor';
    const result = await pool.query(query, [hostelId, 'Available']);
    return result.rows;
  }

  static async update(id: number, updates: Partial<Room>): Promise<Room> {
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
      UPDATE rooms
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async delete(id: number): Promise<boolean> {
    const query = 'DELETE FROM rooms WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount! > 0;
  }
}

export class BedModel {
  static async create(bed: Omit<Bed, 'id' | 'created_at' | 'updated_at'>): Promise<Bed> {
    const query = `
      INSERT INTO beds (bed_number, room_id, status)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const result = await pool.query(query, [bed.bed_number, bed.room_id, bed.status]);
    return result.rows[0];
  }

  static async findById(id: number): Promise<Bed | null> {
    const query = 'SELECT * FROM beds WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByRoomId(roomId: number): Promise<Bed[]> {
    const query = 'SELECT * FROM beds WHERE room_id = $1 ORDER BY bed_number';
    const result = await pool.query(query, [roomId]);
    return result.rows;
  }

  static async findAvailableBeds(roomId: number): Promise<Bed[]> {
    const query = 'SELECT * FROM beds WHERE room_id = $1 AND status = $2';
    const result = await pool.query(query, [roomId, 'Available']);
    return result.rows;
  }

  static async update(id: number, updates: Partial<Bed>): Promise<Bed> {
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
      UPDATE beds
      SET ${fields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}
