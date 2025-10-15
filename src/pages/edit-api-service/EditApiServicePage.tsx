"use client";

import { ErrorState } from "@/components/provider/edit-api-service/error-state";
import { InformationTab } from "@/components/provider/edit-api-service/tabs/information-tab";
import { LoadingState } from "@/components/provider/edit-api-service/loading-state";
import { RepositoryInfoCard } from "@/components/provider/edit-api-service/repository-info-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGitHubActions } from "@/hooks/use-github-actions";
import { useMyApiDetail } from "@/hooks/use-provider-apis";
import { toast } from "@/hooks/use-toast";
import { handleErrorApi } from "@/lib/utils";
import { StepId } from "@/types";
import {
  SubmitApiBody,
  type SubmitApiBodyType,
} from "@/validation/repositorySchema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Info,
  Loader2,
  Save,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { DockerComposeTab } from "@/components/provider/edit-api-service/tabs/dockercompose-tab";
import { ServicesTab } from "@/components/provider/edit-api-service/tabs/services-tab";
import { SubmitDialog } from "@/components/provider/edit-api-service/submit-dialog";
import { EnvironmentTab } from "@/components/provider/edit-api-service/tabs/environment-tab";
import { ReviewTab } from "@/components/provider/edit-api-service/tabs/review-tab";
import { useCategories, useTags } from "@/hooks/use-api";

