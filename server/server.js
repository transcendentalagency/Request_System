import dotenv from "@dotenvx/dotenvx";
dotenv.config();
import express from "express";
const app = express();
import routes from "./routes/index.js";
import cors from "cors";
const PORT = 5500;

const origins = ["http://localhost:5173"];

app.use(express.json());
app.use(
  cors({
    origin: origins,
    credentials: false, // true only if sending cookies
  }),
);

app.use("/api", routes);

app.listen(PORT, () => {
  console.log(`Server is on port: `, PORT);
});
