import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, BarChart } from 'lucide-react';

const featuredApis = [
    {
        title: 'Authentication API',
        description: 'Secure user authentication and authorization.',
        icon: Shield,
        badge: 'Popular',
    },
    {
        title: 'Payments API',
        description: 'Process payments securely and efficiently.',
        icon: Zap,
        badge: 'New',
    },
    {
        title: 'Analytics API',
        description: 'Gain insights with powerful data analytics.',
        icon: BarChart,
        badge: null,
    },
];

export function FeaturedAPIs() {
    return (
        <section className="bg-white py-24">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl text-center font-bold mb-12">
                    Featured APIs
                </h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {featuredApis.map((api, index) => (
                        <Card key={index}>
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <api.icon className="h-8 text-primary w-8" />
                                    {api.badge && <Badge>{api.badge}</Badge>}
                                </div>
                                <CardTitle className="mt-4">
                                    {api.title}
                                </CardTitle>
                                <CardDescription>
                                    {api.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <a
                                    href="#"
                                    className="text-primary hover:underline inline-flex items-center"
                                >
                                    Learn more{' '}
                                    <ArrowRight className="h-4 w-4 ml-2" />
                                </a>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
