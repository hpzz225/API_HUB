import { ApiStatusIcon } from "@/components/customs/api-status-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { formatDateTime } from "@/lib/utils";

import { ApiSchemaType } from "@/validation/apiSchema";
import { AlertCircle, Info } from "lucide-react";

interface ApiCardProps {
  data: ApiSchemaType;
  getCategoryName: (category: string) => string;
  getTagName: (tag: string) => string;
}

export const ApiCard = ({ data }: ApiCardProps) => {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>API Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 mb-4">
            {/* {getApiStatusIcon(data.state)} */}
            <ApiStatusIcon status={data.state} />
            <div>
              <p className="font-medium">
                {data.state.charAt(0).toUpperCase() + data.state.slice(1)}
              </p>
            </div>
          </div>

          {data.state === "Submitted" && (
            <Alert className="mb-4">
              <Info className="h-4 w-4" />
              <AlertTitle>Under Review</AlertTitle>
              <AlertDescription>
                Your Api is currently being reviewed by our team. We'll notify
                you once the review is complete.
              </AlertDescription>
            </Alert>
          )}

          {data.state === "Rejected" && data.approvalNotes && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Rejected</AlertTitle>
              <AlertDescription>{data.approvalNotes}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Created</span>
              <span>{formatDateTime(data.createdAt)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Submitted</span>
              <span>{formatDateTime(data.submittedAt)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Last Updated</span>
              <span>{formatDateTime(data.updatedAt)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* <Card>
        <CardHeader>
          <CardTitle>Metadata</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4 text-blue-600" />
              <span className="font-medium">Category:</span>
            </div>
            <div className="ml-6">
              {data.category ? (
                <Badge
                  variant="outline"
                  // className="text-sm"
                  className={`${getCategoryBadgeColor()} text-sm`}
                >
                  {getCategoryName(data.category)}
                </Badge>
              ) : (
                <span className="text-muted-foreground text-sm">
                  No category assigned
                </span>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-purple-600" />
              <span className="font-medium">Tags:</span>
            </div>
            <div className="ml-6 flex flex-wrap gap-1">
              {data.tags && data.tags.length > 0 ? (
                data.tags.map((tagId, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    // className="text-sm"
                    className={`${getTagBadgeColor()} text-sm`}
                  >
                    {getTagName(tagId)}
                  </Badge>
                ))
              ) : (
                <span className="text-muted-foreground text-sm">
                  No tags assigned
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card> */}

      {/* <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => navigate(`/providers/apis/${data.id}/edit`)}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit API
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() =>
              window.open(`https://github.com/${data.githubRepo}`, "_blank")
            }
          >
            <Github className="h-4 w-4 mr-2" />
            View Repository
            <ExternalLink className="h-3 w-3 ml-auto" />
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Globe className="h-4 w-4 mr-2" />
            View API Documentation
            <ExternalLink className="h-3 w-3 ml-auto" />
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Server className="h-4 w-4 mr-2" />
            View Deployment
            <ExternalLink className="h-3 w-3 ml-auto" />
          </Button>
        </CardContent>
      </Card> */}

      {/* <Card>
        <CardHeader>
          <CardTitle>Related Resources</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 group cursor-pointer hover:bg-muted p-2 rounded-md transition-colors">
            <div className="h-8 w-8 rounded-md bg-blue-100 flex items-center justify-center text-blue-700">
              <FileText className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="font-medium group-hover:text-primary transition-colors">
                API Documentation
              </p>
              <p className="text-xs text-muted-foreground">
                View the documentation for this API
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="flex items-center gap-3 group cursor-pointer hover:bg-muted p-2 rounded-md transition-colors">
            <div className="h-8 w-8 rounded-md bg-green-100 flex items-center justify-center text-green-700">
              <Code className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="font-medium group-hover:text-primary transition-colors">
                API Reference
              </p>
              <p className="text-xs text-muted-foreground">
                Explore the API endpoints and parameters
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="flex items-center gap-3 group cursor-pointer hover:bg-muted p-2 rounded-md transition-colors">
            <div className="h-8 w-8 rounded-md bg-purple-100 flex items-center justify-center text-purple-700">
              <Settings className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="font-medium group-hover:text-primary transition-colors">
                API Settings
              </p>
              <p className="text-xs text-muted-foreground">
                Configure API settings and permissions
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card> */}
    </>
  );
};
