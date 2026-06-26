import { Request, Response } from "express";
import { MovieService } from "../services/movie.service";

const movieService = new MovieService();

export class MovieController {
  async create(req: Request, res: Response) {
    const movie = await movieService.create(req.body);

    res.status(201).json(movie);
  }

  async findAll(_req: Request, res: Response) {
    const movies = await movieService.findAll();

    res.status(200).json(movies);
  }

  async findById(req: Request, res: Response) {
    const id = Number(req.params.id);
    const movie = await movieService.findById(id);

    if (!movie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }

    res.status(200).json(movie);
  }

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const movie = await movieService.update(id, req.body);

    res.status(200).json(movie);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);

    await movieService.delete(id);

    res.status(204).send();
  }
}
