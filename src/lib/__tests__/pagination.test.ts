import { paginatePost, NUM_PAGINATION } from '../pagination';
import { Post } from '@/types/post';

const createPosts = (count: number): Post[] =>
  Array.from({ length: count }, (_, index) => ({
    slug: `post-${index + 1}`,
    title: `Post ${index + 1}`,
    content: `Content ${index + 1}`,
    category: 'category',
    isPublic: true,
    publishDate: null,
    updateDate: null,
    tags: [],
  }));

describe('paginatePost', () => {
  it('returns posts for the first page up to NUM_PAGINATION items', () => {
    const posts = createPosts(NUM_PAGINATION + 2);

    const result = paginatePost(posts, 1);

    expect(result).toHaveLength(NUM_PAGINATION);
    expect(result?.[0]?.slug).toBe('post-1');
    expect(result?.[NUM_PAGINATION - 1]?.slug).toBe(`post-${NUM_PAGINATION}`);
  });

  it('returns remaining posts for the last available page', () => {
    const totalPosts = NUM_PAGINATION + 3;
    const posts = createPosts(totalPosts);
    const expectedRemainder = totalPosts - NUM_PAGINATION;

    const result = paginatePost(posts, 2);

    expect(result).toHaveLength(expectedRemainder);
    expect(result?.[0]?.slug).toBe(`post-${NUM_PAGINATION + 1}`);
  });

  it('returns undefined when the page does not exist', () => {
    const posts = createPosts(NUM_PAGINATION);

    expect(paginatePost(posts, 0)).toBeUndefined();
    expect(paginatePost(posts, -1)).toBeUndefined();
    expect(paginatePost(posts, 3)).toBeUndefined();
  });

  it('returns undefined when page is not an integer', () => {
    const posts = createPosts(NUM_PAGINATION);

    expect(paginatePost(posts, 1.5)).toBeUndefined();
  });
});
