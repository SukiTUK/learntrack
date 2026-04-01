import pool from '../config/database';
import bcrypt from 'bcryptjs';

export interface User {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateUserInput {
  email: string;
  password: string;
  name: string;
}

export const UserModel = {
  async findByEmail(email: string): Promise<User | null> {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    const users = rows as User[];
    return users[0] || null;
  },

  async findById(id: string): Promise<User | null> {
    const [rows] = await pool.execute(
      'SELECT id, email, name, created_at, updated_at FROM users WHERE id = ? LIMIT 1',
      [id]
    );
    const users = rows as User[];
    return users[0] || null;
  },

  async create(input: CreateUserInput): Promise<string> {
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(input.password, salt);
    const id = crypto.randomUUID();

    await pool.execute(
      'INSERT INTO users (id, email, password_hash, name) VALUES (?, ?, ?, ?)',
      [id, input.email, passwordHash, input.name]
    );

    return id;
  },

  async verifyPassword(plaintext: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plaintext, hash);
  },
};
