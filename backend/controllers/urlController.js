const { nanoid } = require("nanoid");
const Url = require("../models/Url");

const testUrlController = (req, res) => {
  res.status(200).json({
    success: true,
    message: "URL Controller Working Successfully",
  });
};

const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: "Original URL is required",
      });
    }

    try {
      new URL(originalUrl);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid URL format",
      });
    }

    const shortCode = nanoid(6);

    const url = await Url.create({
      originalUrl,
      shortCode,
      user: req.user.userId,
    });

    res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      url,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({
      shortCode,
    });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    url.clicks += 1;

    url.visits.push({
      visitedAt: new Date(),
    });

    await url.save();

    return res.redirect(url.originalUrl);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getUrlAnalytics = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({
      shortCode,
      user: req.user.userId,
    });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    const lastVisited =
      url.visits.length > 0
        ? url.visits[url.visits.length - 1].visitedAt
        : null;

    const recentVisits = url.visits
      .slice(-5)
      .reverse();

    res.status(200).json({
      success: true,
      analytics: {
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        clicks: url.clicks,
        createdAt: url.createdAt,
        lastVisited,
        recentVisits,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getUserUrls = async (req, res) => {
  try {
    const urls = await Url.find({
      user: req.user.userId,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: urls.length,
      urls,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getDashboardSummary = async (
  req,
  res
) => {
  try {
    const urls = await Url.find({
      user: req.user.userId,
    });

    // Total URLs
    const totalUrls = urls.length;

    // Total Clicks
    const totalClicks = urls.reduce(
      (sum, url) => sum + url.clicks,
      0
    );

    // Today's Clicks
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let todaysClicks = 0;

    urls.forEach((url) => {
      url.visits.forEach((visit) => {
        const visitDate = new Date(
          visit.visitedAt
        );

        if (visitDate >= today) {
          todaysClicks++;
        }
      });
    });

    // Active Links
    const activeLinks = urls.filter(
      (url) => url.clicks > 0
    ).length;

    // Top Performing URLs
    const topUrls = [...urls]
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 5)
      .map((url) => ({
        _id: url._id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        clicks: url.clicks,
        createdAt: url.createdAt,
      }));

    res.status(200).json({
      success: true,
      summary: {
        totalUrls,
        totalClicks,
        todaysClicks,
        activeLinks,
        topUrls,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const deleteUrl = async (req, res) => {
  try {
    const { id } = req.params;

    const url = await Url.findOne({
      _id: id,
      user: req.user.userId,
    });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    await Url.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "URL deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  testUrlController,
  createShortUrl,
  redirectUrl,
  getUrlAnalytics,
  getUserUrls,
  getDashboardSummary,
  deleteUrl,
};