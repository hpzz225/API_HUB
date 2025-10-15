import { DocumentViewer } from "@/components/customs/document-viewer";
import { ApiSchemaType } from "@/validation/apiSchema";

interface OverviewTabProps {
  data: ApiSchemaType;
  getCategoryName: (category: string) => string;
  getTagName: (tag: string) => string;
}
export const OverviewTab = ({ data }: OverviewTabProps) => {
  return (
    <>
      <div>
        <h3 className="text-lg font-medium mb-2">Description</h3>
        <p className="text-muted-foreground">{data.description}</p>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-2">Documentation</h3>
        {data.documentation ? (
          <DocumentViewer content={data.documentation} />
        ) : (
          <p className="text-muted-foreground">No documentation provided</p>
        )}
      </div>

      {/* <div>
                <h3 className="text-lg font-medium mb-2">Category & Tags</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-md border">
                        <Folder className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                        <div>
                            <p className="font-medium">Category</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                {data.category
                                    ? getCategoryName(data.category)
                                    : 'No category assigned'}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-muted rounded-md border">
                        <Tag className="h-5 w-5 text-purple-600 mt-0.5 shrink-0" />
                        <div>
                            <p className="font-medium">Tags</p>
                            <div className="flex flex-wrap gap-1.5 mt-1">
                                {data.tags && data.tags.length > 0 ? (
                                    data.tags.map((tagId, index) => (
                                        <Badge
                                            key={index}
                                            variant="secondary"
                                            className="text-xs"
                                        >
                                            {getTagName(tagId)}
                                        </Badge>
                                    ))
                                ) : (
                                    <p className="text-sm text-muted-foreground italic">
                                        No tags assigned
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}

      {/* <div>
        <h3 className="text-lg font-medium mb-2">Status Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            className={`flex items-center gap-3 p-4 rounded-md border ${getApiStatusCardStyles(
              data.state
            )}`}
          >
            <ApiStatusIcon status={data.state} />
            <div>
              <p className="font-medium">Current Status</p>
              <div className="flex items-center gap-2 mt-1">
                <ApiStatusBadge status={data.state} />
                <span className="text-xs text-muted-foreground">
                  Updated {new Date(data.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {data.approvalNotes && (
            <div className="flex items-start gap-3 p-4 bg-muted rounded-md border">
              <FileText className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium">Approval Notes</p>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-3">
                  {data.approvalNotes}
                </p>
                {data.approvalNotes.length > 150 && (
                  <button className="text-xs text-primary mt-1 hover:underline">
                    Read more
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div> */}
    </>
  );
};
