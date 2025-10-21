"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.contact = void 0;
const express_1 = require("express");
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = require("../config/config");
const contact = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const transporter = nodemailer_1.default.createTransport({
            host: config_1.EMAIL_CONFIG.host,
            port: config_1.EMAIL_CONFIG.port,
            secure: config_1.EMAIL_CONFIG.port === 465,
            auth: { user: config_1.EMAIL_CONFIG.user, pass: config_1.EMAIL_CONFIG.pass },
        });
        await transporter.sendMail({
            from: `${name} <${email}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `Portfolio message from ${name}`,
            text: message,
        });
        res.json({ message: "Message sent" });
    }
    catch (err) {
        res.status(500).json({ message: "Failed to send message" });
    }
};
exports.contact = contact;
//# sourceMappingURL=contactController.js.map