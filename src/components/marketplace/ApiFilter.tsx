// import { Button } from '@/components/ui/button';
// import { Checkbox } from '@/components/ui/checkbox';
// import { Label } from '@/components/ui/label';
// import {
//     Accordion,
//     AccordionContent,
//     AccordionItem,
//     AccordionTrigger,
// } from '@/components/ui/accordion';
// import { Badge } from '@/components/ui/badge';
// import { Separator } from '@/components/ui/separator';
// import { X } from 'lucide-react';
// import { CategorySchemaType } from '@/validation/categorySchema';
// import { TagSchemaType } from '@/validation/tagSchema';

// interface ApiFiltersProps {
//     categories: CategorySchemaType[];
//     tags: TagSchemaType[];
//     selectedCategory: string | null;
//     selectedTags: string[];
//     setCategoryFilter: (category: string | null) => void;
//     toggleTag: (tag: string) => void;
//     resetFilters: () => void;
// }

// export default function ApiFilters({
//     categories,
//     tags,
//     selectedCategory,
//     selectedTags,
//     setCategoryFilter,
//     toggleTag,
//     resetFilters,
// }: ApiFiltersProps) {
//     const hasActiveFilters =
//         selectedCategory !== null || selectedTags.length > 0;

//     return (
//         <div className="bg-white border border-gray-200 rounded-lg p-5 sticky top-20">
//             <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold">Filters</h3>
//                 <Button variant="ghost" size="sm" onClick={resetFilters}>
//                     Clear All
//                 </Button>
//             </div>

//             {hasActiveFilters && (
//                 <div className="mb-4">
//                     <div className="flex flex-wrap gap-2">
//                         {selectedCategory && (
//                             <Badge
//                                 variant="secondary"
//                                 className="flex items-center gap-1"
//                             >
//                                 {categories.find(
//                                     (cat) => cat.id === selectedCategory
//                                 )?.name || selectedCategory}
//                                 <X
//                                     className="h-3 w-3 cursor-pointer"
//                                     onClick={() => setCategoryFilter(null)}
//                                 />
//                             </Badge>
//                         )}
//                         {selectedTags.map((tagId) => (
//                             <Badge
//                                 key={tagId}
//                                 variant="secondary"
//                                 className="flex items-center gap-1"
//                             >
//                                 {tags.find((tag) => tag.id === tagId)
//                                     ?.tagName || tagId}
//                                 <X
//                                     className="h-3 w-3 cursor-pointer"
//                                     onClick={() => toggleTag(tagId)}
//                                 />
//                             </Badge>
//                         ))}
//                     </div>
//                 </div>
//             )}

//             <Separator className="mb-4" />

//             <Accordion type="multiple" defaultValue={['categories', 'tags']}>
//                 {/* Categories */}
//                 <AccordionItem value="categories">
//                     <AccordionTrigger className="py-3">
//                         Categories
//                     </AccordionTrigger>
//                     <AccordionContent>
//                         <div className="space-y-2">
//                             <div
//                                 className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer hover:bg-gray-50 ${
//                                     selectedCategory === null
//                                         ? 'bg-gray-100 font-medium'
//                                         : ''
//                                 }`}
//                                 onClick={() => setCategoryFilter(null)}
//                             >
//                                 All Categories
//                             </div>
//                             {categories.map((category) => (
//                                 <div
//                                     key={category.id}
//                                     className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer hover:bg-gray-50 ${
//                                         selectedCategory === category.id
//                                             ? 'bg-gray-100 font-medium'
//                                             : ''
//                                     }`}
//                                     onClick={() =>
//                                         setCategoryFilter(category.id)
//                                     }
//                                 >
//                                     {category.name}
//                                 </div>
//                             ))}
//                         </div>
//                     </AccordionContent>
//                 </AccordionItem>

//                 {/* Tags */}
//                 <AccordionItem value="tags">
//                     <AccordionTrigger className="py-3">Tags</AccordionTrigger>
//                     <AccordionContent>
//                         <div className="space-y-2 max-h-64 overflow-y-auto">
//                             {tags.map((tag) => (
//                                 <div
//                                     key={tag.id}
//                                     className="flex items-center gap-2"
//                                 >
//                                     <Checkbox
//                                         id={`tag-${tag.id}`}
//                                         checked={selectedTags.includes(tag.id)}
//                                         onCheckedChange={() =>
//                                             toggleTag(tag.id)
//                                         }
//                                     />
//                                     <Label
//                                         htmlFor={`tag-${tag.id}`}
//                                         className="cursor-pointer"
//                                     >
//                                         {tag.tagName}
//                                     </Label>
//                                 </div>
//                             ))}
//                         </div>
//                     </AccordionContent>
//                 </AccordionItem>
//             </Accordion>
//         </div>
//     );
// }

