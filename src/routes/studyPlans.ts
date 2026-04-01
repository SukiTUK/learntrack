import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { StudyPlanModel } from '../models/studyPlan';

const router = Router();

router.use(authenticate);

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const plans = await StudyPlanModel.findByUserId(req.userId!);
    res.json(plans);
  } catch (error) {
    console.error('Error fetching study plans:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const plan = await StudyPlanModel.findById(req.params.id, req.userId!);
    if (!plan) {
      res.status(404).json({ error: 'Study plan not found' });
      return;
    }
    res.json(plan);
  } catch (error) {
    console.error('Error fetching study plan:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, target_date } = req.body;

    if (!title) {
      res.status(400).json({ error: 'Title is required' });
      return;
    }

    const id = await StudyPlanModel.create(req.userId!, {
      title,
      description,
      target_date,
    });

    res.status(201).json({ id });
  } catch (error) {
    console.error('Error creating study plan:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.patch('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const updated = await StudyPlanModel.update(
      req.params.id,
      req.userId!,
      req.body
    );

    if (!updated) {
      res.status(404).json({ error: 'Study plan not found' });
      return;
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating study plan:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const deleted = await StudyPlanModel.delete(req.params.id, req.userId!);

    if (!deleted) {
      res.status(404).json({ error: 'Study plan not found' });
      return;
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting study plan:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
