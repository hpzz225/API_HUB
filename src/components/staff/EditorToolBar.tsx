import type { Editor } from '@tiptap/react';
import { Button } from '@/components/ui/button';
import {
    Bold,
    Italic,
    UnderlineIcon,
    List,
    ListOrdered,
    Heading1,
    Heading2,
    Heading3,
    ImageIcon,
    Link,
    Undo,
    Redo,
    AlignLeft,
    AlignCenter,
    AlignRight,
    AlignJustify,
    TableIcon,
    Quote,
    Code,
    Minus,
    Strikethrough,
    Pilcrow,
} from 'lucide-react';
import { useCallback } from 'react';

interface EditorToolbarProps {
    editor: Editor;
}

export function EditorToolbar({ editor }: EditorToolbarProps) {
    // Add image to the editor
    const addImage = useCallback(() => {
        const url = prompt('Enter image URL');
        if (url && editor) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    }, [editor]);

    const addTable = useCallback(() => {
        if (editor) {
            editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run();
        }
    }, [editor]);

    // Add link to the editor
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

    // Helper function to check if a heading is active
    const isHeadingActive = useCallback(
        (level: number) => {
            if (!editor) return false;
            return editor.isActive('heading', { level });
        },
        [editor]
    );

    // Helper function to toggle heading
    const toggleHeading = useCallback(
        (level: 1 | 2 | 3 | 4 | 5 | 6) => {
            if (!editor) return;
            editor.chain().focus().toggleHeading({ level }).run();
        },
        [editor]
    );

    // Debug function to log editor state
    // const logEditorState = useCallback(() => {
    //     if (!editor) return;
    //     console.log('Editor active marks:', editor.getAttributes('heading'));
    //     console.log('Is H1 active:', editor.isActive('heading', { level: 1 }));
    //     console.log('Is H2 active:', editor.isActive('heading', { level: 2 }));
    //     console.log('Is H3 active:', editor.isActive('heading', { level: 3 }));
    //     console.log('Current HTML:', editor.getHTML());
    // }, [editor]);

    return (
        <div className="flex flex-wrap gap-1 p-2 border-b bg-muted/50">
            {/* Text formatting */}
            <div className="flex gap-1 mr-2 border-r pr-2">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleBold().run()}
                    className={editor?.isActive('bold') ? 'bg-muted' : ''}
                >
                    <Bold className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleItalic().run()}
                    className={editor?.isActive('italic') ? 'bg-muted' : ''}
                >
                    <Italic className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().toggleUnderline().run()
                    }
                    className={editor?.isActive('underline') ? 'bg-muted' : ''}
                >
                    <UnderlineIcon className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleStrike().run()}
                    className={editor?.isActive('strike') ? 'bg-muted' : ''}
                >
                    <Strikethrough className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => editor?.chain().focus().toggleCode().run()}
                    className={editor?.isActive('code') ? 'bg-muted' : ''}
                >
                    <Code className="h-4 w-4" />
                </Button>
            </div>

            {/* Headings */}
            <div className="flex gap-1 mr-2 border-r pr-2">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleHeading(1)}
                    className={isHeadingActive(1) ? 'bg-muted' : ''}
                >
                    <Heading1 className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleHeading(2)}
                    className={isHeadingActive(2) ? 'bg-muted' : ''}
                >
                    <Heading2 className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleHeading(3)}
                    className={isHeadingActive(3) ? 'bg-muted' : ''}
                >
                    <Heading3 className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => editor?.chain().focus().setParagraph().run()}
                    className={editor?.isActive('paragraph') ? 'bg-muted' : ''}
                >
                    <Pilcrow className="h-4 w-4" />
                </Button>
            </div>

            {/* Lists and quotes */}
            <div className="flex gap-1 mr-2 border-r pr-2">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().toggleBulletList().run()
                    }
                    className={editor?.isActive('bulletList') ? 'bg-muted' : ''}
                >
                    <List className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().toggleOrderedList().run()
                    }
                    className={
                        editor?.isActive('orderedList') ? 'bg-muted' : ''
                    }
                >
                    <ListOrdered className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().toggleBlockquote().run()
                    }
                    className={editor?.isActive('blockquote') ? 'bg-muted' : ''}
                >
                    <Quote className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().setHorizontalRule().run()
                    }
                >
                    <Minus className="h-4 w-4" />
                </Button>
            </div>

            {/* Alignment */}
            <div className="flex gap-1 mr-2 border-r pr-2">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().setTextAlign('left').run()
                    }
                    className={
                        editor?.isActive({ textAlign: 'left' })
                            ? 'bg-muted'
                            : ''
                    }
                >
                    <AlignLeft className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().setTextAlign('center').run()
                    }
                    className={
                        editor?.isActive({ textAlign: 'center' })
                            ? 'bg-muted'
                            : ''
                    }
                >
                    <AlignCenter className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().setTextAlign('right').run()
                    }
                    className={
                        editor?.isActive({ textAlign: 'right' })
                            ? 'bg-muted'
                            : ''
                    }
                >
                    <AlignRight className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        editor?.chain().focus().setTextAlign('justify').run()
                    }
                    className={
                        editor?.isActive({ textAlign: 'justify' })
                            ? 'bg-muted'
                            : ''
                    }
                >
                    <AlignJustify className="h-4 w-4" />
                </Button>
            </div>

            {/* Advanced features */}
            <div className="flex gap-1 mr-2 border-r pr-2">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={addTable}
                    className={editor?.isActive('table') ? 'bg-muted' : ''}
                >
                    <TableIcon className="h-4 w-4" />
                </Button>

                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={addImage}
                >
                    <ImageIcon className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={addLink}
                    className={editor?.isActive('link') ? 'bg-muted' : ''}
                >
                    <Link className="h-4 w-4" />
                </Button>
            </div>

            {/* Undo/Redo */}
            <div className="flex gap-1">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => editor?.chain().focus().undo().run()}
                >
                    <Undo className="h-4 w-4" />
                </Button>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => editor?.chain().focus().redo().run()}
                >
                    <Redo className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
