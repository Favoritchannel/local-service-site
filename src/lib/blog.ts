import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPostFrontmatter {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateModified?: string;
  category: "house-cleaning" | "upholstery" | "local-guides";
  tags: string[];
  city?: string;
  tldr: string;
  faqs?: BlogFaq[];
  outbound?: { url: string; text: string };
  related?: string[];
  author?: string;
  image?: string;
  readTime?: number;
}

export interface BlogPost extends BlogPostFrontmatter {
  body: string;
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function readBlogFile(filename: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, filename);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const slug = (data.slug as string) ?? filename.replace(/\.mdx?$/, "");
  return {
    ...(data as BlogPostFrontmatter),
    slug,
    body: content,
  };
}

export function getAllBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => {
    // Skip underscore-prefixed files (_template.mdx, _schedule.md) and non-MDX
    if (f.startsWith("_")) return false;
    return f.endsWith(".mdx") || f.endsWith(".md");
  });
  const posts = files
    .map((f) => readBlogFile(f))
    .filter((p): p is BlogPost => p !== null && !!p.date && !!p.title)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return posts;
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const posts = getAllBlogPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  if (post.related?.length) {
    const all = getAllBlogPosts();
    return post.related.map((s) => all.find((p) => p.slug === s)).filter((p): p is BlogPost => !!p);
  }
  return getAllBlogPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, limit);
}

export function getPostsByCategory(category: BlogPost["category"]): BlogPost[] {
  return getAllBlogPosts().filter((p) => p.category === category);
}
