"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const projectSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    tech: { type: [String], default: [] },
    liveUrl: String,
    repoUrl: String,
    image: String,
}, { timestamps: true });
exports.default = (0, mongoose_1.model)("Project", projectSchema);
//# sourceMappingURL=Project.js.map