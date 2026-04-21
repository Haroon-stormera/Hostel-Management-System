import { Router } from 'express';
import { StudentModel } from '../models/Student';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Create student
router.post('/', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const student = await StudentModel.create(req.body);
    res.status(201).json({ message: 'Student created', student });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create student', error });
  }
});

// Get all students
router.get('/', authenticate, async (req, res) => {
  try {
    const students = await StudentModel.findAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch students', error });
  }
});

// Get student by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const student = await StudentModel.findById(parseInt(req.params.id));
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch student', error });
  }
});

// Update student
router.put('/:id', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const student = await StudentModel.update(parseInt(req.params.id), req.body);
    res.json({ message: 'Student updated', student });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update student', error });
  }
});

// Delete student
router.delete('/:id', authenticate, authorize('Super Admin'), async (req, res) => {
  try {
    const deleted = await StudentModel.delete(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete student', error });
  }
});

export default router;
