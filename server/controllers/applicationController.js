const Application = require('../models/Application');
const Company = require('../models/Company');

// @desc    Get all applications for a user
// @route   GET /api/applications
// @access  Private
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id })
      .populate('companyId', 'name website location')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
const getApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('companyId', 'name website location');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check ownership
    if (application.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({ success: true, data: application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new application
// @route   POST /api/applications
// @access  Private
const createApplication = async (req, res) => {
  try {
    const { companyName, ...appData } = req.body;

    // Find or create company
    let companyId = null;
    if (companyName) {
      let company = await Company.findOne({ name: companyName });
      if (!company) {
        company = await Company.create({ name: companyName });
      }
      companyId = company._id;
    }

    const application = await Application.create({
      userId: req.user.id,
      companyId,
      companyName,
      ...appData,
    });

    const populatedApp = await Application.findById(application._id).populate(
      'companyId',
      'name website location'
    );

    res.status(201).json({ success: true, data: populatedApp });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application
// @route   PUT /api/applications/:id
// @access  Private
const updateApplication = async (req, res) => {
  try {
    let application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check ownership
    if (application.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { companyName, ...updateData } = req.body;

    // Handle company update
    if (companyName) {
      let company = await Company.findOne({ name: companyName });
      if (!company) {
        company = await Company.create({ name: companyName });
      }
      updateData.companyId = company._id;
      updateData.companyName = companyName;
    }

    application = await Application.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('companyId', 'name website location');

    res.json({ success: true, data: application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete application
// @route   DELETE /api/applications/:id
// @access  Private
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check ownership
    if (application.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await application.deleteOne();

    res.json({ success: true, message: 'Application deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application stage
// @route   PATCH /api/applications/:id/stage
// @access  Private
const updateStage = async (req, res) => {
  try {
    const { stage, note } = req.body;

    let application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check ownership
    if (application.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application = await Application.findByIdAndUpdate(
      req.params.id,
      { stage, statusNote: note },
      { new: true, runValidators: true }
    ).populate('companyId', 'name website location');

    res.json({ success: true, data: application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
  updateStage,
};
