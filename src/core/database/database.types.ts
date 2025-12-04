import type { Reel } from "../modules/reels/reels.types";
import type { CreatePostDto } from "../modules/posts/posts.types";

export type Transactions = {
  posts: {
    create: (post: CreatePostDto) => any;
    getAll: () => any[];
    getById: (id: number) => any;
  };
  reels: {
    getAll: () => Reel[];
  };
};