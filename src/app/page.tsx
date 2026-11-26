import HomeFeed from "@/components/HomeFeed";
import {
  fetchHotNews,
  fetchNewsByTopic,
  fetchTrendingNews,
} from "@/api/server";
import { TOPICS_TO_FETCH } from "@/lib/homeTopics";

export const revalidate = 300;

export default async function Home() {
  const [hot, trending, ...topicResults] = await Promise.all([
    fetchHotNews(10),
    fetchTrendingNews(10),
    ...TOPICS_TO_FETCH.map((topic) => fetchNewsByTopic(topic.key, 3)),
  ]);

  const topicsNews: Record<string, typeof hot> = {};
  TOPICS_TO_FETCH.forEach((topic, i) => {
    topicsNews[topic.key] = topicResults[i];
  });

  return (
    <HomeFeed
      initialHot={hot}
      initialTrending={trending}
      initialTopicsNews={topicsNews}
    />
  );
}
