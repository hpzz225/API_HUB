import React from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';

interface APIData {
    name: string;
    calls: number;
}

interface APIPopularityChartProps {
    data: APIData[];
}

export const APIPopularityChart: React.FC<APIPopularityChartProps> = ({
    data,
}) => {
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Top Popular APIs</CardTitle>
                <CardDescription>
                    Based on the number of API calls in the last 30 days
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={{
                        calls: {
                            label: 'API Calls',
                            color: 'hsl(var(--primary))',
                        },
                    }}
                    className="h-[300px]"
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis
                                dataKey="name"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value / 1000}k`}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar
                                dataKey="calls"
                                fill="hsl(var(--primary))"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    );
};
