import cors from "cors";
import express from "express";
import { movieRoutes } from "./routes/movie.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/movies", movieRoutes);

export { app };
