import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MarkdownPreview } from "@/components/admin/MarkdownPreview";
import type { SystemConfig } from "@/pages/admin/AdminSystem";

interface SystemConfigDisplayProps {
  config: SystemConfig;
}

export function SystemConfigDisplay({ config }: SystemConfigDisplayProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-none shadow-md">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 pb-4">
          <CardTitle className="text-lg font-medium">
            System Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Apply From
              </h3>
              <p className="text-sm mt-1">{formatDate(config.applyFrom)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Last Updated
              </h3>
              <p className="text-sm mt-1">{formatDate(config.updatedAt)}</p>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Max Active Nodes
              </h3>
              <p className="text-2xl font-semibold">
                {config.configs.maxActiveNode}
              </p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                <div
                  className="bg-slate-700 h-1.5 rounded-full"
                  style={{
                    width: `${
                      ((config.configs.maxActiveNode - 2) / (15 - 2)) * 100
                    }%`,
                  }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>2</span>
                <span>15</span>
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-medium text-muted-foreground">
                Server Warning Threshold
              </h3>
              <p className="text-2xl font-semibold">
                {Math.round(config.configs.serverWarningThreshold * 100)}%
              </p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                <div
                  className="bg-slate-700 h-1.5 rounded-full"
                  style={{
                    width: `${config.configs.serverWarningThreshold * 100}%`,
                  }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                API Commission (per 1000 requests)
              </h3>
              <p className="text-2xl font-semibold mt-1">
                ₫{config.configs.apiCommissionPer1000Request.toFixed(2)}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground">
                Downgrade Fee
              </h3>
              <p className="text-2xl font-semibold mt-1">
                ₫{config.configs.downgradeFee.toFixed(2)}
              </p>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Notes
            </h3>
            <p className="text-sm bg-slate-50 p-3 rounded-md">{config.notes}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-none shadow-md">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 pb-4">
          <CardTitle className="text-lg font-medium">FAQ</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="prose max-w-none">
            <MarkdownPreview content={config.configs.faq} />
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-none shadow-md">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 pb-4">
          <CardTitle className="text-lg font-medium">
            Terms of Service
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="prose max-w-none">
            <MarkdownPreview content={config.configs.termsOfService} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
