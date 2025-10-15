import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { ArrowLeft, PlayCircle, Copy, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

import { useApiDetail, useCategories, useTags } from "@/hooks/use-api";
import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { toast } from "@/hooks/use-toast";

import { TryApiButton } from "@/components/api-detail/try-api-button";
import { ApiError } from "@/components/api-detail/api-error";
import { ApiLoading } from "@/components/api-detail/api-loading";
import { ApiHeader } from "@/components/api-detail/api-header";
import { ApiTabs } from "@/components/api-detail/api-tabs";
import { ApiActions } from "@/components/api-detail/api-action";
import { ApiDetailsCard } from "@/components/api-detail/api-detail-card";
import { NodeTierDialog } from "@/components/api-detail/node-tier-dialog";

export default function ApiDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state } = useAuth();
  const { isAuthenticated } = state;
  const [openNodeTierDialog, setOpenNodeTierDialog] = useState(false);
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

  const handleInstallClick = () => {
    if (!isAuthenticated) {
      // Redirect to login page with return URL
      navigate("/signin", {
        state: { redirect: window.location.pathname },
      });
      return;
    }
    setOpenNodeTierDialog(true);
  };

  const handleTryApi = (subdomain: string) => {
    window.open(`https://${subdomain}`, "_blank");
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(text);
    toast({
      title: "Copied to clipboard",
      description: "The endpoint URL has been copied to your clipboard.",
    });
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  const apiDetailQuery = useApiDetail(id);
  const {
    data,
    error,
    isLoading: apiLoading,
    refetch,
    isFetching,
  } = apiDetailQuery;
  const { getCategoryName, categoriesError, categoriesLoading } =
    useCategories();
  const { getTagName, tagsError, tagsLoading } = useTags();

  const isLoading = apiLoading || categoriesLoading || tagsLoading;
  if (isLoading || isFetching) {
    return <ApiLoading />;
  }

  if (error || categoriesError || tagsError || !data) {
    return <ApiError refetch={refetch} />;
  }

  const renderTryApiButton = (
    className?: string,
    variant: "default" | "outline" | "secondary" = "outline",
    size: "default" | "sm" | "lg" = "default"
  ) => {
    return (
      <TryApiButton
        subdomains={data?.subdomains || []}
        handleTryApi={handleTryApi}
        className={className}
        variant={variant}
        size={size}
      />
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="container mx-auto px-4 mt-20 max-w-7xl">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(-1)}
          className="mb-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <ApiHeader
              data={data}
              getCategoryName={getCategoryName}
              getTagName={getTagName}
            />
            <ApiActions
              handleInstallClick={handleInstallClick}
              renderTryApiButton={renderTryApiButton}
            />
            <Separator className="my-8" />
            <ApiTabs data={data} apiId={id || ""} />
          </div>
          <div>
            <ApiDetailsCard data={data} getCategoryName={getCategoryName} />

            {data.subdomains && data.subdomains.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>API Endpoints</CardTitle>
                  <CardDescription>
                    Try any of the available endpoints
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {data.subdomains.map((subdomain: string, index: number) => (
                    <div key={index} className="rounded-md border p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">
                          Endpoint {index + 1}
                        </span>
                      </div>
                      <div className="bg-muted rounded-md p-2 mb-3 flex items-center justify-between overflow-x-auto">
                        <code className="text-xs whitespace-nowrap">
                          https://{subdomain}
                        </code>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 ml-1"
                          onClick={() =>
                            copyToClipboard(`https://${subdomain}`)
                          }
                        >
                          {copiedEndpoint === `https://${subdomain}` ? (
                            <CheckCircle2 className="h-3 w-3 text-green-500" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </Button>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="w-full"
                        onClick={() => handleTryApi(subdomain)}
                      >
                        <PlayCircle className="h-4 w-4 mr-2" />
                        Try API
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
            {/* <QuickActionsCard
              handleInstallClick={handleInstallClick}
              renderTryApiButton={renderTryApiButton}
              subdomains={data.subdomains || []}
            /> */}
          </div>
        </div>
      </div>
      <NodeTierDialog
        open={openNodeTierDialog}
        onOpenChange={setOpenNodeTierDialog}
        apiId={id || ""}
        apiName={data.name}
      />
    </div>
  );
}
