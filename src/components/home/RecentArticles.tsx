import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { NewsCard } from "@/components/news/NewCard";
import { apiConfig } from "@/services/apiConfig";
import { NewsItemSchemaType } from "@/validation/newSchema";

export function RecentArticles() {
  const [newsData, setNewsData] = useState<NewsItemSchemaType[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      try {
        const response = await apiConfig.getPublishedNews();
        const data = response.payload.value;

        // Filter pinned news, sort by published date, and get only the latest 4
        const pinnedNews = data.filter(
          (item: NewsItemSchemaType) => item.pinned === true
        );
        const sortedData = pinnedNews
          .sort(
            (a, b) =>
              new Date(b.publishAt || b.createdAt).getTime() -
              new Date(a.publishAt || a.createdAt).getTime()
          )
          .slice(0, 4);

        setNewsData(sortedData);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, []);

  return (
    <div className=" mx-auto ">
      {loading ? (
        <p className="text-center">Loading news...</p>
      ) : newsData.length === 0 ? (
        <Card className="w-full ">
          <CardContent className="flex flex-col items-center justify-center py-10">
            <p className="text-lg text-center text-muted-foreground">
              No news found
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 px-24">
          {newsData.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      )}
    </div>
  );
}
