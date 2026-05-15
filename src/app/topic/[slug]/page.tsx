import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TopicContent from "@/components/topic/TopicContent";
import { getTopics, getTopicBySlug, getQuestionsByTopic } from "@/lib/content";
import type { Metadata } from "next";

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getTopics().map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return { title: "Not Found" };
  return {
    title: `${topic.name.vi} / ${topic.name.en} | Vì Sao Nhỉ?`,
    description: `${topic.description.vi} ${topic.description.en}`,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const questions = getQuestionsByTopic(slug);

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 pb-8">
        <TopicContent topic={topic} questions={questions} />
      </main>
      <Footer />
    </>
  );
}
