// src/lib/pagination.ts
import { PostWithId } from '@/types/post';

// Number of posts to display per page
export const NUM_PAGINATION = 7;

/**
 * Paginate posts for a specific page
 * @param posts - Array of posts to paginate
 * @param page - Page number (1-indexed)
 * @returns Array of posts for the specified page or undefined if page doesn't exist
 */
export function paginatePost(posts: PostWithId[], page: number): PostWithId[] | undefined {
  // Validate input
  if (!posts || posts.length === 0) {
    return page === 1 ? [] : undefined;
  }

  if (page < 1) {
    return undefined;
  }

  // Calculate pagination boundaries
  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / NUM_PAGINATION);

  // Check if the requested page exists
  if (page > totalPages) {
    return undefined;
  }

  // Calculate start and end indices for the requested page
  const startIndex = (page - 1) * NUM_PAGINATION;
  const endIndex = Math.min(startIndex + NUM_PAGINATION, totalPosts);

  // Return the posts for the requested page
  return posts.slice(startIndex, endIndex);
}

/**
 * Get total number of pages for given posts
 * @param posts - Array of posts
 * @returns Total number of pages
 */
export function getTotalPages(posts: PostWithId[]): number {
  if (!posts || posts.length === 0) {
    return 0;
  }
  return Math.ceil(posts.length / NUM_PAGINATION);
}

/**
 * Get pagination metadata
 * @param posts - Array of posts
 * @param currentPage - Current page number
 * @returns Object with pagination metadata
 */
export function getPaginationMetadata(posts: PostWithId[], currentPage: number) {
  const totalPages = getTotalPages(posts);
  const totalPosts = posts.length;
  
  return {
    currentPage,
    totalPages,
    totalPosts,
    postsPerPage: NUM_PAGINATION,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
    nextPage: currentPage < totalPages ? currentPage + 1 : null,
    previousPage: currentPage > 1 ? currentPage - 1 : null,
  };
}