// import { Button } from '@/components/ui/button';

// import { Checkbox } from '@/components/ui/checkbox';
// import { Label } from '@/components/ui/label';
// import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
// import { Separator } from '@/components/ui/separator';
// import { Skeleton } from '@/components/ui/skeleton';
// import { AlertCircle, X } from 'lucide-react';
// import { Badge } from '../ui/badge';
// import {
//     Accordion,
//     AccordionContent,
//     AccordionItem,
//     AccordionTrigger,
// } from '../ui/accordion';
// import { CategorySchemaType } from '@/validation/categorySchema';
// import { TagSchemaType } from '@/validation/tagSchema';

// interface ApiFiltersProps {
//     categories: CategorySchemaType[];
//     tags: TagSchemaType[];
//     selectedCategory: string | null;
//     selectedTags: string[];
//     setCategoryFilter: (categoryId: string | null) => void;
//     toggleTag: (tagId: string) => void;
//     resetFilters: () => void;
//     categoriesLoading?: boolean;
//     tagsLoading?: boolean;
//     categoriesError?: unknown;
//     tagsError?: unknown;
//     refreshCategories: () => void;
//     refreshTags: () => void;
//     categoryFetching?: boolean;
//     tagFetching?: boolean;
// }

// export default function ApiFilters({
//     categories,
//     tags,
//     selectedCategory,
//     selectedTags,
//     setCategoryFilter,
//     toggleTag,
//     resetFilters,
//     categoriesLoading = false,
//     tagsLoading = false,
//     categoriesError = null,
//     tagsError = null,
//     refreshCategories,
//     refreshTags,
//     tagFetching,
//     categoryFetching,
// }: ApiFiltersProps) {
//     const hasActiveFilters =
//         selectedCategory !== null || selectedTags.length > 0;

//     return (
//         <div className="bg-white border border-gray-200 rounded-lg p-5 sticky top-20">
//             <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold">Filters</h3>
//                 <Button variant="ghost" size="sm" onClick={resetFilters}>
//                     Clear All
//                 </Button>
//             </div>
//             {hasActiveFilters && (
//                 <div className="mb-4">
//                     <div className="flex flex-wrap gap-2">
//                         {selectedCategory && (
//                             <Badge
//                                 variant="secondary"
//                                 className="flex items-center gap-1"
//                             >
//                                 {categories.find(
//                                     (cat) => cat.id === selectedCategory
//                                 )?.name || selectedCategory}
//                                 <X
//                                     className="h-3 w-3 cursor-pointer"
//                                     onClick={() => setCategoryFilter(null)}
//                                 />
//                             </Badge>
//                         )}
//                         {selectedTags.map((tagId) => (
//                             <Badge
//                                 key={tagId}
//                                 variant="secondary"
//                                 className="flex items-center gap-1"
//                             >
//                                 {tags.find((tag) => tag.id === tagId)
//                                     ?.tagName || tagId}
//                                 <X
//                                     className="h-3 w-3 cursor-pointer"
//                                     onClick={() => toggleTag(tagId)}
//                                 />
//                             </Badge>
//                         ))}
//                     </div>
//                 </div>
//             )}
//             <Separator className="mb-4" />
//             <Accordion type="multiple" defaultValue={['categories', 'tags']}>
//                 <AccordionItem value="categories">
//                     <AccordionTrigger className="py-3">
//                         Categories
//                     </AccordionTrigger>
//                     <AccordionContent>
//                         {categoriesLoading || categoryFetching ? (
//                             <div className="space-y-2">
//                                 <Skeleton className="h-4 w-3/4" />
//                                 <Skeleton className="h-4 w-1/2" />
//                                 <Skeleton className="h-4 w-2/3" />
//                             </div>
//                         ) : categoriesError ? (
//                             <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm flex items-start gap-2">
//                                 <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
//                                 <div>
//                                     <p>Failed to load categories</p>
//                                     <Button
//                                         variant="link"
//                                         className="h-auto p-0 text-red-800"
//                                         onClick={refreshCategories}
//                                     >
//                                         Retry
//                                     </Button>
//                                 </div>
//                             </div>
//                         ) : (
//                             <RadioGroup
//                                 value={selectedCategory || ''}
//                                 onValueChange={(value) =>
//                                     setCategoryFilter(value || null)
//                                 }
//                             >
//                                 <div className="space-y-2">
//                                     <div className="flex items-center space-x-2">
//                                         <RadioGroupItem
//                                             value=""
//                                             id="category-all"
//                                         />
//                                         <Label
//                                             htmlFor="category-all"
//                                             className="cursor-pointer"
//                                         >
//                                             All Categories
//                                         </Label>
//                                     </div>
//                                     {categories.map((category) => (
//                                         <div
//                                             key={category.id}
//                                             className="flex items-center space-x-2"
//                                         >
//                                             <RadioGroupItem
//                                                 value={category.id}
//                                                 id={`category-${category.id}`}
//                                             />
//                                             <Label
//                                                 htmlFor={`category-${category.id}`}
//                                                 className="cursor-pointer"
//                                             >
//                                                 {category.name}
//                                             </Label>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </RadioGroup>
//                         )}
//                     </AccordionContent>
//                 </AccordionItem>

