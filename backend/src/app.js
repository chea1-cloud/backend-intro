import express from "express";

const app = express(); // create an express application
app.use(express.json());

// routes import
import userRouter from "./routs/user.routs.js";
import postRouter from "./routs/post.route.js";
// routes decleration
app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);

export default app;
