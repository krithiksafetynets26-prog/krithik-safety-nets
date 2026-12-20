import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Home, Calendar, Clock, User, ArrowLeft, ArrowRight, HelpCircle, BookOpen } from "lucide-react";
import { blogData } from "@/utils/blogData";
import { getRelatedServices, getRelatedAreas, getRelatedBlogs } from "@/utils/relatedContent";
import { generateBreadcrumbSchema, generateArticleSchema, generateFAQPageSchema } from "@/utils/schema";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";
import ShareButtons from "@/components/ui/ShareButtons";
import ContactForm from "@/components/forms/ContactForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogData[resolvedParams.slug];

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const conciseTitle = post.title.length > 58 ? `${post.title.slice(0, 55).trimEnd()}...` : post.title;
  const description = post.summary.length > 158 ? `${post.summary.slice(0, 155).trimEnd()}...` : post.summary;

  return {
    title: { absolute: conciseTitle },
    description,
    alternates: {
      canonical: `/blog/${resolvedParams.slug}`,
    },
    openGraph: {
      title: conciseTitle,
      description,
      url: buildAbsoluteUrl(`/blog/${resolvedParams.slug}`),
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - ${post.title}`,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: conciseTitle,
      description,
      images: [post.image],
    },
  };
}

export async function generateStaticParams() {
  return Object.keys(blogData).map((slug) => ({
    slug,
  }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = blogData[resolvedParams.slug];

  if (!post) {
    notFound();
  }

  const relatedServices = getRelatedServices(post.category);
  const relatedAreas = getRelatedAreas();
  const relatedBlogs = getRelatedBlogs(post.category, post.slug);

  const allPosts = Object.values(blogData);
  const currentIdx = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;
  const nextPost = currentIdx < allPosts.length - 1 ? allPosts[currentIdx + 1] : null;

  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Guides", item: "/blog" },
    { name: post.categoryLabel, item: `/blog/${post.slug}` },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbLinks);
  const articleSchema = generateArticleSchema(
    post.title,
    post.summary,
    post.image,
    new Date(post.publishedAt).toISOString()
  );
  const faqSchema = generateFAQPageSchema(post.faqs);

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#161B22]">
            Guides
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold truncate max-w-xs">{post.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <article className="lg:col-span-8 bg-[#FFFFFF] rounded-3xl p-6 sm:p-10 border border-[#E5E7EB] space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#4B5563]">
                <span className="bg-[#F1F8E9] text-[#161B22] px-3 py-1 rounded-full border border-[#8BC34A]/60">
                  {post.categoryLabel}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.publishedAt}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readingTime}</span>
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  <span>{post.author}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#161B22] leading-tight">
                {post.title}
              </h1>

              <p className="text-sm sm:text-base text-[#1F2933] leading-relaxed">
                {post.introduction}
              </p>
            </div>

            <div className="w-full rounded-2xl overflow-hidden bg-[#FAFAFA] border border-[#E5E7EB]">
              <Image
                src={post.image}
                alt={post.title}
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>

            <div className="space-y-6">
              {post.contentBlocks.map((block, idx) => (
                <section key={idx} className="space-y-2">
                  <h2 className="text-xl font-extrabold text-[#161B22]">{block.heading}</h2>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">{block.text}</p>
                </section>
              ))}
            </div>

            {post.faqs.length > 0 && (
              <section className="pt-6 border-t border-[#E5E7EB] space-y-4">
                <h2 className="text-xl font-extrabold text-[#161B22] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#161B22]" />
                  <span>Frequently Asked Questions</span>
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq, i) => (
                    <div key={i} className="bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB]">
                      <h3 className="text-sm font-bold text-[#161B22] mb-1.5">{faq.question}</h3>
                      <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <ShareButtons title={post.title} slug={post.slug} />

            <div className="pt-2 flex flex-col sm:flex-row justify-between gap-4 text-xs font-bold">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="flex items-center gap-2 text-[#161B22] hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{prevPost.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="flex items-center gap-2 text-[#161B22] hover:underline sm:text-right"
                >
                  <span>{nextPost.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#E5E7EB] space-y-4">
              <h3 className="text-base font-extrabold text-[#161B22] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#161B22]" />
                <span>Related Services</span>
              </h3>
              <div className="space-y-2.5">
                {relatedServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] text-xs font-bold text-[#161B22]"
                  >
                    <span>{s.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#E5E7EB] space-y-4">
              <h3 className="text-base font-extrabold text-[#161B22]">Service Area</h3>
              <div className="flex flex-wrap gap-2">
                {relatedAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    className="text-xs font-bold px-3.5 py-2 rounded-lg bg-[#F1F8E9] hover:bg-[#8BC34A] border border-[#8BC34A]/50 text-[#161B22]"
                  >
                    {area.name}, {siteConfig.state}
                  </Link>
                ))}
              </div>
            </div>

            {relatedBlogs.length > 0 && (
              <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#E5E7EB] space-y-4">
                <h3 className="text-base font-extrabold text-[#161B22]">More Guides</h3>
                <div className="space-y-2.5">
                  {relatedBlogs.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/blog/${b.slug}`}
                      className="block p-3 rounded-xl bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] text-xs font-bold text-[#161B22]"
                    >
                      {b.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
