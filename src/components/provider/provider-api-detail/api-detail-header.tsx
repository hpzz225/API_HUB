// import {
//     AlertDialog,
//     AlertDialogAction,
//     AlertDialogCancel,
//     AlertDialogContent,
//     AlertDialogDescription,
//     AlertDialogFooter,
//     AlertDialogHeader,
//     AlertDialogTitle,
//     AlertDialogTrigger,
// } from '@/components/ui/alert-dialog';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { getApiStatusColor } from '@/lib/utils';
// import { ApiSchemaType } from '@/validation/apiSchema';
// import { ArrowLeft, Edit, Trash } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { AddDemoNodeButton } from './add-demo-node-button';

// interface ApiDetailHeaderProps {
//     data: ApiSchemaType;
//     onDelete: () => void;
//     isDeleting: boolean;
// }

// export const ApiDetailHeader = ({
//     data,
//     onDelete,
//     isDeleting,
// }: ApiDetailHeaderProps) => {
//     const navigate = useNavigate();
//     console.log('data', data);

//     return (
//         <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
//             <div className="flex items-center gap-2">
//                 <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
//                     <ArrowLeft className="h-4 w-4 mr-1" />
//                     Back
//                 </Button>
//                 <h1 className="text-2xl font-bold">{data.name}</h1>
//                 <Badge
//                     variant="outline"
//                     className={getApiStatusColor(data.state)}
//                 >
//                     {data.state.charAt(0).toUpperCase() + data.state.slice(1)}
//                 </Badge>
//             </div>

//             <div className="flex items-center gap-2">
//                 {data.state === 'Published' && (
//                     <AddDemoNodeButton apiId={data.id} />
//                 )}
//                 <Button
//                     variant="outline"
//                     onClick={() => navigate(`/apis/${data.id}/edit`)}
//                 >
//                     <Edit className="h-4 w-4 mr-2" />
//                     Edit
//                 </Button>
//                 <AlertDialog>
//                     <AlertDialogTrigger asChild>
//                         <Button variant="destructive">
//                             <Trash className="h-4 w-4 mr-2" />
//                             Delete
//                         </Button>
//                     </AlertDialogTrigger>
//                     <AlertDialogContent>
//                         <AlertDialogHeader>
//                             <AlertDialogTitle>
//                                 Delete API "{data.name}"?
//                             </AlertDialogTitle>
//                             <AlertDialogDescription>
//                                 This action cannot be undone. This will
//                                 permanently delete the API and remove all
//                                 associated data.
//                             </AlertDialogDescription>
//                         </AlertDialogHeader>
//                         <AlertDialogFooter>
//                             <AlertDialogCancel disabled={isDeleting}>
//                                 Cancel
//                             </AlertDialogCancel>
//                             <AlertDialogAction
//                                 onClick={onDelete}
//                                 disabled={isDeleting}
//                                 className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//                             >
//                                 {isDeleting ? 'Deleting...' : 'Delete'}
//                             </AlertDialogAction>
//                         </AlertDialogFooter>
//                     </AlertDialogContent>
//                 </AlertDialog>
//             </div>
//         </div>
//     );
// };
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
// import { Badge } from '@/components/ui/badge';
import { Button } from "@/components/ui/button";
// import { getApiStatusColor } from '@/lib/utils';
import { ApiSchemaType } from "@/validation/apiSchema";
import { ArrowLeft, CheckCircle, Edit, Server, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProviderNodeTierSelection } from "./provider-node-tier-selector";
import { toast } from "@/hooks/use-toast";

interface ApiDetailHeaderProps {
  data: ApiSchemaType;
  onDelete: () => void;
  isDeleting: boolean;
  refetch?: () => void;
}

export const ApiDetailHeader = ({
  data,
  onDelete,
  isDeleting,
  refetch,
}: ApiDetailHeaderProps) => {
  const navigate = useNavigate();
  const [openDemoNodeDialog, setOpenDemoNodeDialog] = useState(false);
  const hasDemoNode = !!data.demoNodeId;
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(-1)}
          className="mb-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      <div className="flex items-center gap-2">
        {data.state === "Published" && (
          <>
            {hasDemoNode ? (
              <Button variant="outline" className="bg-green-50">
                <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                Demo Node Active
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => setOpenDemoNodeDialog(true)}
              >
                <Server className="h-4 w-4 mr-2" />
                Add Demo Node
              </Button>
            )}
          </>
        )}
        <Button
          variant="outline"
          onClick={() => navigate(`/provider/apis/${data.id}/edit`)}
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">
              <Trash className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete API "{data.name}"?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                API and remove all associated data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={onDelete}
                disabled={isDeleting}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Demo Node Dialog */}
        <Dialog open={openDemoNodeDialog} onOpenChange={setOpenDemoNodeDialog}>
          <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add Demo Node for {data.name}</DialogTitle>
              <DialogDescription>
                Create a demo node to showcase your API to potential users.
              </DialogDescription>
            </DialogHeader>
            <ProviderNodeTierSelection
              apiId={data.id}
              onClose={() => setOpenDemoNodeDialog(false)}
              onSuccess={() => {
                // Close the dialog
                setOpenDemoNodeDialog(false);

                // Show success toast
                toast({
                  title: "Demo Node Added",
                  description: "Your demo node has been successfully added.",
                });

                // Refresh the API data to get the updated demoNodeId
                if (refetch) {
                  refetch();
                }
              }}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};
