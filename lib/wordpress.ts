const API =
  process.env.WORDPRESS_API_URL ??
  "https://unasalitaallavolta.altervista.org/wp-json/wp/v2";

type Rendered = { rendered: string };

export type WpPost = {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: Rendered;
  excerpt: Rendered;
  categories: number[];
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url?: string; alt_text?: string }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
};

export function plainText(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&#8217;|&#x2019;/g, "’")
    .replace(/&#8211;|&#x2013;/g, "–")
    .replace(/&#8212;|&#x2014;/g, "—")
    .replace(/\s+/g, " ")
    .trim();
}

export function featuredImage(post: WpPost) {
  return post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null;
}

export function featuredImageAlt(post: WpPost) {
  return post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
    plainText(post.title.rendered);
}

export function postCategories(post: WpPost) {
  return post._embedded?.["wp:term"]?.flat() ?? [];
}

async function requestPosts(url: URL): Promise<WpPost[]> {
  const response = await fetch(url.toString(), {
    next: { revalidate: 300 },
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`WordPress ha risposto con HTTP ${response.status}`);
  }

  return (await response.json()) as WpPost[];
}

export async function getWordPressPosts(limit = 12) {
  const url = new URL(`${API}/posts`);
  url.searchParams.set("per_page", String(limit));
  url.searchParams.set("_embed", "1");
  return requestPosts(url);
}

export async function getWordPressPost(slug: string) {
  const url = new URL(`${API}/posts`);
  url.searchParams.set("slug", slug);
  url.searchParams.set("_embed", "1");
  const posts = await requestPosts(url);
  return posts[0] ?? null;
}
