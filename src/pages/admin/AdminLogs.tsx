import { useState } from 'react';

import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const initialLogs = [
    {
        id: 1,
        timestamp: '2023-06-15 10:30:15',
        level: 'INFO',
        message: 'User johndoe logged in successfully',
    },
    {
        id: 2,
        timestamp: '2023-06-15 10:31:22',
        level: 'ERROR',
        message: 'Failed to process payment for user janedoe',
    },
    {
        id: 3,
        timestamp: '2023-06-15 10:32:45',
        level: 'WARNING',
        message: 'High CPU usage detected',
    },
    {
        id: 4,
        timestamp: '2023-06-15 10:33:10',
        level: 'INFO',
        message: 'New API key generated for client XYZ Corp',
    },
    {
        id: 5,
        timestamp: '2023-06-15 10:34:30',
        level: 'ERROR',
        message: 'Database connection timeout',
    },
];

export default function LogsPage() {
    const [logs] = useState(initialLogs);
    const [search, setSearch] = useState('');
    const [levelFilter, setLevelFilter] = useState('ALL');

    const filteredLogs = logs.filter(
        (log) =>
            log.message.toLowerCase().includes(search.toLowerCase()) &&
            (levelFilter === 'ALL' || log.level === levelFilter)
    );

    return (
        <>
            <h1 className="text-2xl font-bold mb-4">System Logs</h1>
            <div className="flex gap-4 mb-4">
                <Input
                    className="flex-grow"
                    placeholder="Search logs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by level" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All Levels</SelectItem>
                        <SelectItem value="INFO">Info</SelectItem>
                        <SelectItem value="WARNING">Warning</SelectItem>
                        <SelectItem value="ERROR">Error</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>Level</TableHead>
                        <TableHead>Message</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredLogs.map((log) => (
                        <TableRow key={log.id}>
                            <TableCell>{log.timestamp}</TableCell>
                            <TableCell>
                                <span
                                    className={`px-2 py-1 rounded-full text-xs font-semibold
                  ${
                      log.level === 'INFO'
                          ? 'bg-blue-100 text-blue-800'
                          : log.level === 'WARNING'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                  }`}
                                >
                                    {log.level}
                                </span>
                            </TableCell>
                            <TableCell>{log.message}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    );
}
