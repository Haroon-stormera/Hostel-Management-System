import { Router } from 'express';
import { PaymentModel } from '../models/Payment';
import { ComplaintModel } from '../models/Complaint';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// ===== PAYMENTS =====

// Create payment record
router.post('/payments', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const payment = await PaymentModel.create(req.body);
    res.status(201).json({ message: 'Payment record created', payment });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create payment', error });
  }
});

// Get payments by student
router.get('/payments/student/:student_id', authenticate, async (req, res) => {
  try {
    const payments = await PaymentModel.findByStudentId(parseInt(req.params.student_id));
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch payments', error });
  }
});

// Get pending payments
router.get('/payments/pending', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const payments = await PaymentModel.findPendingPayments();
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch pending payments', error });
  }
});

// Update payment
router.put('/payments/:id', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const payment = await PaymentModel.update(parseInt(req.params.id), req.body);
    res.json({ message: 'Payment updated', payment });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update payment', error });
  }
});

// ===== COMPLAINTS =====

// Submit complaint
router.post('/complaints', authenticate, async (req, res) => {
  try {
    const complaint = await ComplaintModel.create(req.body);
    res.status(201).json({ message: 'Complaint submitted', complaint });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit complaint', error });
  }
});

// Get all complaints
router.get('/complaints', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const complaints = await ComplaintModel.findAll();
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch complaints', error });
  }
});

// Get complaints by student
router.get('/complaints/student/:student_id', authenticate, async (req, res) => {
  try {
    const complaints = await ComplaintModel.findByStudentId(parseInt(req.params.student_id));
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch complaints', error });
  }
});

// Get pending complaints
router.get('/complaints/pending', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const complaints = await ComplaintModel.findPendingComplaints();
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch pending complaints', error });
  }
});

// Update complaint
router.put('/complaints/:id', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const complaint = await ComplaintModel.update(parseInt(req.params.id), req.body);
    res.json({ message: 'Complaint updated', complaint });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update complaint', error });
  }
});

export default router;
