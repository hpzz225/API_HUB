import type React from "react";
import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import { apiConfig } from "@/services/apiConfig";
import { RecentArticles } from "@/components/home/RecentArticles";
import { NewsItemSchemaType } from "@/validation/newSchema";
import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar } from "lucide-react";

const NewsDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [newsItem, setNewsItem] = useState<NewsItemSchemaType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await apiConfig.getNewDetail(id);
        if (!response) throw new Error("Failed to fetch news");
        setNewsItem(response.payload.data);
        setError(null);
      } catch (error) {
        console.error(error);
        setError("Failed to load article");
        setNewsItem(null);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id]);

  // Process content for better rendering
  const processContent = (content: string): string => {
    return content
      .replace(
        /<pre[^>]*><code[^>]*>(.*?)<\/code><\/pre>/gs,
        '<pre class="code-block"><code>$1</code></pre>'
      )
      .replace(
        /<code(?![^>]*class=)[^>]*>(.*?)<\/code>/g,
        '<code class="inline-code">$1</code>'
      );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-24 mb-8"></div>
            <div className="bg-white border-b p-6 rounded-t-lg">
              <div className="h-6 bg-gray-200 rounded w-20 mb-4"></div>
              <div className="h-10 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>
            <div className="bg-white p-6 rounded-b-lg shadow-sm">
              <div className="h-64 bg-gray-200 rounded-lg mb-8"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !newsItem) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📰</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Article Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            {error ||
              "The article you're looking for doesn't exist or has been removed."}
          </p>
          <Button onClick={() => navigate("/news")} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
      </div>
    );
  }

  const publishDate = new Date(newsItem.publishAt);
  const formattedDate = format(publishDate, "MMMM d, yyyy");

  return (
    <div className="min-h-screen bg-white mt-16">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button variant="outline" size="sm" onClick={() => navigate("/news")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Article Header */}
        <div className="md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {newsItem.header}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Published on {formattedDate}</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <img
            src={newsItem.thumbnailUrl || "/placeholder.svg"}
            alt={newsItem.header}
            className="w-full h-auto shadow-sm object-cover max-h-96"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/placeholder.svg?height=400&width=800";
            }}
          />
        </div>

        {/* Article Content */}
        <article
          ref={contentRef}
          className="prose prose-lg max-w-none prose-gray
                prose-headings:text-gray-900 prose-headings:font-bold prose-headings:mt-8 prose-headings:mb-4
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
                prose-strong:text-gray-900 prose-strong:font-semibold
                prose-ul:my-6 prose-ol:my-6 prose-li:text-gray-700 prose-li:my-2
                prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-r prose-blockquote:my-6
                prose-img:rounded-lg prose-img:shadow-sm prose-img:my-8"
          dangerouslySetInnerHTML={{
            __html: processContent(newsItem.content),
          }}
        />

        {/* Related Articles */}
      </div>
      <div className="mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 text-center my-8">
          Recommended Reads
        </h2>
        <RecentArticles />
      </div>
      {/* Custom Styles */}
      <style>{`
        .prose .inline-code {
          background-color: rgb(252 231 243);
          color: rgb(219 39 119);
          padding: 0.125rem 0.25rem;
          border-radius: 0.25rem;
          font-size: 0.875rem;
          font-family: ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace;
          font-weight: 500;
        }
        .prose .code-block {
          background-color: rgb(17 24 39);
          color: rgb(243 244 246);
          padding: 1.5rem;
          border-radius: 0.5rem;
          overflow-x: auto;
          margin: 1.5rem 0;
          font-family: ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace;
          font-size: 0.875rem;
          line-height: 1.5;
          white-space: pre-wrap;
          word-break: break-word;
        }

        .prose .code-block code {
          background: none !important;
          color: inherit !important;
          padding: 0 !important;
          border-radius: 0 !important;
          font-size: inherit !important;
        }

        .prose p {
          margin-bottom: 1rem;
        }

        .prose p:last-child {
          margin-bottom: 0;
        }

        .prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6 {
          margin-top: 2rem;
          margin-bottom: 1rem;
        }

        .prose h1:first-child, .prose h2:first-child, .prose h3:first-child {
          margin-top: 0;
        }
      `}</style>
    </div>
  );
};

export default NewsDetailPage;
