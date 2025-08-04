import { RequestHandler } from "express";
import { Disciple } from "../models/Disciple";

export const handleDemo: RequestHandler = async (req, res) => {
  try {
    const disciples = await Disciple.find();
    res.status(200).json({ disciples });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch disciples", details: err });
  }
};
