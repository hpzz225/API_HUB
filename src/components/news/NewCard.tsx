import { Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import type { NewsItemSchemaType } from "@/validation/newSchema";

interface NewsCardProps {
  news: NewsItemSchemaType;
}

export function NewsCard({ news }: NewsCardProps) {
  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Extract plain text from HTML content
  const extractTextContent = (htmlContent: string): string => {
    const textContent = htmlContent
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();

    return textContent;
  };

  const plainTextContent = extractTextContent(news.content || "");
  const previewText =
    plainTextContent.length > 150
      ? plainTextContent.substring(0, 150) + "..."
      : plainTextContent;

  return (
    <Card className="group w-full max-w-sm mx-auto bg-white border-0 shadow-none hover:bg-gray-50 transition-colors duration-150">
      <Link to={`/news/${news.id}`} className="block">
        {/* Image */}
        <div className="w-full h-[200px] mb-4 overflow-hidden">
          <img
            src={
              news.thumbnailUrl ||
              "/placeholder.svg?height=200&width=400&query=news article"
            }
            alt={news.header}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src =
                "/placeholder.svg?height=200&width=400&query=news article";
            }}
          />
        </div>

        {/* Content */}
        <div className="space-y-3">
          {/* Date */}
          <div className="flex items-center text-gray-500 text-xs uppercase tracking-wide">
            <Calendar className="mr-1.5 h-3 w-3" />
            <span>{formatDate(news.publishAt)}</span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-xl leading-tight text-black group-hover:text-gray-700 transition-colors duration-150 min-h-[3rem] line-clamp-2">
            {news.header}
          </h3>

          {/* Preview text */}
          <div className="min-h-[4.5rem]">
            {previewText && (
              <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
                {previewText}
              </p>
            )}
          </div>

          {/* Bottom border line */}
          <div className="pt-4">
            <div className="w-full h-px bg-gray-200"></div>
          </div>
        </div>
      </Link>
    </Card>
  );
}
