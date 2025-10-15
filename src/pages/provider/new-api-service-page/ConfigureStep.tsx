// import { useState, useEffect } from 'react';
// import { useGitHubActions } from '@/hooks/use-github-actions';
// import { handleErrorApi } from '@/lib/utils';
// import { store } from '@/store/store';
// import type { UseFormReturn } from 'react-hook-form';
// import {
//     FormControl,
//     FormDescription,
//     FormField,
//     FormItem,
//     FormLabel,
//     FormMessage,
// } from '@/components/ui/form';
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from '@/components/ui/select';
// import { Textarea } from '@/components/ui/textarea';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import { Separator } from '@/components/ui/separator';
// import { Checkbox } from '@/components/ui/checkbox';
// import {
//     Github,
//     Loader2,
//     AlertCircle,
//     FileCode,
//     Database,
//     Plus,
//     X,
//     RefreshCw,
//     Lock,
//     InfoIcon,
//     Check,
//     Asterisk,
//     Copy,
//     Maximize2,
//     Minimize2,
// } from 'lucide-react';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import {
//     Dialog,
//     DialogContent,
//     DialogHeader,
//     DialogTitle,
//     DialogTrigger,
// } from '@/components/ui/dialog';
// import {
//     ConvertedComposeItemSchemaType,
//     RepositoryType,
//     SubmitApiBodyType,
// } from '@/validation/repositorySchema';
// import { CategorySchemaType } from '@/validation/categorySchema';
// import { TagSchemaType } from '@/validation/tagSchema';
// import { ImageUpload } from '@/components/customs/image-upload';

// interface ConfigureStepProps {
//     form: UseFormReturn<SubmitApiBodyType>;
//     selectedRepo: RepositoryType;
//     categoryAction: {
//         categories: CategorySchemaType[];
//         categoriesLoading: boolean;
//         categoriesIsError: boolean;
//         categoriesError: Error | null;
//         categoriesRefetch: () => void;
//     };
//     tagAction: {
//         tags: TagSchemaType[];
//         tagsLoading: boolean;
//         tagsIsError: boolean;
//         tagsError: Error | null;
//         tagsRefetch: () => void;
//     };
// }

// export const ConfigureStep = ({
//     form,
//     selectedRepo,
//     categoryAction,
//     tagAction,
// }: ConfigureStepProps) => {
//     const [branches, setBranches] = useState<string[]>([]);
//     const [isLoadingBranches, setIsLoadingBranches] = useState(false);
//     const [branchError, setBranchError] = useState<string | null>(null);
//     const [fileError, setFileError] = useState<string | null>(null);
//     const { fetchRepoFiles } = useGitHubActions();
//     const githubToken = localStorage.getItem('github_token');
//     const [isDockerComposeExpanded, setIsDockerComposeExpanded] =
//         useState(false);
//     const [isDocumentationExpanded, setIsDocumentationExpanded] =
//         useState(false);

//     const selectedBranch = form.watch('branch') || selectedRepo.default_branch;

//     useEffect(() => {
//         if (selectedRepo) {
//             form.setValue('githubRepo', selectedRepo.full_name);
//             form.setValue('dockerComposeFilePath', 'docker-compose.yml'); // Đặt giá trị mặc định
//             getBranches();
//         }
//     }, [selectedRepo, form]);

//     useEffect(() => {
//         if (selectedBranch && branches.length > 0) {
//             getRepoFiles();
//         }
//     }, [selectedBranch, branches, form.watch('dockerComposeFilePath')]); // Thêm dependency

//     const getBranches = async () => {
//         if (!selectedRepo) return;
//         setIsLoadingBranches(true);
//         setBranchError(null);
//         try {
//             const response = await fetch(
//                 `https://apihub-official.duckdns.org/api/github/branches?fullName=${encodeURIComponent(
//                     selectedRepo.full_name
//                 )}&githubToken=${githubToken ? githubToken : ''}`,
//                 {
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         Authorization: `Bearer ${store.getState().auth.token}`,
//                     },
//                 }
//             );
//             if (!response.ok) throw new Error('Failed to fetch branches');
//             const result = await response.json();
//             if (result.success && result.data) {
//                 setBranches(result.data);
//                 const defaultBranch = selectedRepo.default_branch;
//                 if (!form.getValues('branch')) {
//                     if (result.data.includes(defaultBranch)) {
//                         form.setValue('branch', defaultBranch);
//                     } else if (result.data.length > 0) {
//                         form.setValue('branch', result.data[0]);
//                     }
//                 }
//             }
//         } catch (error) {
//             setBranchError(
//                 error instanceof Error
//                     ? error.message
//                     : 'Failed to fetch branches'
//             );
//             handleErrorApi(error);
//         } finally {
//             setIsLoadingBranches(false);
//         }
//     };

