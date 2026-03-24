import express from 'express';
import {
  getConsumerProducts,
  getConsumerProductById,
  deleteConsumerProduct,
  createConsumerProduct,
  updateConsumerProduct,
} from '../controllers/consumerProductController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(getConsumerProducts).post(protect, admin, createConsumerProduct);
router
  .route('/:id')
  .get(getConsumerProductById)
  .delete(protect, admin, deleteConsumerProduct)
  .put(protect, admin, updateConsumerProduct);

export default router;
