import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { NoteModel } from '../models/note';

const router = Router();

router.use(authenticate);

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const { study_plan_id } = req.query;

    const notes = study_plan_id
      ? await NoteModel.findByStudyPlan(study_plan_id as string, req.userId!)
      : await NoteModel.findByUserId(req.userId!);

    res.json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const note = await NoteModel.findById(req.params.id, req.userId!);
    if (!note) {
      res.status(404).json({ error: 'Note not found' });
      return;
    }
    res.json(note);
  } catch (error) {
    console.error('Error fetching note:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { study_plan_id, title, content, tags } = req.body;

    if (!title || !content) {
      res.status(400).json({ error: 'Title and content are required' });
      return;
    }

    const id = await NoteModel.create(req.userId!, {
      study_plan_id,
      title,
      content,
      tags,
    });

    res.status(201).json({ id });
  } catch (error) {
    console.error('Error creating note:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.patch('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const updated = await NoteModel.update(req.params.id, req.userId!, req.body);

    if (!updated) {
      res.status(404).json({ error: 'Note not found' });
      return;
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating note:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const deleted = await NoteModel.delete(req.params.id, req.userId!);

    if (!deleted) {
      res.status(404).json({ error: 'Note not found' });
      return;
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