//     const getRepoFiles = async () => {
//         console.log('getRepoFiles', {
//             fullName: selectedRepo.full_name,
//             branch: selectedBranch,
//             dockerComposeFilePath: form.getValues('dockerComposeFilePath'),
//         });
//         fetchRepoFiles.mutate(
//             {
//                 fullName: selectedRepo.full_name,
//                 branch: selectedBranch,
//                 dockerComposeFilePath:
//                     form.getValues('dockerComposeFilePath') ||
//                     'docker-compose.yml',
//                 accessToken: githubToken ?? '',
//             },
//             {
//                 onSuccess: (response) => {
//                     const data = response.data;
//                     if (!form.getValues('dockerCompose')) {
//                         form.setValue(
//                             'dockerCompose',
//                             data.dockerCompose || ''
//                         );
//                     }
//                     if (!form.getValues('documentation')) {
//                         form.setValue(
//                             'documentation',
//                             data.documentation || ''
//                         );
//                     }
//                     const currentCompose =
//                         form.getValues('convertedCompose') || [];
//                     if (
//                         !data.convertedCompose ||
//                         data.convertedCompose.length === 0
//                     ) {
//                         return;
//                     }
//                     const processedCompose = data.convertedCompose.map(
//                         (service) => {
//                             const existingService = currentCompose.find(
//                                 (s) => s.serviceName === service.serviceName
//                             );
//                             if (service.isDatabase) {
//                                 return { ...service, suffix: '' };
//                             }
//                             return {
//                                 ...service,
//                                 suffix:
//                                     existingService?.suffix ||
//                                     service.suffix ||
//                                     '',
//                             };
//                         }
//                     );
//                     form.setValue('convertedCompose', processedCompose);
//                     setFileError(null);
//                 },
//                 onError: (error) => {
//                     handleErrorApi(error);
//                     if (!form.getValues('dockerCompose')) {
//                         form.setValue('dockerCompose', '');
//                     }
//                     if (!form.getValues('documentation')) {
//                         form.setValue('documentation', '');
//                     }
//                     if (!form.getValues('convertedCompose')?.length) {
//                         form.setValue('convertedCompose', []);
//                     }
//                     setFileError(
//                         error.message || 'Failed to fetch repository files'
//                     );
//                 },
//             }
//         );
//     };

//     const handleTagToggle = (tagId: string) => {
//         const currentTags = form.getValues('tagIds') || [];
//         if (currentTags.includes(tagId)) {
//             form.setValue(
//                 'tagIds',
//                 currentTags.filter((id) => id !== tagId),
//                 { shouldValidate: true }
//             );
//         } else {
//             form.setValue('tagIds', [...currentTags, tagId], {
//                 shouldValidate: true,
//             });
//         }
//     };

//     const convertedCompose = form.watch('convertedCompose') || [];

//     useEffect(() => {
//         if (
//             categoryAction.categories.length > 0 &&
//             !form.getValues('categoryId')
//         ) {
//             form.setValue('categoryId', categoryAction.categories[0].id);
//         }
//     }, [categoryAction.categories, form]);

//     const copyToClipboard = (text: string) => {
//         navigator.clipboard.writeText(text);
//     };

