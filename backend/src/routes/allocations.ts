import { Router } from 'express';
import { AllocationModel } from '../models/Allocation';
import { BedModel } from '../models/Room';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Create allocation (Assign bed to student)
router.post('/', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const { student_id, bed_id, check_in } = req.body;

    // Check if bed is available
    const bed = await BedModel.findById(bed_id);
    if (!bed || bed.status !== 'Available') {
      return res.status(400).json({ message: 'Bed is not available' });
    }

    // Create allocation
    const allocation = await AllocationModel.create({
      student_id,
      bed_id,
      check_in,
      status: 'Active',
    });

    // Update bed status
    await BedModel.update(bed_id, { status: 'Occupied' });

    res.status(201).json({ message: 'Bed allocated to student', allocation });
  } catch (error) {
    res.status(500).json({ message: 'Failed to allocate bed', error });
  }
});

// Get allocation by student
router.get('/student/:student_id', authenticate, async (req, res) => {
  try {
    const allocations = await AllocationModel.findByStudentId(parseInt(req.params.student_id));
    res.json(allocations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch allocations', error });
  }
});

// Get active allocations
router.get('/', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const allocations = await AllocationModel.findActiveAllocations();
    res.json(allocations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch allocations', error });
  }
});

// Deallocate bed (Check-out)
router.put('/:id/checkout', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const allocation = await AllocationModel.findById(parseInt(req.params.id));
    if (!allocation) {
      return res.status(404).json({ message: 'Allocation not found' });
    }

    // Update allocation
    const updated = await AllocationModel.update(parseInt(req.params.id), {
      status: 'Inactive',
      check_out: new Date(),
    });

    // Update bed status
    await BedModel.update(allocation.bed_id, { status: 'Available' });

    res.json({ message: 'Student checked out', allocation: updated });
  } catch (error) {
    res.status(500).json({ message: 'Failed to checkout', error });
  }
});

export default router;
