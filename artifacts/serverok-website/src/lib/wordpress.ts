const GQL_ENDPOINT = "https://backend.serverok.in/graphql";
const WP_REST_API = "https://backend.serverok.in/wp-json/wp/v2";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Post {
  databaseId: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: {
    sourceUrl: string;
    altText: string;
    width?: number;
    height?: number;
  } | null;
  categories: { id: number; name: string; slug: string }[];
  author: { name: string; avatarUrl: string | null } | null;
}

export interface PostsResult {
  posts: Post[];
  total: number;
  totalPages: number;
}

// ─── GraphQL fetcher ──────────────────────────────────────────────────────────

async function gqlFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const res = await fetch(GQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`GraphQL request failed: ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`GraphQL error: ${json.errors[0].message}`);
  }
  return json.data as T;
}

// ─── Shared post fragment ──────────────────────────────────────────────────────

const POST_FIELDS = `
  databaseId
  slug
  date
  title
  excerpt
  content
  featuredImage {
    node {
      sourceUrl
      altText
      mediaDetails { width height }
    }
  }
  categories {
    nodes { databaseId name slug }
  }
  author {
    node {
      name
      avatar { url }
    }
  }
`;

// ─── Mapper ───────────────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
/** Replace https://backend.serverok.in/... hrefs with local paths */
function rewriteBackendLinks(html: string): string {
  return html.replace(
    /https?:\/\/backend\.serverok\.in\//g,
    "/"
  );
}

function mapPost(node: any): Post {
  return {
    databaseId: node.databaseId,
    slug: node.slug,
    date: node.date,
    title: node.title ?? "",
    excerpt: node.excerpt ?? "",
    content: rewriteBackendLinks(node.content ?? ""),
    featuredImage: node.featuredImage?.node
      ? {
          sourceUrl: node.featuredImage.node.sourceUrl,
          altText: node.featuredImage.node.altText ?? "",
          width: node.featuredImage.node.mediaDetails?.width,
          height: node.featuredImage.node.mediaDetails?.height,
        }
      : null,
    categories: (node.categories?.nodes ?? []).map(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (c: any) => ({ id: c.databaseId, name: c.name, slug: c.slug })
    ),
    author: node.author?.node
      ? {
          name: node.author.node.name,
          avatarUrl: node.author.node.avatar?.url ?? null,
        }
      : null,
  };
}

// ─── Total count (lightweight REST HEAD) ─────────────────────────────────────

async function getTotalPostCount(): Promise<number> {
  try {
    const res = await fetch(`${WP_REST_API}/posts?per_page=1`, {
      method: "HEAD",
      next: { revalidate: 3600 },
    });
    return parseInt(res.headers.get("X-WP-Total") ?? "0", 10);
  } catch {
    return 0;
  }
}

// ─── Cursor resolver for page-number → GraphQL cursor ────────────────────────
// For page > 1 we do a lightweight query (no post fields, just cursor) that is
// independently cached by Next.js so it only runs once per page-number.

async function getCursorForPage(
  page: number,
  perPage: number
): Promise<string | null> {
  if (page <= 1) return null;
  const skipCount = (page - 1) * perPage;
  const data = await gqlFetch<{
    posts: { pageInfo: { endCursor: string } };
  }>(`query CursorPage { posts(first: ${skipCount}) { pageInfo { endCursor } } }`);
  return data.posts.pageInfo.endCursor ?? null;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function getPosts(
  page = 1,
  perPage = 12
): Promise<PostsResult> {
  const [afterCursor, total] = await Promise.all([
    getCursorForPage(page, perPage),
    getTotalPostCount(),
  ]);

  const data = await gqlFetch<{
    posts: { nodes: unknown[] };
  }>(
    `query GetPosts($first: Int!, $after: String) {
      posts(first: $first, after: $after) {
        nodes { ${POST_FIELDS} }
      }
    }`,
    { first: perPage, after: afterCursor }
  );

  return {
    posts: data.posts.nodes.map(mapPost),
    total,
    totalPages: Math.ceil(total / perPage),
  };
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const data = await gqlFetch<{ postBy: unknown | null }>(
      `query GetPost($slug: String!) {
        postBy(slug: $slug) { ${POST_FIELDS} }
      }`,
      { slug }
    );
    return data.postBy ? mapPost(data.postBy) : null;
  } catch {
    return null;
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  const slugs: string[] = [];
  let cursor: string | null = null;
  let hasNext = true;

  while (hasNext) {
    const data = await gqlFetch<{
      posts: {
        nodes: { slug: string }[];
        pageInfo: { hasNextPage: boolean; endCursor: string };
      };
    }>(
      `query AllSlugs($after: String) {
        posts(first: 100, after: $after) {
          nodes { slug }
          pageInfo { hasNextPage endCursor }
        }
      }`,
      { after: cursor }
    );

    slugs.push(...data.posts.nodes.map((n) => n.slug));
    hasNext = data.posts.pageInfo.hasNextPage;
    cursor = data.posts.pageInfo.endCursor;
  }

  return slugs;
}

// ─── Slug similarity redirect ─────────────────────────────────────────────────

/** Score how similar a candidate slug is to the query slug. Higher = better. */
function slugScore(query: string, candidate: string): number {
  if (candidate === query) return 1000;
  if (candidate.startsWith(query + "-") || candidate === query + "s") return 90 - candidate.length;
  if (candidate.startsWith(query)) return 80 - candidate.length;
  if (query.startsWith(candidate)) return 70 - candidate.length;
  if (candidate.includes("-" + query + "-") || candidate.includes("-" + query)) return 55 - candidate.length;
  if (candidate.includes(query)) return 50 - candidate.length;
  if (query.includes(candidate)) return 40 - candidate.length;
  return 0;
}

/**
 * Given a slug that returned no exact match, search WordPress for posts
 * with similar slugs/titles and return the best candidate slug, or null.
 */
export async function findSimilarPostSlug(slug: string): Promise<string | null> {
  try {
    // Use the slug as a search term (strips hyphens for better matching)
    const searchTerm = slug.replace(/-/g, " ");
    const data = await gqlFetch<{ posts: { nodes: { slug: string }[] } }>(
      `query FindSimilar($search: String!) {
        posts(first: 20, where: { search: $search }) {
          nodes { slug }
        }
      }`,
      { search: searchTerm }
    );

    const candidates = data.posts.nodes.map((n) => n.slug);
    if (candidates.length === 0) return null;

    // Score each candidate and pick the best; require a minimum confidence
    const scored = candidates
      .map((c) => ({ slug: c, score: slugScore(slug, c) }))
      .filter((c) => c.score >= 40)
      .sort((a, b) => b.score - a.score);

    return scored[0]?.slug ?? null;
  } catch {
    return null;
  }
}

// ─── Helpers (unchanged interface so pages need no edits) ─────────────────────

export function getFeaturedImage(post: Post) {
  return post.featuredImage;
}

export function getCategories(post: Post) {
  return post.categories;
}

export function getAuthor(post: Post) {
  return post.author;
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&[^;]+;/g, " ")
    .trim();
}
