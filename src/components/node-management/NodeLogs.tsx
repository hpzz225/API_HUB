// import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { FileText, Download, Filter } from 'lucide-react';
// import {
//     Table,
//     TableBody,
//     TableCell,
//     TableHead,
//     TableHeader,
//     TableRow,
// } from '@/components/ui/table';
// import { LogEntry } from '@/types';
// import { ScrollArea } from '../ui/scroll-area';

// interface NodeLogsProps {
//     logs: LogEntry[];
// }

// export function NodeLogs({ logs }: NodeLogsProps) {
//     // Format timestamp for logs
//     const formatTimestamp = (timestamp: string) => {
//         const date = new Date(timestamp);
//         return new Intl.DateTimeFormat('en-US', {
//             hour: '2-digit',
//             minute: '2-digit',
//             second: '2-digit',
//         }).format(date);
//     };

//     // Get badge for log level
//     const getLogLevelBadge = (level: string) => {
//         switch (level.toLowerCase()) {
//             case 'info':
//                 return (
//                     <Badge className="bg-blue-100 text-blue-800">INFO</Badge>
//                 );
//             case 'warn':
//                 return (
//                     <Badge className="bg-yellow-100 text-yellow-800">
//                         WARN
//                     </Badge>
//                 );
//             case 'error':
//                 return <Badge className="bg-red-100 text-red-800">ERROR</Badge>;
//             case 'debug':
//                 return (
//                     <Badge className="bg-gray-100 text-gray-800">DEBUG</Badge>
//                 );
//             default:
//                 return <Badge variant="outline">{level}</Badge>;
//         }
//     };

//     return (
//         <div className="space-y-6">
//             <Card className="h-[400px] overflow-hidden">
//                 <CardHeader className="pb-2">
//                     <div className="flex justify-between items-center">
//                         <CardTitle className="text-lg flex items-center">
//                             <FileText className="h-5 w-5 mr-2 text-gray-500" />
//                             Node Logs
//                         </CardTitle>
//                         <div className="flex gap-2">
//                             <Button variant="outline" size="sm">
//                                 <Download className="h-4 w-4 mr-2" />
//                                 Export Logs
//                             </Button>
//                             <Button variant="outline" size="sm">
//                                 <Filter className="h-4 w-4 mr-2" />
//                                 Filter
//                             </Button>
//                         </div>
//                     </div>
//                 </CardHeader>
//                 <ScrollArea className="h-[300px]">
//                     <CardContent>
//                         <div className="rounded-md border overflow-hidden">
//                             <Table>
//                                 <TableHeader>
//                                     <TableRow>
//                                         <TableHead className="w-[100px]">
//                                             Time
//                                         </TableHead>
//                                         <TableHead className="w-[100px]">
//                                             Level
//                                         </TableHead>
//                                         <TableHead>Message</TableHead>
//                                         <TableHead className="w-[150px]">
//                                             Service
//                                         </TableHead>
//                                     </TableRow>
//                                 </TableHeader>
//                                 <TableBody>
//                                     {logs.map((log, index) => (
//                                         <TableRow key={index}>
//                                             <TableCell className="font-mono text-xs">
//                                                 {formatTimestamp(log.timestamp)}
//                                             </TableCell>
//                                             <TableCell>
//                                                 {getLogLevelBadge(log.level)}
//                                             </TableCell>
//                                             <TableCell className="font-mono text-xs">
//                                                 {log.message}
//                                             </TableCell>
//                                             <TableCell>
//                                                 <Badge variant="outline">
//                                                     {log.service}
//                                                 </Badge>
//                                             </TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </TableBody>
//                             </Table>
//                         </div>
//                     </CardContent>
//                 </ScrollArea>
//             </Card>

//             <div className="flex justify-center">
//                 <Button variant="outline">Load More Logs</Button>
//             </div>
//         </div>
//     );
// }
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Filter } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { LogEntry } from '@/types';
import { ScrollArea } from '../ui/scroll-area';

interface NodeLogsProps {
    logs: LogEntry[];
}

export function NodeLogs({ logs }: NodeLogsProps) {
    // Format timestamp for logs
    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        return new Intl.DateTimeFormat('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        }).format(date);
    };

    // Get badge for log level
    const getLogLevelBadge = (level: string) => {
        switch (level.toLowerCase()) {
            case 'info':
                return (
                    <Badge className="bg-blue-100 text-blue-800">INFO</Badge>
                );
            case 'warn':
                return (
                    <Badge className="bg-yellow-100 text-yellow-800">
                        WARN
                    </Badge>
                );
            case 'error':
                return <Badge className="bg-red-100 text-red-800">ERROR</Badge>;
            case 'debug':
                return (
                    <Badge className="bg-gray-100 text-gray-800">DEBUG</Badge>
                );
            default:
                return <Badge variant="outline">{level}</Badge>;
        }
    };

    // Tính số lượng pod từ logs
    const uniquePods = [...new Set(logs.map((log) => log.service))];

    return (
        <div className="space-y-6">
            <Card className="h-[400px] overflow-hidden">
                <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-lg flex items-center">
                            <FileText className="h-5 w-5 mr-2 text-gray-500" />
                            Node Logs
                            <Badge variant="outline" className="ml-2">
                                {uniquePods.length} Pods, {logs.length} Entries
                            </Badge>
                        </CardTitle>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    // Logic export logs (ví dụ: tải file txt)
                                    const logText = logs
                                        .map(
                                            (log) =>
                                                `[${formatTimestamp(
                                                    log.timestamp
                                                )}] [${log.level}] ${
                                                    log.service
                                                }: ${log.message}`
                                        )
                                        .join('\n');
                                    const blob = new Blob([logText], {
                                        type: 'text/plain',
                                    });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = 'node_logs.txt';
                                    a.click();
                                    URL.revokeObjectURL(url);
                                }}
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Export Logs
                            </Button>
                            <Button variant="outline" size="sm" disabled>
                                <Filter className="h-4 w-4 mr-2" />
                                Filter (Coming Soon)
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <ScrollArea className="h-[300px]">
                    <CardContent>
                        <div className="rounded-md border overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[100px]">
                                            Time
                                        </TableHead>
                                        <TableHead className="w-[100px]">
                                            Level
                                        </TableHead>
                                        <TableHead>Message</TableHead>
                                        <TableHead className="w-[150px]">
                                            Service
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {logs.length > 0 ? (
                                        logs.map((log, index) => (
                                            <TableRow
                                                key={index}
                                                className="hover:bg-gray-50"
                                            >
                                                <TableCell className="font-mono text-xs">
                                                    {formatTimestamp(
                                                        log.timestamp
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    {getLogLevelBadge(
                                                        log.level
                                                    )}
                                                </TableCell>
                                                <TableCell className="font-mono text-xs">
                                                    <pre className="whitespace-pre-wrap break-words">
                                                        {log.message}
                                                    </pre>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">
                                                        {log.service}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell
                                                colSpan={4}
                                                className="text-center text-gray-500"
                                            >
                                                No logs available
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </ScrollArea>
            </Card>

            <div className="flex justify-center">
                <Button variant="outline" disabled>
                    Load More Logs (Coming Soon)
                </Button>
            </div>
        </div>
    );
}