//     return (
//         <div className="px-4 py-4 max-w-full">
//             <h3 className="text-lg font-medium mb-2">Configure API Service</h3>
//             <div className="space-y-4 max-w-full">
//                 {/* Service Details */}
//                 <div className="border rounded-md p-4 space-y-3">
//                     <div className="flex items-center gap-2 mb-2">
//                         <Badge
//                             variant="outline"
//                             className="bg-primary/10 text-primary border-primary/20"
//                         >
//                             <Github
//                                 className="h-3 w-3 mr-1"
//                                 aria-hidden="true"
//                             />
//                             {selectedRepo.full_name}
//                         </Badge>
//                         <Badge
//                             variant={
//                                 selectedRepo.private ? 'outline' : 'secondary'
//                             }
//                         >
//                             {selectedRepo.private ? 'Private' : 'Public'}
//                         </Badge>
//                     </div>
//                     <FormField
//                         control={form.control}
//                         name="name"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>
//                                     API Name
//                                     <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                 </FormLabel>
//                                 <FormControl>
//                                     <Input
//                                         placeholder="Enter API name"
//                                         {...field}
//                                         aria-required="true"
//                                     />
//                                 </FormControl>
//                                 <FormDescription className="text-xs">
//                                     A clear, descriptive name for your API
//                                     service
//                                 </FormDescription>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="description"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>
//                                     Description
//                                     <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                 </FormLabel>
//                                 <FormControl>
//                                     <Textarea
//                                         placeholder="Describe your API service..."
//                                         className="min-h-[60px] max-h-[80px]"
//                                         {...field}
//                                         aria-required="true"
//                                     />
//                                 </FormControl>
//                                 <FormDescription className="text-xs">
//                                     Explain what your API does and why it's
//                                     useful
//                                 </FormDescription>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                         <FormField
//                             control={form.control}
//                             name="logoUrl"
//                             render={({ field }) => (
//                                 <FormItem>
//                                     <FormLabel>
//                                         API Logo
//                                         <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                     </FormLabel>
//                                     <FormControl>
//                                         <ImageUpload
//                                             onImageUploaded={(url) =>
//                                                 field.onChange(url)
//                                             }
//                                             disabled={fetchRepoFiles.isLoading}
//                                         />
//                                     </FormControl>
//                                     {field.value && (
//                                         <div className="mt-2">
//                                             <img
//                                                 src={field.value}
//                                                 alt="API logo preview"
//                                                 className="h-16 w-16 object-contain rounded border"
//                                                 onError={(e) =>
//                                                     (e.currentTarget.src =
//                                                         '/placeholder.svg')
//                                                 }
//                                             />
//                                         </div>
//                                     )}
//                                     <FormDescription className="text-xs">
//                                         Upload an image for your API's logo
//                                     </FormDescription>
//                                     <FormMessage />
//                                 </FormItem>
//                             )}
//                         />
//                         <FormField
//                             control={form.control}
//                             name="githubRepo"
//                             render={({ field }) => (
//                                 <FormItem>
//                                     <FormLabel>GitHub Repository</FormLabel>
//                                     <FormControl>
//                                         <Input
//                                             {...field}
//                                             disabled
//                                             aria-readonly="true"
//                                         />
//                                     </FormControl>
//                                     <FormDescription className="text-xs">
//                                         The GitHub repository linked to this API
//                                     </FormDescription>
//                                     <FormMessage />
//                                 </FormItem>
//                             )}
//                         />
//                     </div>
//                     <FormField
//                         control={form.control}
//                         name="categoryId"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>
//                                     Category
//                                     <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                 </FormLabel>
//                                 {categoryAction.categoriesLoading ? (
//                                     <div className="flex items-center gap-2 h-10 border rounded-md px-3">
//                                         <Loader2
//                                             className="h-4 w-4 animate-spin"
//                                             aria-hidden="true"
//                                         />
//                                         <span className="text-sm text-muted-foreground">
//                                             Loading categories...
//                                         </span>
//                                     </div>
//                                 ) : categoryAction.categoriesError ? (
//                                     <div className="flex items-center gap-2 text-destructive border border-destructive rounded-md p-2">
//                                         <AlertCircle
//                                             className="h-4 w-4"
//                                             aria-hidden="true"
//                                         />
//                                         <div>
//                                             <p className="text-sm font-medium">
//                                                 Failed to load categories
//                                             </p>
//                                             <p className="text-xs">
//                                                 {categoryAction.categoriesError
//                                                     ?.message ||
//                                                     'Please try again later'}
//                                             </p>
//                                         </div>
//                                         <Button
//                                             variant="ghost"
//                                             size="sm"
//                                             className="ml-auto"
//                                             onClick={() =>
//                                                 categoryAction.categoriesRefetch()
//                                             }
//                                             aria-label="Retry loading categories"
//                                         >
//                                             <RefreshCw className="h-4 w-4" />
//                                         </Button>
//                                     </div>
//                                 ) : categoryAction.categories.length === 0 ? (
//                                     <div className="flex items-center gap-2 h-10 border rounded-md px-3">
//                                         <span className="text-sm text-muted-foreground">
//                                             No categories available
//                                         </span>
//                                     </div>
//                                 ) : (
//                                     <Select
//                                         onValueChange={field.onChange}
//                                         value={field.value || ''}
//                                     >
//                                         <FormControl>
//                                             <SelectTrigger>
//                                                 <SelectValue placeholder="Select a category" />
//                                             </SelectTrigger>
//                                         </FormControl>
//                                         <SelectContent>
//                                             {categoryAction.categories.map(
//                                                 (category) => (
//                                                     <SelectItem
//                                                         key={category.id}
//                                                         value={category.id}
//                                                     >
//                                                         {category.name}
//                                                     </SelectItem>
//                                                 )
//                                             )}
//                                         </SelectContent>
//                                     </Select>
//                                 )}
//                                 <FormDescription className="text-xs">
//                                     Select the category that best fits your API
//                                 </FormDescription>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="tagIds"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>
//                                     Tags
//                                     <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                 </FormLabel>
//                                 {tagAction.tagsLoading ? (
//                                     <div className="flex items-center gap-2 h-10 border rounded-md px-3">
//                                         <Loader2
//                                             className="h-4 w-4 animate-spin"
//                                             aria-hidden="true"
//                                         />
//                                         <span className="text-sm text-muted-foreground">
//                                             Loading tags...
//                                         </span>
//                                     </div>
//                                 ) : tagAction.tagsIsError ? (
//                                     <div className="flex items-center gap-2 text-destructive border border-destructive rounded-md p-2">
//                                         <AlertCircle
//                                             className="h-4 w-4"
//                                             aria-hidden="true"
//                                         />
//                                         <div>
//                                             <p className="text-sm font-medium">
//                                                 Failed to load tags
//                                             </p>
//                                             <p className="text-xs">
//                                                 {tagAction.tagsError?.message ||
//                                                     'Please try again later'}
//                                             </p>
//                                         </div>
//                                         <Button
//                                             variant="ghost"
//                                             size="sm"
//                                             className="ml-auto"
//                                             onClick={() =>
//                                                 tagAction.tagsRefetch()
//                                             }
//                                             aria-label="Retry loading tags"
//                                         >
//                                             <RefreshCw className="h-4 w-4" />
//                                         </Button>
//                                     </div>
//                                 ) : tagAction.tags.length === 0 ? (
//                                     <div className="flex items-center gap-2 h-10 border rounded-md px-3">
//                                         <span className="text-sm text-muted-foreground">
//                                             No tags available
//                                         </span>
//                                     </div>
//                                 ) : (
//                                     <div className="space-y-1 max-h-[80px] overflow-y-auto border rounded-md p-2">
//                                         {tagAction.tags.map((tag) => (
//                                             <div
//                                                 key={tag.id}
//                                                 className="flex items-center space-x-2"
//                                             >
//                                                 <Checkbox
//                                                     id={tag.id}
//                                                     checked={
//                                                         field.value?.includes(
//                                                             tag.id
//                                                         ) || false
//                                                     }
//                                                     onCheckedChange={() =>
//                                                         handleTagToggle(tag.id)
//                                                     }
//                                                     aria-label={`Select tag: ${tag.tagName}`}
//                                                 />
//                                                 <label
//                                                     htmlFor={tag.id}
//                                                     className="text-sm"
//                                                 >
//                                                     {tag.tagName}
//                                                 </label>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}
//                                 <FormDescription className="text-xs">
//                                     Select tags to describe your API (at least
//                                     one required)
//                                 </FormDescription>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                 </div>

