// src/lib/__tests__/pagination.test.ts
import { Timestamp } from 'firebase/firestore';
import { paginatePost, NUM_PAGINATION, getTotalPages, getPaginationMetadata } from '../pagination';
import { PostWithId } from '@/types/post';

// Helper function to create mock posts
const createMockPost = (id: string, title: string): PostWithId => ({
  id,
  title,
  slug: `post-${id}`,
  content: `Content for post ${id}`,
  category: 'test',
  isPublic: true,
  publishDate: Timestamp.now(),
  updateDate: null,
  tags: [],
});

// Create an array of mock posts
const createMockPosts = (count: number): PostWithId[] => {
  return Array.from({ length: count }, (_, i) => 
    createMockPost(`${i + 1}`, `Post ${i + 1}`)
  );
};

describe('paginatePost', () => {
  describe('Basic functionality', () => {
    it('should return posts for the first page', () => {
      const posts = createMockPosts(10);
      const result = paginatePost(posts, 1);
      
      expect(result).toBeDefined();
      expect(result).toHaveLength(NUM_PAGINATION);
      expect(result![0].id).toBe('1');
      expect(result![NUM_PAGINATION - 1].id).toBe(String(NUM_PAGINATION));
    });

    it('should return remaining posts for the last page', () => {
      const posts = createMockPosts(10);
      const result = paginatePost(posts, 2);
      
      expect(result).toBeDefined();
      expect(result).toHaveLength(3); // 10 - 7 = 3 posts remaining
      expect(result![0].id).toBe('8');
      expect(result![2].id).toBe('10');
    });

    it('should return exactly NUM_PAGINATION posts when available', () => {
      const posts = createMockPosts(NUM_PAGINATION * 3); // 21 posts
      const result = paginatePost(posts, 2);
      
      expect(result).toBeDefined();
      expect(result).toHaveLength(NUM_PAGINATION);
    });
  });

  describe('Edge cases', () => {
    it('should return undefined for non-existent page', () => {
      const posts = createMockPosts(5);
      const result = paginatePost(posts, 2); // Only 1 page exists
      
      expect(result).toBeUndefined();
    });

    it('should return undefined for page 0', () => {
      const posts = createMockPosts(10);
      const result = paginatePost(posts, 0);
      
      expect(result).toBeUndefined();
    });

    it('should return undefined for negative page numbers', () => {
      const posts = createMockPosts(10);
      const result = paginatePost(posts, -1);
      
      expect(result).toBeUndefined();
    });

    it('should return empty array for page 1 with empty posts array', () => {
      const posts: PostWithId[] = [];
      const result = paginatePost(posts, 1);
      
      expect(result).toBeDefined();
      expect(result).toEqual([]);
    });

    it('should return undefined for page 2 with empty posts array', () => {
      const posts: PostWithId[] = [];
      const result = paginatePost(posts, 2);
      
      expect(result).toBeUndefined();
    });

    it('should handle exactly NUM_PAGINATION posts', () => {
      const posts = createMockPosts(NUM_PAGINATION);
      
      const page1 = paginatePost(posts, 1);
      expect(page1).toBeDefined();
      expect(page1).toHaveLength(NUM_PAGINATION);
      
      const page2 = paginatePost(posts, 2);
      expect(page2).toBeUndefined();
    });

    it('should handle one more than NUM_PAGINATION posts', () => {
      const posts = createMockPosts(NUM_PAGINATION + 1);
      
      const page1 = paginatePost(posts, 1);
      expect(page1).toBeDefined();
      expect(page1).toHaveLength(NUM_PAGINATION);
      
      const page2 = paginatePost(posts, 2);
      expect(page2).toBeDefined();
      expect(page2).toHaveLength(1);
    });
  });

  describe('Large dataset handling', () => {
    it('should handle large number of posts', () => {
      const posts = createMockPosts(1000);
      const totalPages = Math.ceil(1000 / NUM_PAGINATION);
      
      // Test first page
      const firstPage = paginatePost(posts, 1);
      expect(firstPage).toBeDefined();
      expect(firstPage).toHaveLength(NUM_PAGINATION);
      expect(firstPage![0].id).toBe('1');
      
      // Test middle page
      const middlePage = paginatePost(posts, 50);
      expect(middlePage).toBeDefined();
      expect(middlePage).toHaveLength(NUM_PAGINATION);
      expect(middlePage![0].id).toBe(String((50 - 1) * NUM_PAGINATION + 1));
      
      // Test last page
      const lastPage = paginatePost(posts, totalPages);
      expect(lastPage).toBeDefined();
      const expectedLastPageCount = 1000 % NUM_PAGINATION || NUM_PAGINATION;
      expect(lastPage).toHaveLength(expectedLastPageCount);
      
      // Test beyond last page
      const beyondLastPage = paginatePost(posts, totalPages + 1);
      expect(beyondLastPage).toBeUndefined();
    });
  });

  describe('Data integrity', () => {
    it('should not modify the original posts array', () => {
      const posts = createMockPosts(10);
      const originalLength = posts.length;
      const originalFirstPost = { ...posts[0] };
      
      paginatePost(posts, 1);
      
      expect(posts).toHaveLength(originalLength);
      expect(posts[0]).toEqual(originalFirstPost);
    });

    it('should return correct posts in correct order', () => {
      const posts = createMockPosts(15);
      
      const page1 = paginatePost(posts, 1);
      const page2 = paginatePost(posts, 2);
      const page3 = paginatePost(posts, 3);
      
      // Check page 1
      expect(page1).toBeDefined();
      for (let i = 0; i < NUM_PAGINATION; i++) {
        expect(page1![i].id).toBe(String(i + 1));
      }
      
      // Check page 2
      expect(page2).toBeDefined();
      for (let i = 0; i < NUM_PAGINATION; i++) {
        expect(page2![i].id).toBe(String(NUM_PAGINATION + i + 1));
      }
      
      // Check page 3
      expect(page3).toBeDefined();
      expect(page3).toHaveLength(1); // 15 - 14 = 1
      expect(page3![0].id).toBe('15');
    });
  });
});

