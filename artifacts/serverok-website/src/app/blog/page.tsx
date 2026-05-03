import Link from "next/link";
import Image from "next/image";
import { getPosts, getFeaturedImage, getCategories, formatDate, stripHtml } from "@/lib/wordpress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, ArrowRight, BookOpen } from "lucide-react";

export const metadata = {
  title: "Blog — ServerOK",
  description: "Linux server management tips, tutorials, and infrastructure guides from the ServerOK team.",
};

export const revalidate = 3600;

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page ?? "1", 10));

  let posts = [];
  let total = 0;
  let totalPages = 1;

  try {
    const data = await getPosts(currentPage, 12);
    posts = data.posts;
    total = data.total;
    totalPages = data.totalPages;
  } catch {
    // handled below via empty posts array
  }

  const [featured, ...rest] = posts;

  return (
    <div className="flex flex-col">
      <section className="bg-slate-50 py-16 md:py-24 border-b border-slate-200">
        <div className="container max-w-4xl text-center">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
            <BookOpen className="h-3.5 w-3.5 mr-2" /> Knowledge Base & Blog
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5 tracking-tight">
            Linux & Server Guides
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Practical tutorials and deep-dives on server management, security, WordPress, and cloud infrastructure — written by working engineers.
          </p>
          {total > 0 && (
            <p className="text-sm text-slate-400 mt-3">{total} articles</p>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          {posts.length === 0 ? (
            <div className="text-center py-24 text-slate-500">
              <p className="text-lg">Could not load posts right now. Please try again later.</p>
            </div>
          ) : (
            <>
              {featured && currentPage === 1 && (
                <div className="mb-14">
                  <Link href={`/${featured.slug}`} className="group grid md:grid-cols-2 gap-8 rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white">
                    <div className="relative aspect-video md:aspect-auto min-h-[240px] bg-slate-100 overflow-hidden">
                      {getFeaturedImage(featured) ? (
                        <Image
                          src={getFeaturedImage(featured)!.sourceUrl}
                          alt={getFeaturedImage(featured)!.altText || featured.title}
                          fill
                          priority
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <BookOpen className="h-16 w-16 text-primary/30" />
                        </div>
                      )}
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {getCategories(featured).slice(0, 2).map((cat) => (
                          <Badge key={cat.id} variant="secondary" className="text-xs">{cat.name}</Badge>
                        ))}
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {formatDate(featured.date)}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors leading-snug">
                        {featured.title}
                      </h2>
                      <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3">
                        {stripHtml(featured.excerpt)}
                      </p>
                      <span className="inline-flex items-center text-sm font-semibold text-primary group-hover:gap-3 gap-2 transition-all">
                        Read article <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </div>
              )}

              {rest.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map((post) => {
                    const img = getFeaturedImage(post);
                    const cats = getCategories(post);
                    return (
                      <Link
                        key={post.databaseId}
                        href={`/${post.slug}`}
                        className="group flex flex-col rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white"
                      >
                        <div className="relative aspect-video bg-slate-100 overflow-hidden">
                          {img ? (
                            <Image
                              src={img.sourceUrl}
                              alt={img.altText || post.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                              <BookOpen className="h-10 w-10 text-primary/20" />
                            </div>
                          )}
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            {cats.slice(0, 1).map((cat) => (
                              <Badge key={cat.id} variant="secondary" className="text-xs">{cat.name}</Badge>
                            ))}
                            <span className="text-xs text-slate-400 flex items-center gap-1">
                              <CalendarDays className="h-3 w-3" />
                              {formatDate(post.date)}
                            </span>
                          </div>
                          <h3 className="font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-sm text-slate-500 line-clamp-2 flex-1">
                            {stripHtml(post.excerpt)}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                            Read more <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-14">
                  {currentPage > 1 && (
                    <Button variant="outline" asChild>
                      <Link href={`/blog?page=${currentPage - 1}`}>← Previous</Link>
                    </Button>
                  )}
                  <span className="text-sm text-slate-500">
                    Page {currentPage} of {totalPages}
                  </span>
                  {currentPage < totalPages && (
                    <Button variant="outline" asChild>
                      <Link href={`/blog?page=${currentPage + 1}`}>Next →</Link>
                    </Button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <section className="py-16 bg-primary">
        <div className="container text-center text-white max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Need hands-on server help?</h2>
          <p className="text-primary-foreground/80 mb-8">
            Our engineers are available 24/7 for everything from server setup to emergency recovery.
          </p>
          <Button size="lg" variant="secondary" className="text-primary font-bold" asChild>
            <Link href="/contact">Talk to an Engineer</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
