"use client";

import { useEffect, useState } from "react";

interface MarkdownPreviewProps {
  content: string;
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    // Simple markdown to HTML conversion
    // This is a basic implementation - for production, use a proper markdown library
    const convertMarkdownToHtml = (markdown: string) => {
      const html = markdown
        // Convert headers
        .replace(/^### (.*$)/gim, "<h3>$1</h3>")
        .replace(/^## (.*$)/gim, "<h2>$1</h2>")
        .replace(/^# (.*$)/gim, "<h1>$1</h1>")
        // Convert bold
        .replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>")
        // Convert italic
        .replace(/\*(.*?)\*/gim, "<em>$1</em>")
        // Convert line breaks
        .replace(/\n/gim, "<br />")
        // Convert numbered lists
        .replace(/^\d+\. (.*$)/gim, "<li>$1</li>")
        // Convert bullet lists
        .replace(/^\* (.*$)/gim, "<li>$1</li>");

      return html;
    };

    setHtml(convertMarkdownToHtml(content));
  }, [content]);

  return (
    <div
      className="prose max-w-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
