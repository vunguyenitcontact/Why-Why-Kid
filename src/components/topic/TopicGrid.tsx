import type { Topic } from "@/types/topic";
import TopicCard from "./TopicCard";

interface TopicGridProps {
  topics: Topic[];
}

export default function TopicGrid({ topics }: TopicGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {topics.map((topic) => (
        <TopicCard key={topic.slug} topic={topic} />
      ))}
    </div>
  );
}
