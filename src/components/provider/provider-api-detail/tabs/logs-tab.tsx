import { Card, CardContent } from '@/components/ui/card';

import { ApiSchemaType } from '@/validation/apiSchema';
import { ApiStatusBadge } from '@/components/customs/api-status-badge';
import { ApiStatusIcon } from '@/components/customs/api-status-icon';
import { getApiStatusCardStyles } from '@/utils/help';

interface LogsTabProps {
    data: ApiSchemaType;
}

export const LogsTab = ({ data }: LogsTabProps) => {
    return (
        <>
            <div className="space-y-4">
                <h3 className="text-lg font-medium">Status Information</h3>
                <Card
                    className={`border ${getApiStatusCardStyles(data.state)}`}
                >
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-4">
                            <ApiStatusIcon status={data.state} />
                            <div>
                                <div className="font-medium">
                                    Status:{' '}
                                    <ApiStatusBadge status={data.state} />
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    Last updated:{' '}
                                    {new Date(data.updatedAt).toLocaleString()}
                                </div>
                            </div>
                        </div>

                        {data.approvalNotes && (
                            <div className="mt-4">
                                <div className="font-medium mb-2">
                                    Approval Notes:
                                </div>
                                <div className="bg-background p-3 rounded-md text-sm whitespace-pre-wrap">
                                    {data.approvalNotes}
                                </div>
                            </div>
                        )}

                        <div className="mt-4 grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-sm font-medium">
                                    Submitted At
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {new Date(
                                        data.submittedAt
                                    ).toLocaleString()}
                                </div>
                            </div>
                            <div>
                                <div className="text-sm font-medium">
                                    Created At
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {new Date(data.createdAt).toLocaleString()}
                                </div>
                            </div>
                            {data.assignedStaff && (
                                <div>
                                    <div className="text-sm font-medium">
                                        Assigned Staff
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        {data.assignedStaff}
                                    </div>
                                </div>
                            )}
                            <div>
                                <div className="text-sm font-medium">
                                    Is Deleted
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {data.isDeleted ? 'Yes' : 'No'}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
};
