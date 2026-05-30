import express from "express";

const app = express(); // create an express application
app.use(express.json());

// routes import
import userRouter from "./routs/user.routs.js";
// routes decleration
app.use("/api/v1/users", userRouter);

export default app;