//                 <Separator />
//                 {/* Tags */}
//                 <AccordionItem value="tags">
//                     <AccordionTrigger className="py-3">Tags</AccordionTrigger>
//                     <AccordionContent>
//                         {tagsLoading || tagFetching ? (
//                             <div className="space-y-2">
//                                 <Skeleton className="h-4 w-3/4" />
//                                 <Skeleton className="h-4 w-1/2" />
//                                 <Skeleton className="h-4 w-2/3" />
//                             </div>
//                         ) : tagsError ? (
//                             <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm flex items-start gap-2">
//                                 <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
//                                 <div>
//                                     <p>Failed to load tags</p>
//                                     <Button
//                                         variant="link"
//                                         className="h-auto p-0 text-red-800"
//                                         onClick={refreshTags}
//                                     >
//                                         Retry
//                                     </Button>
//                                 </div>
//                             </div>
//                         ) : (
//                             <div className="space-y-2 max-h-64 overflow-y-auto">
//                                 {tags.map((tag) => (
//                                     <div
//                                         key={tag.id}
//                                         className="flex items-center space-x-2"
//                                     >
//                                         <Checkbox
//                                             id={`tag-${tag.id}`}
//                                             checked={selectedTags.includes(
//                                                 tag.id
//                                             )}
//                                             onCheckedChange={() =>
//                                                 toggleTag(tag.id)
//                                             }
//                                         />
//                                         <Label
//                                             htmlFor={`tag-${tag.id}`}
//                                             className="cursor-pointer"
//                                         >
//                                             {tag.tagName}
//                                         </Label>
//                                     </div>
//                                 ))}
//                                 {tags.length === 0 && (
//                                     <p className="text-sm text-gray-500">
//                                         No tags available
//                                     </p>
//                                 )}
//                             </div>
//                         )}
//                     </AccordionContent>
//                 </AccordionItem>
//             </Accordion>
//         </div>
//     );
// }

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, X } from 'lucide-react';
import { Badge } from '../ui/badge';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '../ui/accordion';
import { CategorySchemaType } from '@/validation/categorySchema';
import { TagSchemaType } from '@/validation/tagSchema';
import { Button } from '../ui/button';
import { getCategoryBadgeColor, getTagBadgeColor } from '@/utils/help';

interface ApiFiltersProps {
    categories: CategorySchemaType[];
    tags: TagSchemaType[];
    selectedCategory: string | null;
    selectedTags: string[];
    setCategoryFilter: (categoryId: string | null) => void;
    toggleTag: (tagId: string) => void;
    resetFilters: () => void;
    categoriesLoading?: boolean;
    tagsLoading?: boolean;
    categoriesError?: unknown;
    tagsError?: unknown;
    refreshCategories: () => void;
    refreshTags: () => void;
    categoryFetching?: boolean;
    tagFetching?: boolean;
}

