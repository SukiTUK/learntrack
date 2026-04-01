import pool from '../config/database';

export interface StudyPlan {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  target_date: Date | null;
  status: 'active' | 'completed' | 'paused';
  created_at: Date;
  updated_at: Date;
}

export interface CreateStudyPlanInput {
  title: string;
  description?: string;
  target_date?: string;
}

export const StudyPlanModel = {
  async findByUserId(userId: string): Promise<StudyPlan[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM study_plans WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows as StudyPlan[];
  },

  async findById(id: string, userId: string): Promise<StudyPlan | null> {
    const [rows] = await pool.execute(
      'SELECT * FROM study_plans WHERE id = ? AND user_id = ? LIMIT 1',
      [id, userId]
    );
    const plans = rows as StudyPlan[];
    return plans[0] || null;
  },

  async create(userId: string, input: CreateStudyPlanInput): Promise<string> {
    const id = crypto.randomUUID();

    await pool.execute(
      `INSERT INTO study_plans (id, user_id, title, description, target_date)
       VALUES (?, ?, ?, ?, ?)`,
      [id, userId, input.title, input.description || null, input.target_date || null]
    );

    return id;
  },

  async update(
    id: string,
    userId: string,
    fields: Partial<CreateStudyPlanInput & { status: string }>
  ): Promise<boolean> {
    const setClauses: string[] = [];
    const values: unknown[] = [];

    if (fields.title !== undefined) {
      setClauses.push('title = ?');
      values.push(fields.title);
    }
    if (fields.description !== undefined) {
      setClauses.push('description = ?');
      values.push(fields.description);
    }
    if (fields.target_date !== undefined) {
      setClauses.push('target_date = ?');
      values.push(fields.target_date);
    }
    if (fields.status !== undefined) {
      setClauses.push('status = ?');
      values.push(fields.status);
    }

    if (setClauses.length === 0) return false;

    setClauses.push('updated_at = NOW()');
    values.push(id, userId);

    const [result] = await pool.execute(
      `UPDATE study_plans SET ${setClauses.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    );

    return (result as any).affectedRows > 0;
  },

  async delete(id: string, userId: string): Promise<boolean> {
    const [result] = await pool.execute(
      'DELETE FROM study_plans WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return (result as any).affectedRows > 0;
  },
};
