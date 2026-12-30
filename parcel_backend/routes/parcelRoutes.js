import express from 'express';
import {
  bookParcel,
  getAllParcels,
  trackParcel,
  updateParcelStatus
} from '../controllers/parcelController.js';

const router = express.Router();

router.post('/book', bookParcel);
router.get('/', getAllParcels);
router.get('/track/:trackingId', trackParcel);
router.patch('/:trackingId/status', updateParcelStatus);

export default router;