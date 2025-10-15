import type React from 'react';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useEditor, EditorContent, BubbleMenu } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Image from '@tiptap/extension-image';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { EditorToolbar } from '@/components/staff/EditorToolBar';

import { Bold, Italic, Code, LinkIcon, Clock } from 'lucide-react';
import { NewsItemSchemaType } from '@/validation/newSchema';
import { ImageUpload } from '../customs/image-upload';

interface NewsEditorProps {
    news?: NewsItemSchemaType;
    onSubmit: (news: Partial<NewsItemSchemaType>) => void;
    onCancel: () => void;
}

export function NewsEditor({ news, onSubmit, onCancel }: NewsEditorProps) {
    const [header, setHeader] = useState(news?.header || '');
    const [thumbnailUrl, setThumbnailUrl] = useState(news?.thumbnailUrl || '');
    const [content, setContent] = useState(news?.content || '');
    const [pinned, setPinned] = useState(news?.pinned || false);
    const [editorReady, setEditorReady] = useState(false);
    console.log('Editor Ready:', editorReady);

    // Date state for publish date
    const [publishDate, setPublishDate] = useState<Date | undefined>(
        news?.publishAt ? new Date(news.publishAt) : undefined
    );

    // Add these state variables for the custom date picker
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const [tempDate, setTempDate] = useState(
        publishDate ? publishDate.toISOString().split('T')[0] : ''
    );
    const [tempTime, setTempTime] = useState(
        publishDate
            ? `${publishDate
                  .getHours()
                  .toString()
                  .padStart(2, '0')}:${publishDate
                  .getMinutes()
                  .toString()
                  .padStart(2, '0')}`
            : ''
    );

    // Ref for detecting clicks outside the date picker
    const datePickerRef = useRef<HTMLDivElement>(null);

    // Initialize TipTap editor
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3, 4, 5, 6],
                },
                codeBlock: {
                    HTMLAttributes: {
                        class: 'bg-muted p-4 rounded-md font-mono text-sm',
                    },
                },
            }),
            Placeholder.configure({
                placeholder: 'Write your news content here...',
            }),
            Image.configure({
                inline: true,
                allowBase64: true,
            }),
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            TableCell,
            Underline,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-primary underline',
                },
            }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
        ],
        content: news?.content || '',
        onUpdate: ({ editor }) => {
            setContent(editor.getHTML());
        },
        onCreate: () => {
            setEditorReady(true);
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose-base lg:prose-lg max-w-none focus:outline-none',
            },
        },
    });

    // Update editor content when news changes
    useEffect(() => {
        if (editor && news) {
            editor.commands.setContent(news.content);
        }
    }, [editor, news]);

    // Add this effect to update temp date/time when publishDate changes
    useEffect(() => {
        if (publishDate) {
            setTempDate(publishDate.toISOString().split('T')[0]);
            setTempTime(
                `${publishDate
                    .getHours()
                    .toString()
                    .padStart(2, '0')}:${publishDate
                    .getMinutes()
                    .toString()
                    .padStart(2, '0')}`
            );
        } else {
            // Default to tomorrow
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            setTempDate(tomorrow.toISOString().split('T')[0]);
            setTempTime('12:00');
        }
    }, [publishDate]);

    // Add this effect to close the date picker when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                datePickerRef.current &&
                !datePickerRef.current.contains(event.target as Node)
            ) {
                setIsDatePickerOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Handle form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newsData: Partial<NewsItemSchemaType> = {
            header,
            content,
            thumbnailUrl: thumbnailUrl || undefined,
            pinned,
            publishAt: publishDate ? publishDate.toISOString() : undefined,
        };

        if (news) {
            // If editing, include the id and other existing properties
            onSubmit({
                ...news,
                ...newsData,
            });
        } else {
            // If creating new
            onSubmit(newsData);
        }
    };

    // Function to handle adding a link
    const addLink = useCallback(() => {
        if (!editor) return;

        const url = prompt('Enter URL');
        if (url) {
            editor
                .chain()
                .focus()
                .extendMarkRange('link')
                .setLink({ href: url })
                .run();
        }
    }, [editor]);

    // Format date for display
    const formatDateForDisplay = (date: Date) => {
        try {
            const options: Intl.DateTimeFormatOptions = {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            };
            return date.toLocaleDateString(undefined, options);
        } catch (error) {
            console.error('Error formatting date for display:', error);
            return date.toString();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="header">Header</Label>
                <Input
                    id="header"
                    value={header}
                    onChange={(e) => setHeader(e.target.value)}
                    placeholder="News header"
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="thumbnailUrl">Thumbnail URL (optional)</Label>
                <ImageUpload
                    onImageUploaded={setThumbnailUrl}
                    initialImage={thumbnailUrl}
                    folder="sample/news"
                    disabled={false}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="publishDate">Publish Date and Time</Label>
                <div className="relative" ref={datePickerRef}>
                    <Input
                        id="publishDate"
                        type="text"
                        readOnly
                        value={
                            publishDate
                                ? formatDateForDisplay(publishDate)
                                : 'Select publish date and time'
                        }
                        className="w-full bg-white text-black border-gray-300 focus:border-black focus:ring-black cursor-pointer"
                        onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <Clock className="h-4 w-4 text-gray-500" />
                    </div>

                    {isDatePickerOpen && (
                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg">
                            <div className="p-3">
                                <div className="mb-3">
                                    <Label htmlFor="datePicker">Date</Label>
                                    <Input
                                        id="datePicker"
                                        type="date"
                                        min={
                                            new Date()
                                                .toISOString()
                                                .split('T')[0]
                                        }
                                        value={tempDate || ''}
                                        onChange={(e) =>
                                            setTempDate(e.target.value)
                                        }
                                        className="w-full bg-white text-black border-gray-300 focus:border-black focus:ring-black"
                                    />
                                </div>

                                <div className="mb-3">
                                    <Label htmlFor="timePicker">Time</Label>
                                    <Input
                                        id="timePicker"
                                        type="time"
                                        value={tempTime || ''}
                                        onChange={(e) =>
                                            setTempTime(e.target.value)
                                        }
                                        className="w-full bg-white text-black border-gray-300 focus:border-black focus:ring-black"
                                    />
                                </div>

                                <div className="flex justify-between">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => {
                                            setIsDatePickerOpen(false);
                                        }}
                                        className="border-gray-300 text-black hover:bg-gray-100"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="button"
                                        onClick={() => {
                                            if (tempDate && tempTime) {
                                                const newDate = new Date(
                                                    `${tempDate}T${tempTime}`
                                                );
                                                const now = new Date();

                                                // Check if the selected date/time is in the past
                                                if (newDate <= now) {
                                                    // Set to 1 hour from now
                                                    const futureDate =
                                                        new Date();
                                                    futureDate.setHours(
                                                        futureDate.getHours() +
                                                            1
                                                    );
                                                    setPublishDate(futureDate);
                                                } else {
                                                    setPublishDate(newDate);
                                                }
                                            }
                                            setIsDatePickerOpen(false);
                                        }}
                                        className="bg-black text-white hover:bg-gray-800"
                                    >
                                        Apply
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex items-center space-x-2">
                <Switch
                    id="pinned"
                    checked={pinned}
                    onCheckedChange={setPinned}
                />
                <Label htmlFor="pinned">Pin this news item</Label>
            </div>

            <div className="space-y-2 ">
                <Label htmlFor="content">Content</Label>
                <div className="border rounded-md">
                    {editor && <EditorToolbar editor={editor} />}

                    {/* Editor Content */}
                    <div className="relative">
                        <EditorContent
                            editor={editor}
                            className="p-4 min-h-[300px] prose max-w-none"
                        />

                        {/* Floating menu for quick formatting when text is selected */}
                        {editor && (
                            <BubbleMenu
                                editor={editor}
                                tippyOptions={{ duration: 100 }}
                            >
                                <div className="flex bg-background border rounded-md shadow-md p-1">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                            editor
                                                .chain()
                                                .focus()
                                                .toggleBold()
                                                .run()
                                        }
                                        className={
                                            editor.isActive('bold')
                                                ? 'bg-muted'
                                                : ''
                                        }
                                    >
                                        <Bold className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                            editor
                                                .chain()
                                                .focus()
                                                .toggleItalic()
                                                .run()
                                        }
                                        className={
                                            editor.isActive('italic')
                                                ? 'bg-muted'
                                                : ''
                                        }
                                    >
                                        <Italic className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                            editor
                                                .chain()
                                                .focus()
                                                .toggleCode()
                                                .run()
                                        }
                                        className={
                                            editor.isActive('code')
                                                ? 'bg-muted'
                                                : ''
                                        }
                                    >
                                        <Code className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={addLink}
                                        className={
                                            editor.isActive('link')
                                                ? 'bg-muted'
                                                : ''
                                        }
                                    >
                                        <LinkIcon className="h-4 w-4" />
                                    </Button>
                                </div>
                            </BubbleMenu>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={onCancel}>
                    Cancel
                </Button>
                <Button type="submit">
                    {news ? 'Update News' : 'Create News'}
                </Button>
            </div>
        </form>
    );
}