export default function ApiFilters({
    categories,
    tags,
    selectedCategory,
    selectedTags,
    setCategoryFilter,
    toggleTag,
    resetFilters,
    categoriesLoading = false,
    tagsLoading = false,
    categoriesError = null,
    tagsError = null,
    refreshCategories,
    refreshTags,
    tagFetching,
    categoryFetching,
}: ApiFiltersProps) {
    const hasActiveFilters =
        selectedCategory !== null || selectedTags.length > 0;

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-5 sticky top-20">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Filters</h3>
                <Button variant="ghost" size="sm" onClick={resetFilters}>
                    Clear All
                </Button>
            </div>
            {hasActiveFilters && (
                <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                        {selectedCategory && (
                            <Badge
                                variant="outline"
                                // className="flex items-center gap-1"
                                className={`${getCategoryBadgeColor()} flex items-center gap-2`}
                            >
                                {categories.find(
                                    (cat) => cat.id === selectedCategory
                                )?.name || selectedCategory}
                                <X
                                    className="h-3 w-3 cursor-pointer"
                                    onClick={() => setCategoryFilter(null)}
                                />
                            </Badge>
                        )}
                        {selectedTags.map((tagId) => (
                            <Badge
                                key={tagId}
                                variant="outline"
                                className={`${getTagBadgeColor()} flex items-center gap-2`}
                            >
                                {tags.find((tag) => tag.id === tagId)
                                    ?.tagName || tagId}
                                <X
                                    className="h-3 w-3 cursor-pointer"
                                    onClick={() => toggleTag(tagId)}
                                />
                            </Badge>
                        ))}
                    </div>
                </div>
            )}
            <Separator className="mb-4" />
            <Accordion type="multiple" defaultValue={['categories', 'tags']}>
                <AccordionItem value="categories">
                    <AccordionTrigger className="py-3">
                        Categories
                    </AccordionTrigger>
                    <AccordionContent>
                        {categoriesLoading || categoryFetching ? (
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                                <Skeleton className="h-4 w-2/3" />
                            </div>
                        ) : categoriesError ? (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm flex items-start gap-2">
                                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p>Failed to load categories</p>
                                    <Button
                                        variant="link"
                                        className="h-auto p-0 text-red-800"
                                        onClick={refreshCategories}
                                    >
                                        Retry
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <RadioGroup
                                value={selectedCategory || ''}
                                onValueChange={(value) =>
                                    setCategoryFilter(value || null)
                                }
                            >
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem
                                            value=""
                                            id="category-all"
                                        />
                                        <Label
                                            htmlFor="category-all"
                                            className="cursor-pointer"
                                        >
                                            All Categories
                                        </Label>
                                    </div>
                                    {categories.map((category) => (
                                        <div
                                            key={category.id}
                                            className="flex items-center space-x-2"
                                        >
                                            <RadioGroupItem
                                                value={category.id}
                                                id={`category-${category.id}`}
                                            />
                                            <Label
                                                htmlFor={`category-${category.id}`}
                                                className="cursor-pointer"
                                            >
                                                {category.name}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </RadioGroup>
                        )}
                    </AccordionContent>
                </AccordionItem>

                <Separator />
                {/* Tags */}
                <AccordionItem value="tags">
                    <AccordionTrigger className="py-3">Tags</AccordionTrigger>
                    <AccordionContent>
                        {tagsLoading || tagFetching ? (
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                                <Skeleton className="h-4 w-2/3" />
                            </div>
                        ) : tagsError ? (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm flex items-start gap-2">
                                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p>Failed to load tags</p>
                                    <Button
                                        variant="link"
                                        className="h-auto p-0 text-red-800"
                                        onClick={refreshTags}
                                    >
                                        Retry
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                                {tags.map((tag) => (
                                    <div
                                        key={tag.id}
                                        className="flex items-center space-x-2"
                                    >
                                        <Checkbox
                                            id={`tag-${tag.id}`}
                                            checked={selectedTags.includes(
                                                tag.id
                                            )}
                                            onCheckedChange={() =>
                                                toggleTag(tag.id)
                                            }
                                        />
                                        <Label
                                            htmlFor={`tag-${tag.id}`}
                                            className="cursor-pointer"
                                        >
                                            {tag.tagName}
                                        </Label>
                                    </div>
                                ))}
                                {tags.length === 0 && (
                                    <p className="text-sm text-gray-500">
                                        No tags available
                                    </p>
                                )}
                            </div>
                        )}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
