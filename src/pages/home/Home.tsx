'use client';

import type React from 'react';
import { useState, useEffect } from 'react';
import HeroBanner from '@/components/home/HeroBanner';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { RecentArticles } from '@/components/home/RecentArticles';
import {
    ArrowUpRight,
    Database,
    Server,
    Users,
    TrendingUp,
    Star,
} from 'lucide-react';

interface TopApi {
    apiId: string;
    apiName: string;
    requestCount: number;
}

interface MetricsData {
    totalApis: number;
    totalRequestsLast30Days: number;
    totalDeployments: number;
    totalProviders: number;
    topApis: TopApi[];
}

interface MetricCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    featured?: boolean;
}

interface TopApiCardProps {
    api: TopApi;
    rank: number;
}

const Home = () => {
    const [metrics, setMetrics] = useState<MetricsData>({
        totalApis: 0,
        totalRequestsLast30Days: 0,
        totalDeployments: 0,
        totalProviders: 0,
        topApis: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMetrics = async () => {
            try {
                setLoading(true);
                const response = await fetch(
                    'https://apihub-official.duckdns.org/api/statistics/public-metrics'
                );
                const result = await response.json();

                if (result.success) {
                    setMetrics(result.data);
                } else {
                    throw new Error(
                        result.message || 'Failed to fetch metrics'
                    );
                }
            } catch (err) {
                console.error('Error fetching metrics:', err);
                const errorMessage =
                    err instanceof Error
                        ? err.message
                        : 'An unknown error occurred';
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        };

        fetchMetrics();
    }, []);

    return (
        <main className="bg-background min-h-screen">
            <HeroBanner />

            {/* Platform Metrics Section */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl text-center font-bold mb-6">
                        Our Platform
                    </h2>
                    <p className="text-center text-lg max-w-2xl mb-12 mx-auto">
                        Discover the growing impact of our API ecosystem. These
                        metrics showcase our platform's reach and the vibrant
                        community powering innovation.
                    </p>

                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center text-gray-800 p-4 bg-gray-100 border border-gray-300">
                            {error}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <MetricCard
                                title="Total APIs"
                                value={metrics.totalApis}
                                icon={<Database className="h-8 w-8" />}
                            />
                            <MetricCard
                                title="API Requests (30d)"
                                value={metrics.totalRequestsLast30Days.toLocaleString()}
                                icon={<ArrowUpRight className="h-8 w-8" />}
                                featured={true}
                            />
                            <MetricCard
                                title="Total Deployments"
                                value={metrics.totalDeployments}
                                icon={<Server className="h-8 w-8" />}
                            />
                            <MetricCard
                                title="API Providers"
                                value={metrics.totalProviders}
                                icon={<Users className="h-8 w-8" />}
                            />
                        </div>
                    )}
                </div>
            </section>

            {/* Top APIs Section */}
            <section className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl text-center font-bold mb-6">
                        Top Performing APIs
                    </h2>
                    <p className="text-center text-lg max-w-2xl mb-12 mx-auto">
                        Discover the most popular APIs on our platform based on
                        recent usage and community engagement.
                    </p>

                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center text-gray-800 p-4 bg-gray-100 border border-gray-300">
                            {error}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            {metrics.topApis.map((api, index) => (
                                <TopApiCard
                                    key={api.apiId}
                                    api={api}
                                    rank={index + 1}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Provider section */}
            <section className="bg-black text-white py-12">
                <div className="container text-center mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4">
                        Publish your useful API now
                    </h2>
                    <p className="text-lg mb-6">
                        Join our platform of API enthusiasts and share your
                        knowledge with the world.
                    </p>
                    <Link to="/provider/new">
                        <Button className="bg-white text-black text-lg hover:bg-gray-200 px-8 py-6">
                            Get Started
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Recent Articles Section */}
            <section className="bg-white py-16">
                <div className="mx-auto px-4 ">
                    <h2 className="text-3xl text-center font-bold mb-10">
                        Recommended Reads Our Latest News
                    </h2>
                    <RecentArticles />
                </div>
            </section>
        </main>
    );
};

// Flat Style Metric Card Component
const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    icon,
    featured = false,
}) => {
    return (
        <div
            className={`
        ${
            featured
                ? 'bg-black text-white border-2 border-black'
                : 'bg-white text-black border border-gray-300'
        }
        p-6 transition-colors duration-200 hover:${
            featured ? 'bg-gray-800' : 'bg-gray-50'
        }
      `}
        >
            <div className="flex justify-between items-center mb-4">
                <h3
                    className={`text-sm font-medium uppercase tracking-wide ${
                        featured ? 'text-gray-300' : 'text-gray-600'
                    }`}
                >
                    {title}
                </h3>
                <div className={`${featured ? 'text-white' : 'text-gray-700'}`}>
                    {icon}
                </div>
            </div>

            <div className="mb-4">
                <p className="text-3xl font-bold">{value}</p>
            </div>

            <div
                className={`w-full h-1 ${
                    featured ? 'bg-gray-700' : 'bg-gray-200'
                }`}
            >
                <div
                    className={`h-1 ${featured ? 'bg-white' : 'bg-black'}`}
                    style={{ width: '70%' }}
                ></div>
            </div>
        </div>
    );
};

// Top API Card Component
const TopApiCard: React.FC<TopApiCardProps> = ({ api, rank }) => {
    const isFirst = rank === 1;

    return (
        <Link to={`/marketplace/${api.apiId}`} className="relative z-10">
            <div
                className={`
          ${
              isFirst
                  ? 'bg-black text-white border-2 border-black'
                  : 'bg-white text-black border border-gray-300'
          }
          p-6 transition-colors duration-200 hover:${
              isFirst ? 'bg-gray-800' : 'bg-gray-50'
          }
          cursor-pointer
        `}
            >
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <span
                            className={`text-2xl font-bold ${
                                isFirst ? 'text-white' : 'text-gray-600'
                            }`}
                        >
                            #{rank}
                        </span>
                        {isFirst && (
                            <Star className="h-5 w-5 text-white fill-current" />
                        )}
                    </div>
                    <div
                        className={`${
                            isFirst ? 'text-white' : 'text-gray-700'
                        }`}
                    >
                        <TrendingUp className="h-6 w-6" />
                    </div>
                </div>

                <div className="mb-4">
                    <h3 className="text-lg font-bold mb-2 line-clamp-2">
                        {api.apiName}
                    </h3>
                    <p
                        className={`text-sm ${
                            isFirst ? 'text-gray-300' : 'text-gray-600'
                        }`}
                    >
                        {api.requestCount.toLocaleString()} requests
                    </p>
                </div>

                <div
                    className={`w-full h-1 ${
                        isFirst ? 'bg-gray-700' : 'bg-gray-200'
                    }`}
                >
                    <div
                        className={`h-1 ${isFirst ? 'bg-white' : 'bg-black'}`}
                        style={{
                            width: `${Math.min(
                                100,
                                (api.requestCount / 50) * 100
                            )}%`,
                        }}
                    ></div>
                </div>
            </div>
        </Link>
    );
};

export default Home;
