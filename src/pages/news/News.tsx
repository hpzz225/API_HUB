import { useState, useEffect } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NewsCard } from "@/components/news/NewCard";
import { Pagination } from "@/components/news/NewPagination";
import { apiConfig } from "@/services/apiConfig";
import { NewsItemSchemaType } from "@/validation/newSchema";

export function NewsPage() {
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [newsData, setNewsData] = useState<NewsItemSchemaType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20; // 3 columns × 4 rows
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      try {
        const response = await apiConfig.getPublishedNews();
        const data = response.payload.value;
        console.log(data);
        // Sort by published date (using publishedAt field, adjust if your field name is different)
        const sortedData = [...data].sort(
          (a, b) =>
            new Date(b.publishAt || b.createdAt).getTime() -
            new Date(a.publishAt || a.createdAt).getTime()
        );

        setNewsData(sortedData);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, []);

  const filteredNews = (() => {
    if (!searchQuery.trim()) {
      return newsData;
    }

    // Split search query into words and filter out empty strings
    const searchTerms = searchQuery
      .toLowerCase()
      .split(/\s+/)
      .filter((term) => term.length > 0);

    // If no valid search terms, return all news
    if (searchTerms.length === 0) {
      return newsData;
    }

    // Calculate relevance score for each news item
    return newsData
      .map((item) => {
        const headerLower = item.header.toLowerCase();
        const contentLower = item.content.toLowerCase();

        // Start with a score of 0
        let score = 0;

        // Check for exact match in header (highest priority)
        if (headerLower.includes(searchQuery.toLowerCase())) {
          score += 100;
        }

        // Check for individual term matches in header
        for (const term of searchTerms) {
          if (headerLower.includes(term)) {
            score += 10; // Header matches are worth more
          }
        }

        // Check for individual term matches in content
        for (const term of searchTerms) {
          if (contentLower.includes(term)) {
            score += 5; // Content matches are worth less than header
          }
        }

        // Check if all terms are found in either header or content
        const allTermsFound = searchTerms.every(
          (term) => headerLower.includes(term) || contentLower.includes(term)
        );

        if (allTermsFound) {
          score += 50; // Bonus for finding all terms
        }

        return { item, score };
      })
      .filter(({ score }) => score > 0) // Only keep items with a positive score
      .sort((a, b) => b.score - a.score) // Sort by score (highest first)
      .map(({ item }) => item); // Extract just the news items
  })();

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredNews.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

  const handleSearch = () => {
    setSearchQuery(inputValue);
    setCurrentPage(1); // Reset to first page when searching
  };

  return (
    <>
      <div className="bg-gradient-to-b from-gray-900 to-black text-white py-20 mt-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our News</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Stay updated with the latest news from the API Hub
          </p>
        </div>
      </div>
      {/* Sticky search bar */}
      <div className="sticky top-16 z-10 py-4 bg-white mt-6 mb-4">
        <div className="flex justify-center px-24">
          <div className="w-full md:w-1/2 flex">
            <Input
              placeholder="Search news..."
              className="pl-10 rounded-r-none"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />
            <Button
              className="rounded-l-none"
              variant="outline"
              onClick={handleSearch}
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {loading ? (
        <p className="text-center">Loading news...</p>
      ) : filteredNews.length === 0 ? (
        <Card className="w-full">
          <CardContent className="flex flex-col items-center justify-center py-10">
            <p className="text-lg text-center text-muted-foreground">
              No news found matching your criteria
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setInputValue("");
                setSearchQuery("");
              }}
            >
              Clear search
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 px-24">
            {currentItems.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </>
  );
}
