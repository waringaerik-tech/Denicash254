import express from "express";
import app from "./backend/src/app.js";

const server = express();
server.use(app);

export default server;
