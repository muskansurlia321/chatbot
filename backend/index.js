import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import chatbotRoutes from "./routes/chatbot.routes.js";
import cors from "cors";

const app = express();
dotenv.config();

const port = process.env.PORT || 3000;

//middleware
app.use(express.json());
app.use(cors());

//database connection code
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to MongoDB");
  })
  .catch((error) => {
    console.log("error connecting to mongoDB:", error);
  });

//defining routes
app.use("/bot/v1/", chatbotRoutes);

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on port ${port}`);
});
