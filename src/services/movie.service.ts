import { prisma } from "../prisma/client";

export interface MovieData {
  title: string;
  posterUrl: string;
  rating: number;
}

export class MovieService {
  async create(data: MovieData) {
    return prisma.movie.create({
      data,
    });
  }

  async findAll() {
    return prisma.movie.findMany();
  }

  async findById(id: number) {
    return prisma.movie.findUnique({
      where: { id },
    });
  }

  async update(id: number, data: MovieData) {
    return prisma.movie.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.movie.delete({
      where: { id },
    });
  }
}