export const EditApiServicePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState<StepId>(StepId.Information);
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);

  const { submitApiService, saveDraft, extractEnvVars } = useGitHubActions();
  const { categories, getCategoryName, categoriesLoading } = useCategories();
  const { tags, getTagName, tagsLoading } = useTags();
  const {
    data: apiDetail,
    isLoading,
    isError,
    error,
    refetch,
  } = useMyApiDetail(id);

  const form = useForm<SubmitApiBodyType>({
    resolver: zodResolver(SubmitApiBody),
    mode: "all",
    defaultValues: {
      name: "",
      logoUrl: "",
      githubRepo: "",
      branch: "",
      description: "",
      documentation: "",
      dockerCompose: "",
      categoryId: "",
      tagIds: [],
      environmentVariables: {},
      convertedCompose: [],
    },
  });

  useEffect(() => {
    if (apiDetail) {
      let environmentVariables: Record<string, string> = {};
      if (apiDetail.envVariables) {
        if (Array.isArray(apiDetail.envVariables)) {
          apiDetail.envVariables.forEach(
            (item: { key: string; value: string }) => {
              if (item.key && item.value !== undefined) {
                environmentVariables[item.key] = item.value;
              }
            }
          );
        } else if (
          typeof apiDetail.envVariables === "object" &&
          apiDetail.envVariables !== null
        ) {
          environmentVariables = apiDetail.envVariables as Record<
            string,
            string
          >;
        }
      }
      form.reset({
        name: apiDetail.name,
        logoUrl: apiDetail.logoUrl,
        githubRepo: apiDetail.githubRepo,
        branch: apiDetail.branch,
        description: apiDetail.description,
        documentation: apiDetail.documentation,
        dockerCompose: apiDetail.dockerCompose,
        categoryId: apiDetail.category,
        tagIds: apiDetail.tags,
        environmentVariables: environmentVariables,
        convertedCompose: apiDetail.convertedCompose,
      });
    }
  }, [apiDetail, form]);

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError || !apiDetail)
    return (
      <ErrorState
        error={error}
        onRetry={refetch}
        onBack={() => navigate("/provider/apis")}
      />
    );

  const isEditable =
    apiDetail.state === "Draft" || apiDetail.state === "Rejected";
  const canSaveDraft = form.formState.isValid;

  const handleSubmit = (data: SubmitApiBodyType) => {
    if (!id) {
      toast({
        title: "Submission Error",
        description: "API ID is missing. Please try again.",
        variant: "destructive",
      });
      setIsSubmitDialogOpen(false);
      return;
    }
    if (
      apiDetail &&
      apiDetail.state !== "Draft" &&
      apiDetail.state !== "Rejected"
    ) {
      toast({
        title: "Cannot submit API",
        description: "Can only submit draft API. Please check and try again.",
        variant: "destructive",
      });
      setIsSubmitDialogOpen(false);
      return;
    }

    submitApiService.mutate(
      {
        ...data,
        id: id,
      },
      {
        onSuccess: (data) => {
          toast({
            title: "API Service submitted successfully",
            description:
              data.message || "Your API service has been submitted for review.",
          });
          navigate("/provider/apis");
        },
        onError: (error) => {
          handleErrorApi(error);
          setIsSubmitDialogOpen(false);
        },
      }
    );
  };

  const handleSaveDraft = () => {
    if (!id) return;

    const formData = form.getValues();
    saveDraft.mutate(
      { ...formData, id: id },
      {
        onSuccess: (data) => {
          toast({
            title: "API Service saved as draft successfully",
            description:
              data.message || "Your API service has been saved as draft.",
          });
        },
        onError: (error) => {
          handleErrorApi(error);
        },
      }
    );
  };

  const hasTabErrors = (tabName: StepId) => {
    const formErrors = form.formState.errors;
    switch (tabName) {
      case StepId.Information:
        return !!(
          formErrors.name ||
          formErrors.description ||
          formErrors.logoUrl ||
          formErrors.categoryId ||
          formErrors.tagIds
        );
      case StepId.DockerCompose:
        return !!(
          formErrors.branch ||
          formErrors.dockerCompose ||
          formErrors.documentation
        );
      case StepId.Services:
        return !!formErrors.convertedCompose;
      case StepId.Environment:
        return !!formErrors.environmentVariables;
      default:
        return false;
    }
  };

  const renderContent = () => {
    switch (activeStep) {
      case StepId.Information:
        return (
          <InformationTab
            isEditable={isEditable}
            categories={categories}
            categoriesLoading={categoriesLoading}
            tags={tags}
            tagsLoading={tagsLoading}
          />
        );
      case StepId.DockerCompose:
        return (
          <DockerComposeTab
            form={form}
            isEditable={isEditable}
            apiDetail={apiDetail}
          />
        );
      case StepId.Services:
        return <ServicesTab form={form} isEditable={isEditable} />;
      case StepId.Environment:
        return (
          <EnvironmentTab
            form={form}
            isEditable={isEditable}
            isLoadingEnvVars={extractEnvVars.isLoading}
          />
        );
      case StepId.Review:
        return (
          <ReviewTab
            form={form}
            isEditable={isEditable}
            getCategoryName={getCategoryName}
            getTagName={getTagName}
            apiDetail={apiDetail}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto py-8 mt-20 space-y-6">
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/provider/apis")}
              className="mb-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <h1 className="text-3xl font-bold">Edit API Service</h1>
            <p className="text-muted-foreground mt-1">
              Update your API service details and configuration
            </p>
          </div>
          <div className="flex gap-2">
            {isEditable ? (
              <>
                <Button
                  variant="outline"
                  onClick={handleSaveDraft}
                  disabled={saveDraft.isLoading || !canSaveDraft}
                  title={
                    !canSaveDraft
                      ? "Form must be valid to save draft"
                      : "Save as draft"
                  }
                >
                  {saveDraft.isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  Save Draft
                </Button>
                <Button
                  onClick={() => setIsSubmitDialogOpen(true)}
                  disabled={
                    submitApiService.isLoading ||
                    Object.keys(form.formState.errors).length > 0
                  }
                >
                  {submitApiService.isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="mr-2 h-4 w-4" />
                  )}
                  Submit API
                </Button>
              </>
            ) : (
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                {apiDetail.state} - View Only
              </Badge>
            )}
          </div>
        </div>
        {!isEditable && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>View Only Mode</AlertTitle>
            <AlertDescription>
              This API is in <strong>{apiDetail.state}</strong> state and cannot
              be edited or submitted again. You can only view its details.
            </AlertDescription>
          </Alert>
        )}
        <RepositoryInfoCard apiData={apiDetail} />
        <Card className="h-[600px] flex flex-col">
          <Form {...form}>
            <form
              className="flex flex-col h-full"
              onSubmit={form.handleSubmit(handleSubmit)}
            >
              <CardHeader className="p-3 border-b flex-shrink-0">
                <Tabs
                  value={activeStep}
                  onValueChange={(value) => setActiveStep(value as StepId)}
                  className="w-full"
                >
                  <TabsList className="grid grid-cols-5 w-full">
                    <TabsTrigger
                      value={StepId.Information}
                      className={
                        hasTabErrors(StepId.Information)
                          ? "text-destructive"
                          : ""
                      }
                    >
                      Basic Information
                      {hasTabErrors(StepId.Information) && (
                        <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                      )}
                    </TabsTrigger>
                    <TabsTrigger
                      value={StepId.DockerCompose}
                      className={
                        hasTabErrors(StepId.DockerCompose)
                          ? "text-destructive"
                          : ""
                      }
                    >
                      Docker Compose
                      {hasTabErrors(StepId.DockerCompose) && (
                        <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                      )}
                    </TabsTrigger>
                    <TabsTrigger
                      value={StepId.Services}
                      className={
                        hasTabErrors(StepId.Services) ? "text-destructive" : ""
                      }
                    >
                      Services
                      {hasTabErrors(StepId.Services) && (
                        <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                      )}
                    </TabsTrigger>
                    <TabsTrigger
                      value={StepId.Environment}
                      className={
                        hasTabErrors(StepId.Environment)
                          ? "text-destructive"
                          : ""
                      }
                    >
                      Environment
                      {hasTabErrors(StepId.Environment) && (
                        <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                      )}
                    </TabsTrigger>
                    <TabsTrigger value={StepId.Review}>Review</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-hidden">
                <div
                  style={{ height: "calc(600px - 120px)" }}
                  className="overflow-y-auto overflow-x-hidden relative"
                >
                  <div className="absolute inset-0 overflow-y-auto overflow-x-hidden">
                    {renderContent()}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-muted/10 p-3 flex-shrink-0">
                <div className="flex flex-col sm:flex-row justify-between w-full gap-2">
                  <div className="flex space-x-4">
                    {isEditable ? (
                      <Button
                        variant="outline"
                        type="button"
                        onClick={handleSaveDraft}
                        disabled={
                          isLoading ||
                          saveDraft.isLoading ||
                          !form.formState.isValid
                        }
                        aria-label="Save as draft"
                        className="gap-2"
                      >
                        {saveDraft.isLoading ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Saving...</span>
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4" aria-hidden="true" />
                            <span>Save draft</span>
                          </>
                        )}
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        type="button"
                        onClick={() => navigate("/provider/apis")}
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                    )}
                  </div>

                  {Object.keys(form.formState.errors).length > 0 &&
                    isEditable && (
                      <div className="flex-grow mx-2">
                        <Alert
                          variant="destructive"
                          className="py-1 px-3 flex items-center h-9 max-w-md mx-auto"
                        >
                          <div className="flex items-center">
                            {" "}
                            <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                            <AlertDescription className="text-xs whitespace-nowrap overflow-hidden text-ellipsis">
                              Please fix the errors before submitting. Check the
                              tabs with warning icons.
                            </AlertDescription>
                          </div>
                        </Alert>
                      </div>
                    )}

                  <div className="flex space-x-2">
                    {isEditable && (
                      <>
                        {activeStep !== StepId.Review && (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setActiveStep(StepId.Review)}
                            disabled={
                              isLoading ||
                              saveDraft.isLoading ||
                              Object.keys(form.formState.errors).length > 0
                            }
                          >
                            Review
                          </Button>
                        )}
                        <Button
                          type="button"
                          onClick={() => setIsSubmitDialogOpen(true)}
                          disabled={
                            isLoading ||
                            saveDraft.isLoading ||
                            Object.keys(form.formState.errors).length > 0
                          }
                          aria-label="Submit API service"
                          className="gap-2"
                        >
                          {isLoading ? (
                            <>
                              <Loader2
                                className="h-4 w-4 animate-spin"
                                aria-hidden="true"
                              />
                              <span>Submitting...</span>
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" aria-hidden="true" />
                              <span>Submit API Service</span>
                            </>
                          )}
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>

      <SubmitDialog
        isOpen={isSubmitDialogOpen}
        setIsOpen={setIsSubmitDialogOpen}
        form={form}
        onSubmit={handleSubmit}
        isSubmitting={submitApiService.isLoading}
      />
    </div>
  );
};
