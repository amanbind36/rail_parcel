import express from 'express';
import { createTrain, getAllTrains, searchTrains } from '../controllers/trainController.js';

const router = express.Router();

router.post('/', createTrain);
router.get('/', getAllTrains);
router.get('/search', searchTrains);

export default router;