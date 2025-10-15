import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ApiDetailErrorStateProps {
  error: Error | null;
  onRetry: () => void;
}

export const ApiDetailErrorState = ({
  error,
  onRetry,
}: ApiDetailErrorStateProps) => {
  const navigate = useNavigate();
  return (
    <div className="container mx-auto py-8 mt-20 space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back
      </Button>

      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error?.message ||
            "API not found. It may have been deleted or you don't have permission to view it."}
        </AlertDescription>
      </Alert>

      <div className="flex justify-center">
        <Button onClick={onRetry}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Retry
        </Button>
      </div>
    </div>
  );
};
