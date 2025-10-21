"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = require("./config/config");
const auth_1 = __importDefault(require("./routes/auth"));
const projects_1 = __importDefault(require("./routes/projects"));
const contact_1 = __importDefault(require("./routes/contact"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.use("/api/auth", auth_1.default);
app.use("/api/projects", projects_1.default);
app.use("/api/contact", contact_1.default);
// Test endpoint
app.get("/", (req, res) => res.send("Backend API is running..."));
// Connect DB & start server
mongoose_1.default.connect(config_1.MONGO_URI)
    .then(() => {
    console.log("MongoDB connected");
    app.listen(config_1.PORT, () => console.log(`Server running on port ${config_1.PORT}`));
})
    .catch(err => console.error(err));
//# sourceMappingURL=server.js.map