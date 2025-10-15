"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

interface ApiResponse {
  success: boolean;
  data: Array<{
    configs: {
      faq: string;
      termsOfService: string;
    };
  }>;
  message: string;
  statusCode: number;
}

interface ParsedFAQ {
  question: string;
  answer: string;
}

interface ParsedTerms {
  number: string;
  content: string;
}

const ApiFAQ: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [faqData, setFaqData] = useState<ParsedFAQ[]>([]);
  const [termsData, setTermsData] = useState<ParsedTerms[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Parse FAQ from markdown format
  const parseFAQ = (faqText: string): ParsedFAQ[] => {
    const faqItems: ParsedFAQ[] = [];
    const lines = faqText.split("\n");

    let currentQuestion = "";
    let currentAnswer = "";
    let isAnswer = false;

    for (const line of lines) {
      const trimmedLine = line.trim();

      if (trimmedLine.startsWith("**Q:") && trimmedLine.endsWith("**")) {
        // Save previous Q&A if exists
        if (currentQuestion && currentAnswer) {
          faqItems.push({
            question: currentQuestion,
            answer: currentAnswer.trim(),
          });
        }

        // Start new question
        currentQuestion = trimmedLine
          .replace(/^\*\*Q:\s*/, "")
          .replace(/\*\*$/, "");
        currentAnswer = "";
        isAnswer = false;
      } else if (trimmedLine.startsWith("A:")) {
        // Start answer
        currentAnswer = trimmedLine.replace(/^A:\s*/, "");
        isAnswer = true;
      } else if (isAnswer && trimmedLine) {
        // Continue answer
        currentAnswer += " " + trimmedLine;
      }
    }

    // Add the last Q&A
    if (currentQuestion && currentAnswer) {
      faqItems.push({
        question: currentQuestion,
        answer: currentAnswer.trim(),
      });
    }

    return faqItems;
  };

  // Parse Terms of Service
  const parseTerms = (termsText: string): ParsedTerms[] => {
    const termsItems: ParsedTerms[] = [];
    const lines = termsText.split("\n");

    for (const line of lines) {
      const trimmedLine = line.trim();
      const match = trimmedLine.match(/^(\d+)\.\s*(.+)$/);

      if (match) {
        termsItems.push({
          number: match[1],
          content: match[2],
        });
      } else if (
        trimmedLine &&
        !trimmedLine.startsWith("By using") &&
        !trimmedLine.startsWith("For full Terms")
      ) {
        // Handle continuation lines or other content
        if (termsItems.length > 0) {
          termsItems[termsItems.length - 1].content += " " + trimmedLine;
        }
      }
    }

    return termsItems;
  };

  // Filter FAQ based on search term
  const filteredFAQ = faqData.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate pagination
  const totalPages = Math.ceil(filteredFAQ.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFAQItems = filteredFAQ.slice(startIndex, endIndex);

  // Reset to first page when search changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  // Pagination handlers
  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://apihub-official.duckdns.org/api/system-config"
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: ApiResponse = await response.json();

        if (data.success && data.data.length > 0) {
          const configs = data.data[0].configs;

          // Parse FAQ
          const parsedFAQ = parseFAQ(configs.faq);
          setFaqData(parsedFAQ);

          // Parse Terms of Service
          const parsedTerms = parseTerms(configs.termsOfService);
          setTermsData(parsedTerms);
        } else {
          throw new Error("No data found in response");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading FAQ and Terms...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Failed to load data: {error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="bg-gradient-to-b from-gray-900 to-black text-white py-20 mt-20">
        <div className="mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">FAQ & Terms</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Frequently Asked Questions and Terms of Service for APIHub platform.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 mb-20">
        <Tabs defaultValue="faq" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="faq">FAQ</TabsTrigger>
            <TabsTrigger value="terms">Terms of Service</TabsTrigger>
          </TabsList>

          <TabsContent value="faq">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <h2 className="text-2xl font-bold">
                  Frequently Asked Questions
                </h2>
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search FAQ..."
                    value={searchTerm}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {filteredFAQ.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    No FAQ items found matching your search.
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-sm text-gray-600 mb-4">
                    Showing {startIndex + 1}-
                    {Math.min(endIndex, filteredFAQ.length)} of{" "}
                    {filteredFAQ.length} results
                    {searchTerm && ` for "${searchTerm}"`}
                  </div>

                  <Accordion type="single" collapsible className="w-full">
                    {currentFAQItems.map((item, index) => (
                      <AccordionItem
                        key={startIndex + index}
                        value={`faq-${startIndex + index}`}
                      >
                        <AccordionTrigger className="text-left font-medium">
                          {item.question}
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-gray-700 leading-relaxed">
                            {item.answer}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>

                  {totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={goToPrevious}
                          disabled={currentPage === 1}
                        >
                          <ChevronLeft className="h-4 w-4" />
                          Previous
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={goToNext}
                          disabled={currentPage === totalPages}
                        >
                          Next
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Page</span>
                        <div className="flex gap-1">
                          {Array.from(
                            { length: Math.min(5, totalPages) },
                            (_, i) => {
                              let pageNum;
                              if (totalPages <= 5) {
                                pageNum = i + 1;
                              } else if (currentPage <= 3) {
                                pageNum = i + 1;
                              } else if (currentPage >= totalPages - 2) {
                                pageNum = totalPages - 4 + i;
                              } else {
                                pageNum = currentPage - 2 + i;
                              }

                              return (
                                <Button
                                  key={pageNum}
                                  variant={
                                    currentPage === pageNum
                                      ? "default"
                                      : "outline"
                                  }
                                  size="sm"
                                  onClick={() => goToPage(pageNum)}
                                  className="w-8 h-8 p-0"
                                >
                                  {pageNum}
                                </Button>
                              );
                            }
                          )}
                        </div>
                        <span className="text-sm text-gray-600">
                          of {totalPages}
                        </span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </TabsContent>

          <TabsContent value="terms">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Terms of Service</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-6">
                  By using the APIHub platform, you agree to the following terms
                  and conditions:
                </p>
                <div className="space-y-4">
                  {termsData.map((term, index) => (
                    <div
                      key={index}
                      className="border-l-4 border-black pl-4 py-2"
                    >
                      <div className="flex items-start space-x-3">
                        <span className="flex-shrink-0 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {term.number}
                        </span>
                        <p className="text-gray-700 leading-relaxed">
                          {term.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    For the complete Terms of Service, please contact{" "}
                    <a
                      href="mailto:apihubservice@gmail.com"
                      className="text-blue-600 hover:underline"
                    >
                      apihubservice@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default ApiFAQ;
