const Application = require('../models/Application');

// @desc    Get dashboard summary
// @route   GET /api/analytics/summary
// @access  Private
const getSummary = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id });

    const total = applications.length;
    const saved = applications.filter((a) => a.stage === 'SAVED').length;
    const applied = applications.filter((a) => a.stage === 'APPLIED').length;
    const oa = applications.filter((a) => a.stage === 'OA').length;
    const screen = applications.filter((a) => a.stage === 'SCREEN').length;
    const tech = applications.filter((a) => a.stage === 'TECH').length;
    const hm = applications.filter((a) => a.stage === 'HM').length;
    const offer = applications.filter((a) => a.stage === 'OFFER').length;
    const accepted = applications.filter((a) => a.stage === 'ACCEPTED').length;
    const rejected = applications.filter((a) => a.stage === 'REJECT').length;

    // Calculate response rate (applications that moved beyond APPLIED)
    const responses = applications.filter(
      (a) => a.stage !== 'SAVED' && a.stage !== 'APPLIED'
    ).length;
    const responseRate =
      applied > 0 ? ((responses / applied) * 100).toFixed(1) : 0;

    // Calculate offer rate
    const offerRate =
      applied > 0 ? ((offer / applied) * 100).toFixed(1) : 0;

    res.json({
      success: true,
      data: {
        total,
        saved,
        applied,
        oa,
        screen,
        tech,
        hm,
        offer,
        accepted,
        rejected,
        responseRate,
        offerRate,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get funnel metrics
// @route   GET /api/analytics/funnel
// @access  Private
const getFunnel = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id });

    const stages = ['APPLIED', 'OA', 'SCREEN', 'TECH', 'HM', 'OFFER', 'ACCEPTED', 'REJECT'];
    const funnel = {};

    stages.forEach((stage) => {
      funnel[stage] = applications.filter((a) => a.stage === stage).length;
    });

    res.json({ success: true, data: funnel });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get application velocity (applications per week)
// @route   GET /api/analytics/velocity
// @access  Private
const getVelocity = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id }).sort({
      createdAt: 1,
    });

    // Group by week
    const weeklyData = {};
    applications.forEach((app) => {
      const date = new Date(app.createdAt);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay());
      const weekKey = weekStart.toISOString().split('T')[0];

      if (!weeklyData[weekKey]) {
        weeklyData[weekKey] = 0;
      }
      weeklyData[weekKey]++;
    });

    // Convert to array and sort
    const velocity = Object.entries(weeklyData)
      .map(([week, count]) => ({ week, count }))
      .sort((a, b) => new Date(a.week) - new Date(b.week))
      .slice(-8); // Last 8 weeks

    res.json({ success: true, data: velocity });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSummary, getFunnel, getVelocity };
