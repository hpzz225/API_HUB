import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import type { ApiSchemaType } from '@/validation/apiSchema';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

interface ApiSelectDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    apis: ApiSchemaType[];
    isLoading: boolean;
    selectedApiId: string | null;
    setSelectedApiId: (id: string | null) => void;
    isPurchasing: boolean;
    onContinue: () => void;
}

export const ApiSelectDialog = ({
    open,
    onOpenChange,
    apis,
    isLoading,
    selectedApiId,
    setSelectedApiId,
    isPurchasing,
    onContinue,
}: ApiSelectDialogProps) => {
    const navigate = useNavigate();

    // Kiểm tra và đặt lại selectedApiId nếu không hợp lệ
    useEffect(() => {
        if (open && apis.length > 0 && selectedApiId) {
            const isValidApi = apis.some((api) => api.id === selectedApiId);
            if (!isValidApi) {
                setSelectedApiId(null); // Đặt lại nếu selectedApiId không khớp
            }
        }
    }, [open, apis, selectedApiId, setSelectedApiId]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Select an API</DialogTitle>
                    <DialogDescription>
                        Choose the API to associate with this provider node.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    {isLoading ? (
                        <div className="flex justify-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : apis.length > 0 ? (
                        <ScrollArea className="h-[300px] pr-4">
                            <RadioGroup
                                value={selectedApiId || ''}
                                onValueChange={setSelectedApiId}
                                className="space-y-3"
                            >
                                {apis.map((api) => (
                                    <div
                                        key={api.id}
                                        className="flex items-center space-x-2"
                                    >
                                        <RadioGroupItem
                                            value={api.id}
                                            id={`api-${api.id}`}
                                        />
                                        <Label
                                            htmlFor={`api-${api.id}`}
                                            className={`flex items-center gap-3 p-3 border rounded-md w-full cursor-pointer hover:bg-muted ${
                                                selectedApiId === api.id
                                                    ? 'bg-blue-50 border-blue-500'
                                                    : ''
                                            }`}
                                        >
                                            <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center overflow-hidden">
                                                {api.logoUrl ? (
                                                    <img
                                                        src={
                                                            api.logoUrl ||
                                                            '/placeholder.svg'
                                                        }
                                                        alt={api.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="font-medium text-primary">
                                                        {api.name
                                                            .substring(0, 2)
                                                            .toUpperCase()}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium">
                                                    {api.name}
                                                </p>
                                                <p className="text-sm text-muted-foreground line-clamp-1">
                                                    {api.description ||
                                                        'No description'}
                                                </p>
                                            </div>
                                            <Badge
                                                variant="outline"
                                                className="ml-auto"
                                            >
                                                {api.state}
                                            </Badge>
                                        </Label>
                                    </div>
                                ))}
                            </RadioGroup>
                        </ScrollArea>
                    ) : (
                        <div className="text-center py-8 border rounded-md bg-muted/50">
                            <p className="text-muted-foreground">
                                You have no published APIs
                            </p>
                            <Button
                                variant="link"
                                className="mt-2"
                                onClick={() => {
                                    onOpenChange(false);
                                    navigate('/apis/new');
                                }}
                            >
                                Create New API
                            </Button>
                        </div>
                    )}
                </div>
                <DialogFooter className="flex flex-col sm:flex-row gap-2">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isPurchasing}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={onContinue}
                        disabled={!selectedApiId || isPurchasing}
                    >
                        {isPurchasing ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : null}
                        Continue
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
