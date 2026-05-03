import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import {
  getPostBySlug,
  getAllPostSlugs,
  getFeaturedImage,
  getCategories,
  getAuthor,
  formatDate,
  stripHtml,
  findSimilarPostSlug,
} from "@/lib/wordpress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, User, ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found — ServerOK" };
  const img = getFeaturedImage(post);
  return {
    title: `${post.title} — ServerOK Blog`,
    description: stripHtml(post.excerpt).slice(0, 160),
    openGraph: {
      title: post.title,
      images: img ? [img.sourceUrl] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    const similarSlug = await findSimilarPostSlug(slug);
    if (similarSlug) redirect(`/${similarSlug}`);
    notFound();
  }

  const img = getFeaturedImage(post);
  const cats = getCategories(post);
  const author = getAuthor(post);

  return (
    <div className="flex flex-col">
      {/* Hero — with or without featured image */}
      <div className={`relative ${img ? "h-80 md:h-[28rem]" : "py-20"} bg-slate-900 overflow-hidden`}>
        {img && (
          <Image
            src={img.sourceUrl}
            alt={img.altText || post.title}
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container max-w-4xl mx-auto pb-10 px-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {cats.map((cat) => (
                <Badge key={cat.id} className="bg-white/20 text-white border-white/30 hover:bg-white/30">{cat.name}</Badge>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
              {author && (
                <span className="flex items-center gap-2">
                  {author.avatarUrl && (
                    <Image
                      src={author.avatarUrl}
                      alt={author.name}
                      width={28}
                      height={28}
                      className="rounded-full"
                      unoptimized
                    />
                  )}
                  <User className="h-4 w-4" />
                  {author.name}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                {formatDate(post.date)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="container max-w-4xl mx-auto">
          <div
            className="prose prose-slate prose-lg max-w-none py-10
              prose-headings:font-bold prose-headings:text-slate-900 prose-headings:mt-10
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
              [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-[#d8dee9] [&_pre_code]:rounded-none [&_pre_code]:text-sm [&_pre_code]:font-light
              prose-img:rounded-xl prose-img:shadow-md"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="py-10 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Button variant="outline" asChild>
              <Link href="/blog">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
              </Link>
            </Button>
            <Button asChild>
              <Link href="/contact">
                Need server help? <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Managed by experts</h2>
          <p className="text-slate-600 mb-6">
            ServerOK provides 24/7 Linux server management, security hardening, and emergency recovery. Let our engineers handle the complexity.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild>
              <Link href="/pricing">View Plans</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
