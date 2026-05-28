const express = require('express');
const {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
  updateStage,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/').get(protect, getApplications).post(protect, createApplication);
router
  .route('/:id')
  .get(protect, getApplication)
  .put(protect, updateApplication)
  .delete(protect, deleteApplication);
router.patch('/:id/stage', protect, updateStage);

module.exports = router;
