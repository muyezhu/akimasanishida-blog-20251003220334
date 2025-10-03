import { Post } from '@/types/post';
import { paginatePost, NUM_PAGINATION } from './pagination';

// Mock Post data for testing
const createMockPost = (title: string): Post => ({
  title,
  content: `Content for ${title}`,
  category: 'testing',
  isPublic: true,
  tags: [],
});

const mockPosts: Post[] = Array.from({ length: 20 }, (_, i) =>
  createMockPost(`Post ${i + 1}`),
);

describe('paginatePost', () => {
  it('should return the correct posts for a given page', () => {
    const page2 = paginatePost(mockPosts, 2);
    expect(page2).toBeDefined();
    expect(page2?.length).toBe(NUM_PAGINATION);
    expect(page2?.[0].title).toBe('Post 8');
  });

  it('should return the first page correctly', () => {
    const page1 = paginatePost(mockPosts, 1);
    expect(page1).toBeDefined();
    expect(page1?.length).toBe(NUM_PAGINATION);
    expect(page1?.[0].title).toBe('Post 1');
  });

  it('should return the last page correctly, which may have fewer posts', () => {
    const totalPosts = mockPosts.length;
    const totalPages = Math.ceil(totalPosts / NUM_PAGINATION);
    const lastPage = paginatePost(mockPosts, totalPages);
    const expectedLength = totalPosts % NUM_PAGINATION || NUM_PAGINATION;
    
    expect(lastPage).toBeDefined();
    expect(lastPage?.length).toBe(expectedLength);
    expect(lastPage?.[0].title).toBe(`Post ${totalPosts - expectedLength + 1}`);
  });

  it('should return undefined for a page number greater than the total pages', () => {
    const totalPosts = mockPosts.length;
    const totalPages = Math.ceil(totalPosts / NUM_PAGINATION);
    const invalidPage = paginatePost(mockPosts, totalPages + 1);
    expect(invalidPage).toBeUndefined();
  });

  it('should return undefined for a page number of 0', () => {
    const page0 = paginatePost(mockPosts, 0);
    expect(page0).toBeUndefined();
  });

  it('should return undefined for a negative page number', () => {
    const negativePage = paginatePost(mockPosts, -1);
    expect(negativePage).toBeUndefined();
  });

  it('should return undefined when the post list is empty', () => {
    const emptyPosts: Post[] = [];
    const result = paginatePost(emptyPosts, 1);
    expect(result).toBeUndefined();
  });

  it('should handle a list of posts smaller than NUM_PAGINATION', () => {
    const fewPosts = mockPosts.slice(0, 3);
    const result = paginatePost(fewPosts, 1);
    expect(result).toBeDefined();
    expect(result?.length).toBe(3);
    expect(result?.[0].title).toBe('Post 1');

    const invalidPage = paginatePost(fewPosts, 2);
    expect(invalidPage).toBeUndefined();
  });

  it('should handle a list of posts that is an exact multiple of NUM_PAGINATION', () => {
    const exactPosts = mockPosts.slice(0, NUM_PAGINATION * 2);
    const lastPage = paginatePost(exactPosts, 2);
    expect(lastPage).toBeDefined();
    expect(lastPage?.length).toBe(NUM_PAGINATION);
    expect(lastPage?.[0].title).toBe(`Post ${NUM_PAGINATION + 1}`);

    const invalidPage = paginatePost(exactPosts, 3);
    expect(invalidPage).toBeUndefined();
  });
});