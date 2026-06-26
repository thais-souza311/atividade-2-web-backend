import { Router } from "express";
import { MovieController } from "../controllers/movie.controller";

const router = Router();
const movieController = new MovieController();

router.get("/", movieController.findAll);
router.get("/:id", movieController.findById);
router.post("/", movieController.create);
router.put("/:id", movieController.update);
router.delete("/:id", movieController.delete);

export { router as movieRoutes };
