import { initDatabase } from './connection';
import fs from 'fs';
import path from 'path';

async function migrate() {
  try {
    console.log('🚀 Starting database migration...');

    const db = await initDatabase();

    // Read and execute schema
    const schemaPath = path.join(__dirname, 'schema.sqlite.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    // Execute the entire schema at once
    await db.exec(schema);

    console.log('✅ Database migration completed successfully!');

    // Insert some sample data
    console.log('📝 Inserting sample data...');

    // Create a sample hostel
    const hostelResult = await db.run(
      'INSERT INTO hostels (name, location, address, contact) VALUES (?, ?, ?, ?)',
      ['Boys Hostel A', 'Campus Area', '123 College Street, Campus', '9876543210']
    );

    // Create a sample user
    const bcrypt = await import('bcryptjs');
    const hashedPassword = await bcrypt.default.hash('admin123', 10);

    await db.run(
      'INSERT INTO users (name, email, password, role, phone) VALUES (?, ?, ?, ?, ?)',
      ['Admin User', 'admin@example.com', hashedPassword, 'Super Admin', '9876543210']
    );

    console.log('✅ Sample data inserted!');
    console.log('📧 Admin login: admin@example.com / admin123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

migrate();