import { Router } from "express";
import * as ctrl from "../controllers/projectController";
import { authenticate } from "../middleware/auth";

const router = Router();
router.get("/", ctrl.getProjects);
router.get("/:id", ctrl.getProject);
router.post("/", authenticate, ctrl.createProject);
router.put("/:id", authenticate, ctrl.updateProject);
router.delete("/:id", authenticate, ctrl.deleteProject);

export default router;
