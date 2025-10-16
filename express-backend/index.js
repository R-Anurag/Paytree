import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import cors from "cors";
import useRoutes from "./routes/user.js";

const PORT = process.env.PORT || 8080;
const app = express();
const isDev = process.env.NODE_ENV === "development";
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: isDev ? "http://localhost:3000" : `${process.env.CLIENT_URL}`,
  })
);

app.use("/api/user", useRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${isDev ? "development" : "production"} mode`);
});