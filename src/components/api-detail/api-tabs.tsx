import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DocumentViewer } from "@/components/customs/document-viewer";
import { NodeTierSelection } from "@/components/marketplace/node-tier-selector";
// import { ApiEndpoints } from './api-endpoints';
import { ApiDetailSchemaType } from "@/validation/apiSchema";

interface ApiTabsProps {
  data: ApiDetailSchemaType;
  apiId: string;
}

export function ApiTabs({ data, apiId }: ApiTabsProps) {
  return (
    <Tabs defaultValue="overview" className="mb-8">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="documentation">Documentation</TabsTrigger>
        <TabsTrigger value="pricing">Pricing</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-4 space-y-6">
        <div className="rounded-lg border p-4">
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p className="text-muted-foreground">
            {data.description && data.description.trim() !== ""
              ? data.description
              : "No description provided for this API."}
          </p>
        </div>
        {/* {data.subdomains && data.subdomains.length > 0 && (
                    <ApiEndpoints
                        subdomains={data.subdomains}
                        handleTryApi={(subdomain) =>
                            window.open(`https://${subdomain}`, '_blank')
                        }
                        copyToClipboard={(text) => {
                            navigator.clipboard.writeText(text);
                            toast({
                                title: 'Copied to clipboard',
                                description:
                                    'The endpoint URL has been copied to your clipboard.',
                            });
                        }}
                        copiedEndpoint={null}
                    />
                )} */}
      </TabsContent>
      <TabsContent value="documentation" className="mt-4">
        <div className="rounded-lg border p-4">
          <h2 className="text-xl font-semibold mb-4">API Documentation</h2>
          {data.documentation ? (
            <DocumentViewer content={data.documentation} />
          ) : (
            <p className="text-muted-foreground">
              No documentation provided for this API.
            </p>
          )}
        </div>
      </TabsContent>
      <TabsContent value="pricing" className="mt-4">
        <div className="rounded-lg border p-4">
          <h2 className="text-xl font-semibold mb-4">Node Tier Options</h2>
          <p className="mb-4 text-muted-foreground">
            To use this API, you'll need to select a node tier with appropriate
            resources.
          </p>
          <NodeTierSelection apiId={apiId} />
        </div>
      </TabsContent>
    </Tabs>
  );
}
