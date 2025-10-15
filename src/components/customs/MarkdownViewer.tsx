import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownViewerProps {
  content?: string;
  url?: string;
}

const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ content, url }) => {
  const [markdown, setMarkdown] = useState<string>(content || "Loading...");

  useEffect(() => {
    if (!url || content) return;
    fetch(url)
      .then((res) => res.text())
      .then((text) => setMarkdown(text))
      .catch(() => setMarkdown("❌ Error loading markdown content."));
  }, [content, url]);

  return (
    <div className="p-4 dark:bg-gray-900 ">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl font-bold ">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl font-semibold ">{children}</h2>
          ),
          p: ({ children }) => (
            <p className="text-gray-700 dark:text-gray-300 ">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-inside ">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-inside ">{children}</ol>
          ),
          code: ({ children }) => (
            <code className="bg-gray-800 text-white px-1 py-0.5 rounded text-sm">
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="bg-gray-900 text-white p-3 rounded-md overflow-x-auto ">
              {children}
            </pre>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownViewer;
