import { Request, Response } from "express";
import Project from "../models/Project";

export const createProject = async (req: Request, res: Response) => {
  const p = new Project(req.body);
  await p.save();
  res.status(201).json(p);
};

export const getProjects = async (req: Request, res: Response) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
};

export const getProject = async (req: Request, res: Response) => {
  const p = await Project.findById(req.params.id);
  if (!p) return res.status(404).json({ message: "Not found" });
  return res.json(p);
};

export const updateProject = async (req: Request, res: Response) => {
  const p = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(p);
};

export const deleteProject = async (req: Request, res: Response) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
