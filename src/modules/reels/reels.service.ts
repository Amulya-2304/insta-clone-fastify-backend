import type { FastifyInstance } from "fastify";

export const reelsService = (fastify: FastifyInstance) => {
  return {
    getAll: async () => {
      fastify.log.info("Getting all reels");
      return fastify.transactions.reels.getAll();
    },
  };
};