import express from 'express';
const router = express.Router();
import Exercise from '../models/Exercise.js'; // ✅ Simplified single model

// ✅ Confirm file is loaded
console.log("✅ exerciseRoutes.js loaded");

// ✅ Test route
router.get('/test', (req, res) => {
  console.log("🧪 /api/exercises/test route hit");
  res.send("✅ Test route is working");
});

// ✅ Get single exercise by code
router.get('/by-code/:code', async (req, res) => {
  try {
    const code = req.params.code;
    console.log("🔍 Looking for:", code);

    const exercise = await Exercise.findOne({ code });
    if (!exercise) {
      console.log("❌ Exercise not found:", code);
      return res.status(404).json({ message: 'Exercise not found' });
    }

    console.log("✅ Found:", code);
    res.json(exercise);
  } catch (err) {
    console.error("❌ DB error:", err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/grouped', async (req, res) => {
  try {
    const exercises = await Exercise.find({});

    const grouped = {
      // 📊 Statistics
      basics: [],
      mean: [],
      sd: [],
      insights: [],

      // 🧮 Differential (New!)
      functions: [],
      evenodd: [],
      derivatives: [],
      applications: [],
    };

    for (const item of exercises) {
      if (item.code.startsWith("Basics_")) grouped.basics.push({ code: item.code, title: item.title, _id: item._id });
      else if (item.code.startsWith("Mean_")) grouped.mean.push({ code: item.code, title: item.title, _id: item._id });
      else if (item.code.startsWith("SD_")) grouped.sd.push({ code: item.code, title: item.title, _id: item._id });
      else if (item.code.startsWith("Insights_")) grouped.insights.push({ code: item.code, title: item.title, _id: item._id });

      else if (item.code.startsWith("Functions_")) grouped.functions.push({ code: item.code, title: item.title, _id: item._id });
      else if (item.code.startsWith("EvenOdd_")) grouped.evenodd.push({ code: item.code, title: item.title, _id: item._id });
      else if (item.code.startsWith("Derivative_"))grouped.derivatives.push({ code: item.code, title: item.title, _id: item._id });
              

      else if (item.code.startsWith("Applications_")) grouped.applications.push({ code: item.code, title: item.title, _id: item._id });
    }

    console.log("✅ /grouped returned:", Object.fromEntries(Object.entries(grouped).map(([k, v]) => [k, v.length])));
    res.json(grouped);
  } catch (err) {
    console.error("❌ Error in /api/exercises/grouped:", err);
    res.status(500).json({ error: "Failed to load exercises" });
  }
});



export default router;
