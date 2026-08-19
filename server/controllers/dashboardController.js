const { getDashboardStats } = require("../services/statsService");
const { categories } = require("../data/neetcode150");

// GET /api/dashboard - Complete dashboard metrics
exports.getDashboard = async (req, res) => {
  try {
    const stats = await getDashboardStats(new Date());
    res.json({ success: true, data: stats });
  } catch (error) {
    console.error("Error in getDashboard:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/categories - All NeetCode categories
exports.getCategories = async (req, res) => {
  try {
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
