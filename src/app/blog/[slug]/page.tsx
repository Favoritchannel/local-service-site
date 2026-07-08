import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { CTA } from "@/components/sections/CTA";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug, getRelatedPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import {
  organizationSchema,
  blogPostingSchema,
  faqPageSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { business } from "@/content/business";

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    keywords: post.tags,
  });
}

const CATEGORY_LABEL = {
  "house-cleaning": "House Cleaning",
  upholstery: "Upholstery",
  "local-guides": "Local Guides",
} as const;

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const url = `${business.url}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          blogPostingSchema({
            url,
            title: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.dateModified,
            image: post.image,
            keywords: post.tags,
            author: post.author,
          }),
          ...(post.faqs?.length ? [faqPageSchema(post.faqs)] : []),
          breadcrumbSchema([
            { name: "Home", url: business.url },
            { name: "Blog", url: `${business.url}/blog` },
            { name: post.title, url },
          ]),
        ]}
      />
      <Masthead />
      <main className="flex-1">
        <article>
          <header className="relative -mt-[80px] pt-32 md:pt-36 pb-12 md:pb-16 bg-surface-container-low">
            <div className="shell max-w-3xl mx-auto">
              <nav
                className="mb-8 text-[10px] text-muted flex items-center gap-2 uppercase tracking-[0.18em] font-semibold"
                aria-label="Breadcrumb"
              >
                <Link href="/blog" className="hover:text-brand">
                  Blog
                </Link>
                <span aria-hidden>·</span>
                <span className="text-brand-deep">{CATEGORY_LABEL[post.category]}</span>
              </nav>
              <div className="flex items-center gap-4 mb-5 text-[12px] uppercase tracking-[0.14em] text-brand-deep font-semibold">
                <span>{CATEGORY_LABEL[post.category]}</span>
                <span className="text-muted-light">·</span>
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Calendar size={11} strokeWidth={1.8} aria-hidden />
                  <time className="tnum" dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </time>
                </span>
                {post.readTime && (
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <Clock size={11} strokeWidth={1.8} aria-hidden />
                    {post.readTime} min read
                  </span>
                )}
              </div>
              <h1 className="text-display text-[36px] md:text-[52px] lg:text-[60px] leading-[1.06]">
                {post.title}
              </h1>
              <p className="mt-7 text-[18px] md:text-[20px] text-ink-soft leading-[1.6]">
                {post.description}
              </p>
            </div>
          </header>

          {post.image && (
            <div className="bg-surface-container-lowest">
              <div className="shell max-w-4xl mx-auto py-10 md:py-14">
                <div
                  className="relative aspect-[16/9] rounded-xl overflow-hidden"
                  style={{ boxShadow: "var(--shadow-elevated)" }}
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    priority
                    sizes="(min-width:1024px) 60vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          <section className="bg-surface-container-lowest pb-16 md:pb-24">
            <div className="shell max-w-3xl mx-auto">
              {post.tldr && (
                <aside
                  className="relative bg-surface-container-low p-7 md:p-8 rounded-xl mb-10 overflow-hidden"
                  style={{ boxShadow: "var(--shadow-soft)" }}
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 bottom-0 w-1"
                    style={{
                      background:
                        "linear-gradient(to bottom, var(--brand-fixed), var(--brand))",
                    }}
                  />
                  <p className="text-eyebrow mb-3">TL;DR</p>
                  <p className="text-[16px] text-ink leading-[1.65]">{post.tldr}</p>
                </aside>
              )}

              <div className="prose prose-content prose-lg max-w-none">
                <MDXRemote source={post.body} />
              </div>

              {post.faqs?.length ? (
                <section className="mt-14 pt-12 border-t border-border">
                  <h2 className="text-display text-[24px] md:text-[32px] mb-7">Frequently asked questions</h2>
                  <dl className="space-y-7">
                    {post.faqs.map((f, i) => (
                      <div key={i}>
                        <dt className="text-[17px] font-semibold tracking-tight">{f.q}</dt>
                        <dd className="mt-2 text-[15px] text-ink-soft leading-relaxed">{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              {post.outbound && (
                <p className="mt-12 text-[13.5px] text-muted">
                  Reference:{" "}
                  <a
                    href={post.outbound.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-brand-deep hover:text-brand"
                  >
                    {post.outbound.text}
                  </a>
                </p>
              )}
            </div>
          </section>

          {related.length > 0 && (
            <section data-section className="bg-accent-beige-soft border-t border-border">
              <div className="shell">
                <p className="text-eyebrow mb-5">Keep reading</p>
                <h2 className="text-display text-[28px] md:text-[36px] mb-10">Related posts.</h2>
                <ul className="grid md:grid-cols-3 gap-7">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/blog/${r.slug}`}
                        className="group block bg-bg border border-border rounded-lg overflow-hidden hover:border-brand h-full flex flex-col"
                      >
                        {r.image && (
                          <div className="relative aspect-[16/10] overflow-hidden bg-accent-beige-soft">
                            <Image
                              src={r.image}
                              alt={r.title}
                              fill
                              sizes="(min-width:1024px) 33vw, 100vw"
                              className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                            />
                          </div>
                        )}
                        <div className="p-6 flex flex-col flex-1">
                          <h3 className="text-[17px] font-semibold tracking-tight leading-snug">{r.title}</h3>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand">
                            Read
                            <ArrowRight size={13} strokeWidth={1.8} aria-hidden />
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </article>

        <ReviewsCarousel />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
