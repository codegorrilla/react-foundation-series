import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";

//importing configs
import connectDb from "./config/mongoDb.js";

//importing routes
import userRouter from "./routes/userRoutes.js";

//initializing express
const app = express();
const port = process.env.PORT || 4001;
const allowedOrigins = ["http://localhost:5173"];

connectDb();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

//API endpoints
app.get("/", (req, res) => {
  res.send("API working fine.");
});

app.use("/api/user", userRouter);
app.listen(port, () => console.log(`Server started on port: ${port}`));
