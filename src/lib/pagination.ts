import { Post } from '@/types/post';

export const NUM_PAGINATION = 7;

export function paginatePost(posts: Post[], page: number): Post[] | undefined {
  if (!Number.isInteger(page) || page <= 0) {
    return undefined;
  }

  const startIndex = (page - 1) * NUM_PAGINATION;
  if (startIndex >= posts.length) {
    return undefined;
  }

  return posts.slice(startIndex, startIndex + NUM_PAGINATION);
}