//                 {/* Branch and Files Group */}
//                 <div className="border rounded-md p-4 space-y-3">
//                     <h4 className="text-md font-medium">Repository Files</h4>
//                     <FormField
//                         control={form.control}
//                         name="dockerComposeFilePath"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>
//                                     Docker Compose File Path
//                                     <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                 </FormLabel>
//                                 <FormControl>
//                                     <Input
//                                         {...field}
//                                         placeholder="docker-compose.yml"
//                                         onChange={(e) => {
//                                             field.onChange(e.target.value);
//                                             getRepoFiles();
//                                         }}
//                                     />
//                                 </FormControl>
//                                 <FormDescription className="text-xs">
//                                     Path to the Docker Compose file in your
//                                     repository (e.g., docker-compose.yml,
//                                     config/docker-compose.yml)
//                                 </FormDescription>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="branch"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>
//                                     Branch
//                                     <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                 </FormLabel>
//                                 <Select
//                                     value={selectedBranch}
//                                     onValueChange={(value) => {
//                                         field.onChange(value);
//                                         getRepoFiles(); // Gọi lại khi branch thay đổi
//                                     }}
//                                     disabled={isLoadingBranches}
//                                 >
//                                     <FormControl>
//                                         <SelectTrigger>
//                                             <SelectValue placeholder="Select a branch" />
//                                         </SelectTrigger>
//                                     </FormControl>
//                                     <SelectContent>
//                                         {isLoadingBranches ? (
//                                             <div className="flex items-center justify-center p-2">
//                                                 <Loader2
//                                                     className="h-4 w-4 animate-spin mr-2"
//                                                     aria-hidden="true"
//                                                 />
//                                                 <span>Loading branches...</span>
//                                             </div>
//                                         ) : branches.length > 0 ? (
//                                             branches.map((branch) => (
//                                                 <SelectItem
//                                                     key={branch}
//                                                     value={branch}
//                                                 >
//                                                     {branch}
//                                                 </SelectItem>
//                                             ))
//                                         ) : (
//                                             <div className="p-2 text-sm text-muted-foreground">
//                                                 No branches found
//                                             </div>
//                                         )}
//                                     </SelectContent>
//                                 </Select>
//                                 {branchError && (
//                                     <Alert
//                                         variant="destructive"
//                                         className="mt-2"
//                                     >
//                                         <AlertCircle
//                                             className="h-4 w-4"
//                                             aria-hidden="true"
//                                         />
//                                         <AlertDescription>
//                                             {branchError}
//                                         </AlertDescription>
//                                     </Alert>
//                                 )}
//                                 <FormDescription className="text-xs">
//                                     The branch to deploy from
//                                 </FormDescription>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <Tabs defaultValue="dockerCompose" className="w-full">
//                         <TabsList className="grid w-full grid-cols-3">
//                             <TabsTrigger value="dockerCompose">
//                                 Docker Compose
//                             </TabsTrigger>
//                             <TabsTrigger value="documentation">
//                                 Documentation
//                             </TabsTrigger>
//                             <TabsTrigger value="convertedCompose">
//                                 Detected Services
//                             </TabsTrigger>
//                         </TabsList>
//                         <TabsContent value="dockerCompose">
//                             <FormField
//                                 control={form.control}
//                                 name="dockerCompose"
//                                 render={({ field }) => (
//                                     <FormItem>
//                                         <div className="flex items-center justify-between mb-1">
//                                             <FormLabel className="flex items-center gap-2">
//                                                 <FileCode
//                                                     className="h-4 w-4"
//                                                     aria-hidden="true"
//                                                 />{' '}
//                                                 {form.getValues(
//                                                     'dockerComposeFilePath'
//                                                 ) || 'docker-compose.yml'}
//                                             </FormLabel>
//                                             <div className="flex items-center gap-1">
//                                                 <Button
//                                                     type="button"
//                                                     variant="ghost"
//                                                     size="sm"
//                                                     onClick={() =>
//                                                         copyToClipboard(
//                                                             field.value || ''
//                                                         )
//                                                     }
//                                                     aria-label="Copy Docker Compose content"
//                                                 >
//                                                     <Copy className="h-4 w-4" />
//                                                 </Button>
//                                                 <Dialog>
//                                                     <DialogTrigger asChild>
//                                                         <Button
//                                                             type="button"
//                                                             variant="ghost"
//                                                             size="sm"
//                                                             aria-label="Expand Docker Compose view"
//                                                         >
//                                                             <Maximize2 className="h-4 w-4" />
//                                                         </Button>
//                                                     </DialogTrigger>
//                                                     <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
//                                                         <DialogHeader>
//                                                             <DialogTitle className="flex items-center gap-2">
//                                                                 <FileCode
//                                                                     className="h-4 w-4"
//                                                                     aria-hidden="true"
//                                                                 />{' '}
//                                                                 {form.getValues(
//                                                                     'dockerComposeFilePath'
//                                                                 ) ||
//                                                                     'docker-compose.yml'}
//                                                             </DialogTitle>
//                                                         </DialogHeader>
//                                                         <div className="flex-1 overflow-hidden">
//                                                             <Textarea
//                                                                 className="font-mono text-sm h-full min-h-[60vh]"
//                                                                 value={
//                                                                     field.value ||
//                                                                     ''
//                                                                 }
//                                                                 onChange={(e) =>
//                                                                     field.onChange(
//                                                                         e.target
//                                                                             .value
//                                                                     )
//                                                                 }
//                                                                 placeholder="No Docker Compose file found in repository"
//                                                             />
//                                                         </div>
//                                                     </DialogContent>
//                                                 </Dialog>
//                                             </div>
//                                         </div>
//                                         <FormControl>
//                                             <div
//                                                 className={`transition-all duration-300 ${
//                                                     isDockerComposeExpanded
//                                                         ? 'h-[300px]'
//                                                         : 'h-[150px]'
//                                                 }`}
//                                             >
//                                                 <Textarea
//                                                     className="font-mono text-sm h-full resize-none"
//                                                     {...field}
//                                                     placeholder="No Docker Compose file found in repository"
//                                                 />
//                                             </div>
//                                         </FormControl>
//                                         <div className="flex justify-center mt-2">
//                                             <Button
//                                                 type="button"
//                                                 variant="ghost"
//                                                 size="sm"
//                                                 onClick={() =>
//                                                     setIsDockerComposeExpanded(
//                                                         !isDockerComposeExpanded
//                                                     )
//                                                 }
//                                                 className="text-xs"
//                                             >
//                                                 {isDockerComposeExpanded ? (
//                                                     <>
//                                                         <Minimize2 className="h-3 w-3 mr-1" />{' '}
//                                                         Show Less
//                                                     </>
//                                                 ) : (
//                                                     <>
//                                                         <Maximize2 className="h-3 w-3 mr-1" />{' '}
//                                                         Show More
//                                                     </>
//                                                 )}
//                                             </Button>
//                                         </div>
//                                         <FormMessage />
//                                     </FormItem>
//                                 )}
//                             />
//                         </TabsContent>
//                         <TabsContent value="documentation">
//                             <FormField
//                                 control={form.control}
//                                 name="documentation"
//                                 render={({ field }) => (
//                                     <FormItem>
//                                         <div className="flex items-center justify-between mb-1">
//                                             <FormLabel className="flex items-center gap-2">
//                                                 <FileCode
//                                                     className="h-4 w-4"
//                                                     aria-hidden="true"
//                                                 />{' '}
//                                                 README.md
//                                             </FormLabel>
//                                             <div className="flex items-center gap-1">
//                                                 <Button
//                                                     type="button"
//                                                     variant="ghost"
//                                                     size="sm"
//                                                     onClick={() =>
//                                                         copyToClipboard(
//                                                             field.value || ''
//                                                         )
//                                                     }
//                                                     aria-label="Copy Documentation content"
//                                                 >
//                                                     <Copy className="h-4 w-4" />
//                                                 </Button>
//                                                 <Dialog>
//                                                     <DialogTrigger asChild>
//                                                         <Button
//                                                             type="button"
//                                                             variant="ghost"
//                                                             size="sm"
//                                                             aria-label="Expand Documentation view"
//                                                         >
//                                                             <Maximize2 className="h-4 w-4" />
//                                                         </Button>
//                                                     </DialogTrigger>
//                                                     <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
//                                                         <DialogHeader>
//                                                             <DialogTitle className="flex items-center gap-2">
//                                                                 <FileCode
//                                                                     className="h-4 w-4"
//                                                                     aria-hidden="true"
//                                                                 />{' '}
//                                                                 README.md
//                                                             </DialogTitle>
//                                                         </DialogHeader>
//                                                         <div className="flex-1 overflow-hidden">
//                                                             <Textarea
//                                                                 className="font-mono text-sm h-full min-h-[60vh]"
//                                                                 value={
//                                                                     field.value ||
//                                                                     ''
//                                                                 }
//                                                                 onChange={(e) =>
//                                                                     field.onChange(
//                                                                         e.target
//                                                                             .value
//                                                                     )
//                                                                 }
//                                                                 placeholder="No documentation found in repository"
//                                                             />
//                                                         </div>
//                                                     </DialogContent>
//                                                 </Dialog>
//                                             </div>
//                                         </div>
//                                         <FormControl>
//                                             <div
//                                                 className={`transition-all duration-300 ${
//                                                     isDocumentationExpanded
//                                                         ? 'h-[300px]'
//                                                         : 'h-[150px]'
//                                                 }`}
//                                             >
//                                                 <Textarea
//                                                     className="font-mono text-sm h-full resize-none"
//                                                     {...field}
//                                                     placeholder="No documentation found in repository"
//                                                 />
//                                             </div>
//                                         </FormControl>
//                                         <div className="flex justify-center mt-2">
//                                             <Button
//                                                 type="button"
//                                                 variant="ghost"
//                                                 size="sm"
//                                                 onClick={() =>
//                                                     setIsDocumentationExpanded(
//                                                         !isDocumentationExpanded
//                                                     )
//                                                 }
//                                                 className="text-xs"
//                                             >
//                                                 {isDocumentationExpanded ? (
//                                                     <>
//                                                         <Minimize2 className="h-3 w-3 mr-1" />{' '}
//                                                         Show Less
//                                                     </>
//                                                 ) : (
//                                                     <>
//                                                         <Maximize2 className="h-3 w-3 mr-1" />{' '}
//                                                         Show More
//                                                     </>
//                                                 )}
//                                             </Button>
//                                         </div>
//                                         <FormMessage />
//                                     </FormItem>
//                                 )}
//                             />
//                         </TabsContent>
//                         <TabsContent
//                             value="convertedCompose"
//                             className="max-h-[300px] overflow-y-auto"
//                         >
//                             <div className="space-y-2">
//                                 {convertedCompose.length > 0 ? (
//                                     convertedCompose.map(
//                                         (
//                                             service: ConvertedComposeItemSchemaType,
//                                             index: number
//                                         ) => (
//                                             <div
//                                                 key={index}
//                                                 className="border rounded-md p-2"
//                                             >
//                                                 <div className="flex items-center justify-between mb-1">
//                                                     <div className="flex items-center gap-2">
//                                                         <Badge
//                                                             variant={
//                                                                 service.isDatabase
//                                                                     ? 'default'
//                                                                     : 'outline'
//                                                             }
//                                                         >
//                                                             {service.isDatabase ? (
//                                                                 <>
//                                                                     <Database
//                                                                         className="h-3 w-3 mr-1"
//                                                                         aria-hidden="true"
//                                                                     />{' '}
//                                                                     <span>
//                                                                         Database
//                                                                     </span>
//                                                                 </>
//                                                             ) : (
//                                                                 <>
//                                                                     <FileCode
//                                                                         className="h-3 w-3 mr-1"
//                                                                         aria-hidden="true"
//                                                                     />{' '}
//                                                                     <span>
//                                                                         Service
//                                                                     </span>
//                                                                 </>
//                                                             )}
//                                                         </Badge>
//                                                         <h4 className="font-medium">
//                                                             {
//                                                                 service.serviceName
//                                                             }
//                                                         </h4>
//                                                     </div>
//                                                 </div>
//                                                 <Separator
//                                                     className="my-1"
//                                                     role="separator"
//                                                 />
//                                                 {service.isDatabase ? (
//                                                     <div className="bg-muted/30 rounded-md p-2 flex items-center gap-2">
//                                                         <Lock
//                                                             className="h-4 w-4 text-muted-foreground"
//                                                             aria-hidden="true"
//                                                         />
//                                                         <p className="text-sm text-muted-foreground">
//                                                             Database services do
//                                                             not require a suffix
//                                                         </p>
//                                                     </div>
//                                                 ) : (
//                                                     <FormField
//                                                         control={form.control}
//                                                         name={`convertedCompose.${index}.suffix`}
//                                                         render={({ field }) => (
//                                                             <FormItem>
//                                                                 <FormLabel>
//                                                                     Suffix
//                                                                     <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
//                                                                 </FormLabel>
//                                                                 <FormControl>
//                                                                     <div className="relative">
//                                                                         <Input
//                                                                             placeholder="Enter suffix (e.g. /api)"
//                                                                             {...field}
//                                                                             value={
//                                                                                 field.value ||
//                                                                                 ''
//                                                                             }
//                                                                             className={`${
//                                                                                 field.value &&
//                                                                                 !field.value.startsWith(
//                                                                                     '/'
//                                                                                 )
//                                                                                     ? 'border-red-500 pr-10'
//                                                                                     : field.value
//                                                                                     ? 'border-green-500 pr-10'
//                                                                                     : ''
//                                                                             }`}
//                                                                             onChange={(
//                                                                                 e
//                                                                             ) => {
//                                                                                 let value =
//                                                                                     e
//                                                                                         .target
//                                                                                         .value;
//                                                                                 if (
//                                                                                     value &&
//                                                                                     !value.startsWith(
//                                                                                         '/'
//                                                                                     ) &&
//                                                                                     !value.includes(
//                                                                                         '/'
//                                                                                     )
//                                                                                 ) {
//                                                                                     value =
//                                                                                         '/' +
//                                                                                         value;
//                                                                                 }
//                                                                                 field.onChange(
//                                                                                     value
//                                                                                 );
//                                                                             }}
//                                                                         />
//                                                                         {field.value && (
//                                                                             <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                                                                                 {field.value.startsWith(
//                                                                                     '/'
//                                                                                 ) ? (
//                                                                                     <Check className="h-4 w-4 text-green-500" />
//                                                                                 ) : (
//                                                                                     <X className="h-4 w-4 text-red-500" />
//                                                                                 )}
//                                                                             </div>
//                                                                         )}
//                                                                     </div>
//                                                                 </FormControl>
//                                                                 <FormDescription className="text-xs flex items-center gap-1">
//                                                                     <InfoIcon className="h-3 w-3" />
//                                                                     Suffix must
//                                                                     start with a
//                                                                     forward
//                                                                     slash (e.g.
//                                                                     /api,
//                                                                     /swagger/index.html)
//                                                                 </FormDescription>
//                                                                 {field.value &&
//                                                                     !field.value.startsWith(
//                                                                         '/'
//                                                                     ) && (
//                                                                         <p className="text-xs text-red-500 mt-1">
//                                                                             Suffix
//                                                                             must
//                                                                             start
//                                                                             with
//                                                                             a
//                                                                             forward
//                                                                             slash
//                                                                             (/)
//                                                                         </p>
//                                                                     )}
//                                                                 <FormMessage />
//                                                             </FormItem>
//                                                         )}
//                                                     />
//                                                 )}
//                                             </div>
//                                         )
//                                     )
//                                 ) : (
//                                     <div className="text-center py-4 border rounded-md">
//                                         <Database
//                                             className="h-6 w-6 text-muted-foreground mx-auto mb-2"
//                                             aria-hidden="true"
//                                         />
//                                         <p className="text-muted-foreground">
//                                             No services detected in Docker
//                                             Compose file
//                                         </p>
//                                     </div>
//                                 )}
//                             </div>
//                         </TabsContent>
//                     </Tabs>
//                     {fileError && (
//                         <Alert
//                             variant="destructive"
//                             className="mt-2 flex items-center"
//                             role="alert"
//                         >
//                             <AlertCircle
//                                 className="h-4 w-4"
//                                 aria-hidden="true"
//                             />
//                             <AlertDescription>{fileError}</AlertDescription>
//                         </Alert>
//                     )}
//                 </div>

