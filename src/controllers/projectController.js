"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProject = exports.updateProject = exports.getProject = exports.getProjects = exports.createProject = void 0;
const express_1 = require("express");
const Project_1 = __importDefault(require("../models/Project"));
const createProject = async (req, res) => {
    const p = new Project_1.default(req.body);
    await p.save();
    res.status(201).json(p);
};
exports.createProject = createProject;
const getProjects = async (req, res) => {
    const projects = await Project_1.default.find().sort({ createdAt: -1 });
    res.json(projects);
};
exports.getProjects = getProjects;
const getProject = async (req, res) => {
    const p = await Project_1.default.findById(req.params.id);
    if (!p)
        return res.status(404).json({ message: "Not found" });
    res.json(p);
};
exports.getProject = getProject;
const updateProject = async (req, res) => {
    const p = await Project_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(p);
};
exports.updateProject = updateProject;
const deleteProject = async (req, res) => {
    await Project_1.default.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};
exports.deleteProject = deleteProject;
//# sourceMappingURL=projectController.js.map