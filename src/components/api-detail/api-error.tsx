import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface ApiErrorProps {
  refetch: () => void;
}

export function ApiError({ refetch }: ApiErrorProps) {
  const navigate = useNavigate();
  return (
    <div className="container mx-auto px-4 py-16 mt-20 text-center">
      <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-2">Failed to load API</h2>
      <p className="text-muted-foreground mb-6">
        An unexpected error occurred. Please try again later.
      </p>
      <div className="flex justify-center gap-4">
        <Button onClick={refetch}>Try Again</Button>
        <Button variant="outline" onClick={() => navigate("/marketplace")}>
          Back
        </Button>
      </div>
    </div>
  );
}