//                 {/* Environment Variables Section */}
//                 <div className="border rounded-md p-4 space-y-3">
//                     <h4 className="text-md font-medium">
//                         Environment Variables
//                     </h4>
//                     <p className="text-sm text-muted-foreground">
//                         Define environment variables that your API service
//                         requires.
//                     </p>
//                     <div className="space-y-2 max-h-[80px] overflow-y-auto">
//                         {Object.entries(
//                             form.watch('environmentVariables') || {}
//                         ).map(([key, value], index) => (
//                             <div
//                                 key={index}
//                                 className="flex items-center gap-2"
//                             >
//                                 <Input
//                                     className="flex-1"
//                                     value={key}
//                                     onChange={(e) => {
//                                         const newKey = e.target.value;
//                                         const oldKey = key;
//                                         const currentEnvVars = {
//                                             ...form.getValues(
//                                                 'environmentVariables'
//                                             ),
//                                         };
//                                         delete currentEnvVars[oldKey];
//                                         currentEnvVars[newKey] = value;
//                                         form.setValue(
//                                             'environmentVariables',
//                                             currentEnvVars
//                                         );
//                                     }}
//                                     placeholder="KEY"
//                                     aria-label="Environment variable key"
//                                 />
//                                 <Input
//                                     className="flex-1"
//                                     value={value}
//                                     onChange={(e) => {
//                                         const currentEnvVars = {
//                                             ...form.getValues(
//                                                 'environmentVariables'
//                                             ),
//                                         };
//                                         currentEnvVars[key] = e.target.value;
//                                         form.setValue(
//                                             'environmentVariables',
//                                             currentEnvVars
//                                         );
//                                     }}
//                                     placeholder="VALUE"
//                                     aria-label="Environment variable value"
//                                 />
//                                 <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     type="button"
//                                     onClick={() => {
//                                         const currentEnvVars = {
//                                             ...form.getValues(
//                                                 'environmentVariables'
//                                             ),
//                                         };
//                                         delete currentEnvVars[key];
//                                         form.setValue(
//                                             'environmentVariables',
//                                             currentEnvVars
//                                         );
//                                     }}
//                                     aria-label={`Remove environment variable ${key}`}
//                                 >
//                                     <X className="h-4 w-4" aria-hidden="true" />
//                                 </Button>
//                             </div>
//                         ))}
//                         <Button
//                             type="button"
//                             variant="outline"
//                             size="sm"
//                             className="mt-2"
//                             onClick={() => {
//                                 const currentEnvVars = {
//                                     ...form.getValues('environmentVariables'),
//                                 };
//                                 let newKey = 'NEW_VAR';
//                                 let counter = 1;
//                                 while (currentEnvVars[newKey]) {
//                                     newKey = `NEW_VAR_${counter}`;
//                                     counter++;
//                                 }
//                                 currentEnvVars[newKey] = '';
//                                 form.setValue(
//                                     'environmentVariables',
//                                     currentEnvVars
//                                 );
//                             }}
//                             aria-label="Add new environment variable"
//                         >
//                             <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
//                             Add Environment Variable
//                         </Button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
