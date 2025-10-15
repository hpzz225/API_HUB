import type React from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Server } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { toast } from '@/hooks/use-toast';

interface CodeViewerProps {
    code: string;
    language?: string;
    title?: string;
    icon?: React.ReactNode;
    gradientFrom?: string;
    gradientTo?: string;
    showLineNumbers?: boolean;
    wrapLines?: boolean;
    className?: string;
}

export function CodeViewer({
    code,
    language = 'yaml',
    title = 'docker-compose.yml',
    icon = <Server className="h-4 w-4" />,
    gradientFrom = 'from-indigo-600',
    gradientTo = 'to-purple-600',
    showLineNumbers = true,
    wrapLines = true,
    className = '',
}: CodeViewerProps) {
    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        toast({
            title: 'Copied to clipboard',
            description: `${title} copied to clipboard`,
        });
    };

    return (
        <div className={`relative ${className}`}>
            <div className="absolute right-2 top-2 z-10 flex gap-1">
                <Button
                    variant="ghost"
                    size="icon"
                    className="bg-black/20 hover:bg-black/30 backdrop-blur-sm rounded-full"
                    onClick={copyToClipboard}
                >
                    <Copy className="h-4 w-4 text-white" />
                </Button>
            </div>
            <div className="overflow-hidden rounded-lg border border-indigo-200 dark:border-indigo-800 shadow-sm">
                <div
                    className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} px-4 py-2 text-white flex items-center justify-between`}
                >
                    <div className="flex items-center gap-2">
                        {icon}
                        <span className="font-medium">{title}</span>
                    </div>
                </div>
                <SyntaxHighlighter
                    language={language}
                    style={vscDarkPlus}
                    customStyle={{
                        margin: 0,
                        borderRadius: '0 0 0.5rem 0.5rem',
                        padding: '1.5rem',
                        fontSize: '0.9rem',
                        backgroundColor: '#1E1E2E',
                    }}
                    showLineNumbers={showLineNumbers}
                    wrapLines={wrapLines}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}