describe('getTotalPages', () => {
  it('should calculate correct number of pages', () => {
    expect(getTotalPages(createMockPosts(0))).toBe(0);
    expect(getTotalPages(createMockPosts(1))).toBe(1);
    expect(getTotalPages(createMockPosts(NUM_PAGINATION))).toBe(1);
    expect(getTotalPages(createMockPosts(NUM_PAGINATION + 1))).toBe(2);
    expect(getTotalPages(createMockPosts(NUM_PAGINATION * 2))).toBe(2);
    expect(getTotalPages(createMockPosts(NUM_PAGINATION * 2 + 1))).toBe(3);
    expect(getTotalPages(createMockPosts(100))).toBe(Math.ceil(100 / NUM_PAGINATION));
  });

  it('should handle empty array', () => {
    expect(getTotalPages([])).toBe(0);
  });
});

describe('getPaginationMetadata', () => {
  it('should return correct metadata for first page', () => {
    const posts = createMockPosts(20);
    const metadata = getPaginationMetadata(posts, 1);
    
    expect(metadata).toEqual({
      currentPage: 1,
      totalPages: 3,
      totalPosts: 20,
      postsPerPage: NUM_PAGINATION,
      hasNextPage: true,
      hasPreviousPage: false,
      nextPage: 2,
      previousPage: null,
    });
  });

  it('should return correct metadata for middle page', () => {
    const posts = createMockPosts(20);
    const metadata = getPaginationMetadata(posts, 2);
    
    expect(metadata).toEqual({
      currentPage: 2,
      totalPages: 3,
      totalPosts: 20,
      postsPerPage: NUM_PAGINATION,
      hasNextPage: true,
      hasPreviousPage: true,
      nextPage: 3,
      previousPage: 1,
    });
  });

  it('should return correct metadata for last page', () => {
    const posts = createMockPosts(20);
    const metadata = getPaginationMetadata(posts, 3);
    
    expect(metadata).toEqual({
      currentPage: 3,
      totalPages: 3,
      totalPosts: 20,
      postsPerPage: NUM_PAGINATION,
      hasNextPage: false,
      hasPreviousPage: true,
      nextPage: null,
      previousPage: 2,
    });
  });

  it('should handle single page scenario', () => {
    const posts = createMockPosts(5);
    const metadata = getPaginationMetadata(posts, 1);
    
    expect(metadata).toEqual({
      currentPage: 1,
      totalPages: 1,
      totalPosts: 5,
      postsPerPage: NUM_PAGINATION,
      hasNextPage: false,
      hasPreviousPage: false,
      nextPage: null,
      previousPage: null,
    });
  });

  it('should handle empty posts array', () => {
    const metadata = getPaginationMetadata([], 1);
    
    expect(metadata).toEqual({
      currentPage: 1,
      totalPages: 0,
      totalPosts: 0,
      postsPerPage: NUM_PAGINATION,
      hasNextPage: false,
      hasPreviousPage: false,
      nextPage: null,
      previousPage: null,
    });
  });
});