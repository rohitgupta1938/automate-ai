import mongoose, { Types } from "mongoose";
const agentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },
    name: {
      type: String,
      require: true,
    },
    knowledgeBase: {
      type: String,
      require: true,
    },
    instructions: {
      type: String,
      require: true,
    },
    tools: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { timestamps: true }
);

const Agent = mongoose.model("Agent", agentSchema);

export default Agent;
