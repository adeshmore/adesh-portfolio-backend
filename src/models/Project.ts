import { Schema, model } from "mongoose";

interface IProject {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tech: { type: [String], default: [] },
  liveUrl: String,
  repoUrl: String,
  image: String,
}, { timestamps: true });

export default model<IProject>("Project", projectSchema);
