import { Post } from '@/types/post';

/**
 * The maximum number of posts to display on a single page.
 */
export const NUM_PAGINATION = 7;

/**
 * Paginates a list of posts.
 *
 * @param {Post[]} posts - The list of posts to paginate.
 * @param {number} page - The 1-based page number to retrieve.
 * @returns {Post[] | undefined} The posts for the specified page, or undefined if the page is invalid.
 */
export const paginatePost = (
  posts: Post[],
  page: number,
): Post[] | undefined => {
  if (page <= 0) {
    return undefined;
  }

  const startIndex = (page - 1) * NUM_PAGINATION;
  const endIndex = startIndex + NUM_PAGINATION;

  if (startIndex >= posts.length) {
    return undefined;
  }

  return posts.slice(startIndex, endIndex);
};