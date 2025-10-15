import React from 'react';
import {
    Line,
    LineChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Legend,
} from 'recharts';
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

interface APIGrowthData {
    month: string;
    [key: string]: number | string;
}

interface APIGrowthChartProps {
    data: APIGrowthData[];
}

export const APIGrowthChart: React.FC<APIGrowthChartProps> = ({ data }) => {
    const apis = Object.keys(data[0]).filter((key) => key !== 'month');

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>API Growth Trends</CardTitle>
                <CardDescription>
                    Monthly API calls for top 3 APIs over the last 6 months
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={{
                        [apis[0]]: {
                            label: apis[0],
                            color: 'hsl(var(--primary))',
                        },
                        [apis[1]]: {
                            label: apis[1],
                            color: 'hsl(var(--secondary))',
                        },
                        [apis[2]]: {
                            label: apis[2],
                            color: 'hsl(var(--accent))',
                        },
                    }}
                    className="h-[300px]"
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <XAxis
                                dataKey="month"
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
                                tickFormatter={(value) => `${value / 1000000}M`}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Legend />
                            {apis.map((api) => (
                                <Line
                                    key={api}
                                    type="monotone"
                                    dataKey={api}
                                    strokeWidth={2}
                                    dot={false}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    );
};
