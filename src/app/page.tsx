import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TopicGrid from "@/components/topic/TopicGrid";
import DailyQuestionCard from "@/components/question/DailyQuestionCard";
import HomeWelcome from "@/components/home/HomeWelcome";
import HomeTopicHeading from "@/components/home/HomeTopicHeading";
import SearchBox from "@/components/SearchBox";
import { getTopics, getDailyQuestion, getTopicBySlug } from "@/lib/content";

export default function HomePage() {
  const topics = getTopics();
  const dailyQuestion = getDailyQuestion();
  const dailyTopic = getTopicBySlug(dailyQuestion.topicSlug);

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 pb-8">
        {/* Welcome Section */}
        <HomeWelcome />

        {/* Search */}
        <SearchBox />

        {/* Daily Question */}
        <section className="mb-10">
          <DailyQuestionCard question={dailyQuestion} topic={dailyTopic} />
        </section>

        {/* Topics */}
        <section>
          <HomeTopicHeading />
          <TopicGrid topics={topics} />
        </section>
      </main>
      <Footer />
    </>
  );
}

