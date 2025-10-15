import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { NodeTierSelection } from '@/components/marketplace/node-tier-selector';

interface NodeTierDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    apiId: string;
    apiName: string;
}

export function NodeTierDialog({
    open,
    onOpenChange,
    apiId,
    apiName,
}: NodeTierDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Install {apiName}</DialogTitle>
                    <DialogDescription>
                        Select a node tier and billing interval to deploy this
                        API.
                    </DialogDescription>
                </DialogHeader>
                <NodeTierSelection
                    apiId={apiId}
                    onClose={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}
