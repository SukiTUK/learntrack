import pool from '../config/database';

export interface Note {
  id: string;
  user_id: string;
  study_plan_id: string | null;
  title: string;
  content: string;
  tags: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateNoteInput {
  study_plan_id?: string;
  title: string;
  content: string;
  tags?: string[];
}

export const NoteModel = {
  async findByUserId(userId: string): Promise<Note[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC',
      [userId]
    );
    return rows as Note[];
  },

  async findByStudyPlan(studyPlanId: string, userId: string): Promise<Note[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM notes WHERE study_plan_id = ? AND user_id = ? ORDER BY updated_at DESC',
      [studyPlanId, userId]
    );
    return rows as Note[];
  },

  async findById(id: string, userId: string): Promise<Note | null> {
    const [rows] = await pool.execute(
      'SELECT * FROM notes WHERE id = ? AND user_id = ? LIMIT 1',
      [id, userId]
    );
    const notes = rows as Note[];
    return notes[0] || null;
  },

  async create(userId: string, input: CreateNoteInput): Promise<string> {
    const id = crypto.randomUUID();
    const tags = input.tags ? JSON.stringify(input.tags) : null;

    await pool.execute(
      `INSERT INTO notes (id, user_id, study_plan_id, title, content, tags)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, userId, input.study_plan_id || null, input.title, input.content, tags]
    );

    return id;
  },

  async update(
    id: string,
    userId: string,
    fields: Partial<CreateNoteInput>
  ): Promise<boolean> {
    const setClauses: string[] = [];
    const values: unknown[] = [];

    if (fields.title !== undefined) {
      setClauses.push('title = ?');
      values.push(fields.title);
    }
    if (fields.content !== undefined) {
      setClauses.push('content = ?');
      values.push(fields.content);
    }
    if (fields.tags !== undefined) {
      setClauses.push('tags = ?');
      values.push(JSON.stringify(fields.tags));
    }
    if (fields.study_plan_id !== undefined) {
      setClauses.push('study_plan_id = ?');
      values.push(fields.study_plan_id);
    }

    if (setClauses.length === 0) return false;

    setClauses.push('updated_at = NOW()');
    values.push(id, userId);

    const [result] = await pool.execute(
      `UPDATE notes SET ${setClauses.join(', ')} WHERE id = ? AND user_id = ?`,
      values
    );

    return (result as any).affectedRows > 0;
  },

  async delete(id: string, userId: string): Promise<boolean> {
    const [result] = await pool.execute(
      'DELETE FROM notes WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return (result as any).affectedRows > 0;
  },
};
