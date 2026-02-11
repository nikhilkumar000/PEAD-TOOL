import express from "express";
import Earnings from "../models/Earnings.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await Earnings.find().sort({ announcementDate: -1 }).limit(50);
  res.json(data);
});

export default router;
