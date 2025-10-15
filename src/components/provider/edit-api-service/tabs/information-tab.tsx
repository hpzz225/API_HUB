import { useFormContext } from 'react-hook-form';
import { SubmitApiBodyType } from '@/validation/repositorySchema';
import {
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormDescription,
    FormMessage,
} from '@/components/ui/form';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { ImageUpload } from '@/components/customs/image-upload';
import { Plus, Tag, X } from 'lucide-react';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CategorySchemaType } from '@/validation/categorySchema';
import { TagSchemaType } from '@/validation/tagSchema';

interface InformationTabProps {
    isEditable: boolean;
    categories: CategorySchemaType[];
    categoriesLoading: boolean;
    tags: TagSchemaType[];
    tagsLoading: boolean;
}

export function InformationTab({
    isEditable,
    categories,
    categoriesLoading,
    tags,
    tagsLoading,
}: InformationTabProps) {
    const { control } = useFormContext<SubmitApiBodyType>();

    const [isTagDialogOpen, setIsTagDialogOpen] = useState(false);

    return (
        <div className="space-y-6 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                API Name <span className="text-red-500">*</span>
                            </FormLabel>
                            <FormControl>
                                <Input
                                    {...field}
                                    disabled={!isEditable}
                                    value={field.value || ''}
                                />
                            </FormControl>
                            <FormDescription>
                                The name of your API service
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="logoUrl"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                API Logo <span className="text-red-500">*</span>
                            </FormLabel>
                            <FormControl>
                                <ImageUpload
                                    onImageUploaded={(url) =>
                                        field.onChange(url)
                                    }
                                    disabled={!isEditable}
                                    initialImage={field.value || ''}
                                    folder="sample/logo"
                                />
                            </FormControl>

                            <FormDescription>
                                Upload an image for your API's logo
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
                control={control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>
                            Description <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                            <Textarea
                                {...field}
                                rows={4}
                                disabled={!isEditable}
                            />
                        </FormControl>
                        <FormDescription>
                            Describe what your API does
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={control}
                    name="categoryId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                Category <span className="text-red-500">*</span>
                            </FormLabel>
                            {categoriesLoading ? (
                                <div className="flex items-center gap-2 h-10 border rounded-md px-3">
                                    <Loader2
                                        className="h-4 w-4 animate-spin"
                                        aria-hidden="true"
                                    />
                                    <span className="text-sm text-muted-foreground">
                                        Loading categories...
                                    </span>
                                </div>
                            ) : (
                                <Select
                                    onValueChange={field.onChange}
                                    value={field.value || ''}
                                    disabled={!isEditable}
                                >
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {categories.map((category) => (
                                            <SelectItem
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                            <FormDescription>
                                Select the category that best fits your API
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="tagIds"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                Tags <span className="text-red-500">*</span>
                            </FormLabel>
                            <div className="space-y-2">
                                {tagsLoading ? (
                                    <div className="flex items-center gap-2 h-10 border rounded-md px-3">
                                        <Loader2
                                            className="h-4 w-4 animate-spin"
                                            aria-hidden="true"
                                        />
                                        <span className="text-sm text-muted-foreground">
                                            Loading tags...
                                        </span>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex flex-wrap gap-2 min-h-10">
                                            {Array.isArray(field.value) &&
                                            field.value.length > 0 ? (
                                                field.value.map(
                                                    (tagId: string) => {
                                                        const tag = tags.find(
                                                            (t) =>
                                                                t.id === tagId
                                                        );
                                                        return (
                                                            <Badge
                                                                key={tagId}
                                                                variant="secondary"
                                                                className="flex items-center gap-1"
                                                            >
                                                                <Tag className="h-3 w-3" />
                                                                <span>
                                                                    {tag?.tagName ||
                                                                        tagId}
                                                                </span>
                                                                {isEditable && (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            const newTags =
                                                                                field.value.filter(
                                                                                    (
                                                                                        id: string
                                                                                    ) =>
                                                                                        id !==
                                                                                        tagId
                                                                                );
                                                                            field.onChange(
                                                                                newTags
                                                                            );
                                                                        }}
                                                                        className="ml-1 text-muted-foreground hover:text-foreground"
                                                                    >
                                                                        <X className="h-3 w-3" />
                                                                    </button>
                                                                )}
                                                            </Badge>
                                                        );
                                                    }
                                                )
                                            ) : (
                                                <div className="text-sm text-muted-foreground">
                                                    No tags selected
                                                </div>
                                            )}
                                        </div>
                                        {isEditable && (
                                            <Dialog
                                                open={isTagDialogOpen}
                                                onOpenChange={
                                                    setIsTagDialogOpen
                                                }
                                            >
                                                <DialogTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        type="button"
                                                    >
                                                        <Plus className="h-4 w-4 mr-2" />
                                                        Add Tags
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>
                                                            Select Tags
                                                        </DialogTitle>
                                                        <DialogDescription>
                                                            Choose tags that
                                                            describe your API
                                                            service
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <ScrollArea className="h-[300px] pr-4">
                                                        <div className="space-y-2">
                                                            {tags.map((tag) => (
                                                                <div
                                                                    key={tag.id}
                                                                    className="flex items-center space-x-2"
                                                                >
                                                                    <Checkbox
                                                                        id={`tag-${tag.id}`}
                                                                        checked={field.value.includes(
                                                                            tag.id
                                                                        )}
                                                                        onCheckedChange={() => {
                                                                            const newTags =
                                                                                field.value.includes(
                                                                                    tag.id
                                                                                )
                                                                                    ? field.value.filter(
                                                                                          (
                                                                                              id: string
                                                                                          ) =>
                                                                                              id !==
                                                                                              tag.id
                                                                                      )
                                                                                    : [
                                                                                          ...field.value,
                                                                                          tag.id,
                                                                                      ];
                                                                            field.onChange(
                                                                                newTags
                                                                            );
                                                                        }}
                                                                    />
                                                                    <label
                                                                        htmlFor={`tag-${tag.id}`}
                                                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                    >
                                                                        {
                                                                            tag.tagName
                                                                        }
                                                                    </label>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </ScrollArea>
                                                    <DialogFooter>
                                                        <Button
                                                            type="button"
                                                            onClick={() =>
                                                                setIsTagDialogOpen(
                                                                    false
                                                                )
                                                            }
                                                        >
                                                            Done
                                                        </Button>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                        )}
                                    </>
                                )}
                            </div>
                            <FormDescription>
                                Select tags to describe your API (at least one
                                required)
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
}
