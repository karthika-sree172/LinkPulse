const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  testUrlController,
  createShortUrl,
  getUrlAnalytics,
  getUserUrls,
  getDashboardSummary,
  deleteUrl,
} = require("../controllers/urlController");

// Test Route
router.get("/test", testUrlController);

// Create URL
router.post(
  "/create",
  authMiddleware,
  createShortUrl
);

// Delete URL
router.delete(
  "/delete/:id",
  authMiddleware,
  deleteUrl
);

// Analytics Route
router.get(
  "/analytics/:shortCode",
  authMiddleware,
  getUrlAnalytics
);

// Get All URLs
router.get(
  "/my-urls",
  authMiddleware,
  getUserUrls
);

// Dashboard Summary
router.get(
  "/dashboard",
  authMiddleware,
  getDashboardSummary
);

module.exports = router;