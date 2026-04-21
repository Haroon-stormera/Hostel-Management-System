import { Router } from 'express';
import { RoomModel, BedModel } from '../models/Room';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// ===== ROOMS =====

// Create room
router.post('/', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const room = await RoomModel.create(req.body);
    res.status(201).json({ message: 'Room created', room });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create room', error });
  }
});

// Get all rooms
router.get('/', authenticate, async (req, res) => {
  try {
    const { hostel_id } = req.query;
    let rooms;
    if (hostel_id) {
      rooms = await RoomModel.findByHostelId(parseInt(hostel_id as string));
    } else {
      rooms = await RoomModel.findByHostelId(1);
    }
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch rooms', error });
  }
});

// Get available rooms
router.get('/available/:hostel_id', authenticate, async (req, res) => {
  try {
    const rooms = await RoomModel.findAvailableRooms(parseInt(req.params.hostel_id));
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch available rooms', error });
  }
});

// Update room
router.put('/:id', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const room = await RoomModel.update(parseInt(req.params.id), req.body);
    res.json({ message: 'Room updated', room });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update room', error });
  }
});

// Delete room
router.delete('/:id', authenticate, authorize('Super Admin'), async (req, res) => {
  try {
    const deleted = await RoomModel.delete(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ message: 'Room not found' });
    }
    res.json({ message: 'Room deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete room', error });
  }
});

// ===== BEDS =====

// Create bed
router.post('/bed', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const bed = await BedModel.create(req.body);
    res.status(201).json({ message: 'Bed created', bed });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create bed', error });
  }
});

// Get beds by room
router.get('/beds/:room_id', authenticate, async (req, res) => {
  try {
    const beds = await BedModel.findByRoomId(parseInt(req.params.room_id));
    res.json(beds);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch beds', error });
  }
});

// Get available beds
router.get('/beds/available/:room_id', authenticate, async (req, res) => {
  try {
    const beds = await BedModel.findAvailableBeds(parseInt(req.params.room_id));
    res.json(beds);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch available beds', error });
  }
});

// Update bed
router.put('/bed/:id', authenticate, authorize('Super Admin', 'Warden'), async (req, res) => {
  try {
    const bed = await BedModel.update(parseInt(req.params.id), req.body);
    res.json({ message: 'Bed updated', bed });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update bed', error });
  }
});

export default router;
