// import {
//     Card,
//     CardContent,
//     CardFooter,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { ArrowRight } from 'lucide-react';
// import { Link } from 'react-router-dom';

// interface Article {
//     title: string;
//     description: string;
//     link: string;
// }

// interface RecentArticlesProps {
//     articles?: Article[];
// }

// export default function RecentArticles({ articles }: RecentArticlesProps) {
//     const defaultArticles: Article[] = [
//         {
//             title: 'How to Choose the Right API for Your Project',
//             description:
//                 'Learn how to evaluate and integrate APIs effectively.',
//             link: '#',
//         },
//         {
//             title: 'Top 5 APIs for E-commerce Businesses in 2025',
//             description:
//                 'Discover APIs that can supercharge your online store.',
//             link: '#',
//         },
//         {
//             title: 'The Future of API Integrations',
//             description: 'Explore trends and predictions for API technologies.',
//             link: '#',
//         },
//     ];

//     const displayArticles = articles || defaultArticles;

//     return (
//         <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//             {displayArticles.map((article, index) => (
//                 <Card
//                     key={index}
//                     className="flex flex-col h-full hover:shadow-md transition-all"
//                 >
//                     <CardHeader>
//                         <CardTitle className="text-xl line-clamp-2">
//                             {article.title}
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent className="flex-grow">
//                         <p className="text-muted-foreground line-clamp-3">
//                             {article.description}
//                         </p>
//                     </CardContent>
//                     <CardFooter className="mt-auto pt-4">
//                         <Link to={article.link} className="w-full">
//                             <Button className="w-full group">
//                                 Read More
//                                 <ArrowRight className="h-4 w-4 group-hover:translate-x-1 ml-2 transition-transform" />
//                             </Button>
//                         </Link>
//                     </CardFooter>
//                 </Card>
//             ))}
//         </div>
//     );
// }
