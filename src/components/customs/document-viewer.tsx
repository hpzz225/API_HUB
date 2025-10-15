'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, Copy, FileText, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { toast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

interface DocumentViewerProps {
    content: string;
    title?: string;
    icon?: React.ReactNode;
    gradientFrom?: string;
    gradientTo?: string;
    className?: string;
    isLoading?: boolean;
    error?: string | null;
    maxHeight?: string;
}

export function DocumentViewer({
    content,
    title = 'Documentation',
    icon = <FileText className="h-4 w-4" />,
    gradientFrom = 'from-blue-600',
    gradientTo = 'to-cyan-600',
    className = '',
    isLoading = false,
    error = null,
    maxHeight = '600px',
}: DocumentViewerProps) {
    const [isCopying, setIsCopying] = useState(false);

    const copyToClipboard = async () => {
        try {
            setIsCopying(true);
            await navigator.clipboard.writeText(content);
            toast({
                title: 'Copied to clipboard',
                description: 'Documentation copied to clipboard',
            });
        } catch (err) {
            toast({
                title: 'Failed to copy',
                description: 'Could not copy content to clipboard',
                variant: 'destructive',
            });
            console.error('Copy failed:', err);
        } finally {
            setIsCopying(false);
        }
    };

    // Define proper types for ReactMarkdown components
    interface CodeProps {
        node?: unknown;
        inline?: boolean;
        className?: string;
        children?: React.ReactNode;
    }

    // Handle loading state
    if (isLoading) {
        return (
            <div
                className={`border border-gray-700 rounded-lg shadow-md overflow-hidden ${className}`}
            >
                <div
                    className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} px-4 py-2 text-white flex items-center justify-between`}
                >
                    <div className="flex items-center gap-2">
                        {icon}
                        <span className="font-medium">{title}</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-white/20"
                        disabled
                    >
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                    </Button>
                </div>
                <div className="bg-black p-6 prose dark:prose-invert max-w-none">
                    <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                        <span className="ml-2 text-gray-400">
                            Loading documentation...
                        </span>
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-3/4 bg-gray-800" />
                        <Skeleton className="h-24 w-full bg-gray-800" />
                        <Skeleton className="h-4 w-1/2 bg-gray-800" />
                        <Skeleton className="h-16 w-full bg-gray-800" />
                    </div>
                </div>
            </div>
        );
    }

    // Handle error state
    if (error) {
        return (
            <div
                className={`border border-gray-700 rounded-lg shadow-md overflow-hidden ${className}`}
            >
                <div
                    className={`bg-gradient-to-r from-red-600 to-red-800 px-4 py-2 text-white flex items-center justify-between`}
                >
                    <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        <span className="font-medium">
                            Error Loading Documentation
                        </span>
                    </div>
                </div>
                <div className="bg-black p-6">
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Documentation Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                </div>
            </div>
        );
    }

    // Handle empty content
    if (!content || content.trim() === '') {
        return (
            <div
                className={`border border-gray-700 rounded-lg shadow-md overflow-hidden ${className}`}
            >
                <div
                    className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} px-4 py-2 text-white flex items-center justify-between`}
                >
                    <div className="flex items-center gap-2">
                        {icon}
                        <span className="font-medium">{title}</span>
                    </div>
                </div>
                <div className="bg-black p-6 prose dark:prose-invert max-w-none">
                    <div className="text-center py-8 text-gray-400 italic">
                        No documentation content available.
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`border border-gray-700 rounded-lg shadow-md overflow-hidden ${className}`}
        >
            <div
                className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} px-4 py-2 text-white flex items-center justify-between`}
            >
                <div className="flex items-center gap-2">
                    {icon}
                    <span className="font-medium">{title}</span>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                    onClick={copyToClipboard}
                    disabled={isCopying}
                >
                    {isCopying ? (
                        <>
                            <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                            Copying...
                        </>
                    ) : (
                        <>
                            <Copy className="h-3 w-3 mr-1" />
                            Copy
                        </>
                    )}
                </Button>
            </div>
            <div
                className="bg-black p-6 prose dark:prose-invert max-w-none overflow-auto"
                style={{ maxHeight }}
            >
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        code: ({
                            inline,
                            className,
                            children,
                            ...props
                        }: CodeProps) => {
                            const match = /language-(\w+)/.exec(
                                className || ''
                            );
                            return !inline && match ? (
                                <div className="relative">
                                    <div className="absolute top-0 right-0 bg-gray-800 text-xs text-gray-300 px-2 py-1 rounded-bl font-mono">
                                        {match[1]}
                                    </div>
                                    <SyntaxHighlighter
                                        style={vscDarkPlus}
                                        language={match[1]}
                                        PreTag="div"
                                        className="rounded-md shadow-md"
                                        customStyle={{
                                            borderRadius: '0.375rem',
                                            margin: '1.5rem 0',
                                            border: '1px solid rgba(99, 102, 241, 0.3)',
                                            background: '#121212',
                                        }}
                                        {...props}
                                    >
                                        {String(children).replace(/\n$/, '')}
                                    </SyntaxHighlighter>
                                </div>
                            ) : (
                                <code
                                    className="bg-blue-900/50 text-blue-300 px-1.5 py-0.5 rounded text-sm font-mono"
                                    {...props}
                                >
                                    {children}
                                </code>
                            );
                        },
                        // Enhanced markdown elements with more color
                        h1: ({ children }) => (
                            <h1 className="text-xl font-bold mt-0 mb-4 pb-2 border-b border-indigo-700 text-indigo-300 bg-gradient-to-r from-indigo-900/50 to-transparent px-2 py-1 rounded-l">
                                {children}
                            </h1>
                        ),
                        h2: ({ children }) => (
                            <h2 className="text-lg font-bold mt-5 mb-3 text-blue-300 border-l-4 border-blue-600 pl-2">
                                {children}
                            </h2>
                        ),
                        h3: ({ children }) => (
                            <h3 className="text-base font-bold mt-4 mb-2 text-cyan-400">
                                {children}
                            </h3>
                        ),
                        p: ({ children }) => {
                            // Check if children is empty or just whitespace
                            if (
                                !children ||
                                (typeof children === 'string' &&
                                    children.trim() === '')
                            ) {
                                return (
                                    <p className="my-4 text-gray-500 italic">
                                        Empty paragraph
                                    </p>
                                );
                            }
                            return (
                                <p className="my-4 px-4 py-3 bg-gray-900 border-l-4 border-blue-500 rounded-r-md text-gray-200 leading-relaxed">
                                    {children}
                                </p>
                            );
                        },
                        a: ({ href, children }) => {
                            if (!href) {
                                return (
                                    <span className="text-yellow-400">
                                        {children || 'Missing link'}
                                    </span>
                                );
                            }
                            return (
                                <a
                                    href={href}
                                    className="text-blue-400 hover:underline font-medium"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {children || href}
                                </a>
                            );
                        },
                        ul: ({ children }) => {
                            if (
                                !children ||
                                React.Children.count(children) === 0
                            ) {
                                return (
                                    <div className="my-3 text-gray-500 italic">
                                        Empty list
                                    </div>
                                );
                            }
                            return (
                                <ul className="list-none pl-6 my-3 space-y-2">
                                    {React.Children.map(children, (child) => {
                                        if (React.isValidElement(child)) {
                                            return React.cloneElement(
                                                child as React.ReactElement,
                                                {
                                                    className:
                                                        "flex items-start gap-2 before:content-['•'] before:text-blue-500 before:font-bold before:text-lg before:leading-5 before:mr-1",
                                                }
                                            );
                                        }
                                        return child;
                                    })}
                                </ul>
                            );
                        },
                        ol: ({ children }) => {
                            if (
                                !children ||
                                React.Children.count(children) === 0
                            ) {
                                return (
                                    <div className="my-3 text-gray-500 italic">
                                        Empty ordered list
                                    </div>
                                );
                            }
                            return (
                                <ol className="list-decimal pl-6 my-3 space-y-2 marker:text-blue-400">
                                    {children}
                                </ol>
                            );
                        },
                        li: ({ children }) => (
                            <li className="text-gray-300">
                                {children || (
                                    <span className="italic text-gray-500">
                                        Empty item
                                    </span>
                                )}
                            </li>
                        ),
                        blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-gradient-to-b from-blue-500 to-indigo-500 bg-gradient-to-r from-blue-900/30 to-indigo-900/30 pl-4 py-2 my-4 italic rounded-r">
                                {children || (
                                    <span className="text-gray-500">
                                        Empty quote
                                    </span>
                                )}
                            </blockquote>
                        ),
                        table: ({ children }) => {
                            if (
                                !children ||
                                React.Children.count(children) === 0
                            ) {
                                return (
                                    <div className="my-6 text-gray-500 italic">
                                        Empty table
                                    </div>
                                );
                            }
                            return (
                                <div className="overflow-x-auto my-6 rounded-lg border border-indigo-800">
                                    <table className="min-w-full divide-y divide-indigo-800">
                                        {children}
                                    </table>
                                </div>
                            );
                        },
                        thead: ({ children }) => (
                            <thead className="bg-indigo-900/50 text-indigo-300">
                                {children}
                            </thead>
                        ),
                        tbody: ({ children }) => (
                            <tbody className="divide-y divide-indigo-900/50 bg-gray-950/50">
                                {children}
                            </tbody>
                        ),
                        th: ({ children }) => (
                            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider">
                                {children || (
                                    <span className="text-gray-500">
                                        Empty header
                                    </span>
                                )}
                            </th>
                        ),
                        td: ({ children }) => (
                            <td className="px-4 py-3 text-sm">
                                {children || (
                                    <span className="text-gray-500">-</span>
                                )}
                            </td>
                        ),
                        hr: () => (
                            <hr className="my-6 border-t-2 border-indigo-800" />
                        ),
                        img: ({ src, alt, ...props }) => (
                            <div className="my-4 overflow-hidden rounded-lg border border-indigo-800 shadow-sm">
                                {src ? (
                                    <img
                                        src={src || '/placeholder.svg'}
                                        alt={alt || 'Image'}
                                        className="w-full h-auto"
                                        onError={(e) => {
                                            // Fallback for broken images
                                            e.currentTarget.src =
                                                '/placeholder.svg';
                                            e.currentTarget.alt =
                                                'Image failed to load';
                                        }}
                                        {...props}
                                    />
                                ) : (
                                    <div className="bg-gray-900 p-4 text-center text-gray-500">
                                        Missing image source
                                    </div>
                                )}
                                {alt && (
                                    <p className="bg-indigo-900/30 text-center text-sm py-1 text-gray-300">
                                        {alt}
                                    </p>
                                )}
                            </div>
                        ),
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </div>
    );
}
