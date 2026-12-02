import express from "express";
import {
  createAgent,
  deleteAgent,
  getAgentById,
  getAllAgents,
} from "../controllers/agent.controller.js";
import protect from "../middleware/protect.js";
const agentRoute = express.Router();

agentRoute.post("/", protect, createAgent);
agentRoute.get("/all", protect, getAllAgents);
agentRoute.get("/:id", protect, getAgentById);
agentRoute.delete("/:id", protect, deleteAgent);

export default agentRoute;
