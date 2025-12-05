import type { FastifyInstance } from "fastify";
import { fileStorageService } from "../../common/file-storage.service"; // Import the new service

type CreatePostData = {
  img_url: string;
  caption: string;
};

type CreatePostServiceArgs = {
  caption: string;
  imageFile?: { buffer: Buffer; filename: string };
};

export const postsService = (fastify: FastifyInstance) => {
  return {
    create: async (data: CreatePostServiceArgs) => {
      fastify.log.info(`Creating a new post`);

      let img_url = "https://images.unsplash.com/photo-1518791841217-8f162f1e1131"; // fallback

      if (data.imageFile) {
        const relativePath = await fileStorageService.saveImage(
          data.imageFile.buffer,
          data.imageFile.filename
        );

        // Convert to full URL
        img_url = `http://localhost:3000${relativePath}`;
      }

      const post = fastify.transactions.posts.create({
        img_url,
        caption: data.caption,
      });

      return post;
    },

    findAll: async () => {
      const posts = await fastify.transactions.posts.findMany();

      // Normalize all image URLs to full paths
      return posts.map((post) => ({
        ...post,
        img_url: post.img_url.startsWith("/")
          ? `http://localhost:3000${post.img_url}`
          : post.img_url,
      }));
    },
  };
};