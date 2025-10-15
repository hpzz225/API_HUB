import type React from "react";

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  XCircle,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  Copy,
  ExternalLink,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

type PaymentStatus = "success" | "failed" | "cancel" | "default";

interface StatusConfig {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  badgeText: string;
  badgeVariant: "default" | "destructive" | "outline" | "secondary" | "success";
}

export const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  // Get query params from URL
  const urlParams = new URLSearchParams(location.search);
  const status = urlParams.get("status") as PaymentStatus;
  const sessionId = urlParams.get("session_id");

  // Read paymentSource from localStorage
  const paymentSource = localStorage.getItem("paymentSource") || "default";

  // Remove paymentSource from localStorage after render
  useEffect(() => {
    localStorage.removeItem("paymentSource");
  }, []);

  // CTA configuration based on paymentSource
  const ctaConfig: Record<
    string,
    { text: string; path: string; icon: React.ReactNode }
  > = {
    client: {
      text: "View Your Node",
      path: "/my-node",
      icon: <ExternalLink className="h-4 w-4 ml-1" />,
    },
    provider: {
      text: "View Demo Node",
      path: "/provider/apis",
      icon: <ExternalLink className="h-4 w-4 ml-1" />,
    },
    default: {
      text: "Back to Home",
      path: "/",
      icon: <ArrowRight className="h-4 w-4 ml-1" />,
    },
  };

  const {
    text: ctaText,
    path: ctaPath,
    icon: ctaIcon,
  } = ctaConfig[paymentSource];

  // Status configuration
  const statusConfig: Record<PaymentStatus, StatusConfig> = {
    success: {
      icon: <CheckCircle className="w-12 h-12 text-emerald-500" />,
      title: "Payment Successful",
      description:
        "Your transaction has been processed successfully. Thank you for your payment.",
      color: "bg-emerald-50 dark:bg-emerald-950/20",
      badgeText: "Success",
      badgeVariant: "success",
    },
    failed: {
      icon: <XCircle className="w-12 h-12 text-red-500" />,
      title: "Payment Failed",
      description:
        "We couldn't process your payment. Please check your payment details and try again.",
      color: "bg-red-50 dark:bg-red-950/20",
      badgeText: "Failed",
      badgeVariant: "destructive",
    },
    cancel: {
      icon: <AlertCircle className="w-12 h-12 text-amber-500" />,
      title: "Payment Cancelled",
      description:
        "Your payment process was cancelled. No charges have been made to your account.",
      color: "bg-amber-50 dark:bg-amber-950/20",
      badgeText: "Cancelled",
      badgeVariant: "secondary",
    },
    default: {
      icon: <HelpCircle className="w-12 h-12 text-blue-500" />,
      title: "Payment Status",
      description:
        "We're checking the status of your payment. Please wait a moment.",
      color: "bg-blue-50 dark:bg-blue-950/20",
      badgeText: "Processing",
      badgeVariant: "outline",
    },
  };

  // Get current status config (default to "default" if status is not recognized)
  const currentStatus = status && statusConfig[status] ? status : "default";
  const { icon, title, description, color, badgeText, badgeVariant } =
    statusConfig[currentStatus];

  // Handle navigation
  const handleCtaClick = () => {
    navigate(ctaPath);
  };

  // Copy session ID to clipboard
  const copySessionId = () => {
    if (sessionId) {
      navigator.clipboard.writeText(sessionId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card
          className="border-t-8"
          style={{
            borderTopColor:
              currentStatus === "success"
                ? "#10b981"
                : currentStatus === "failed"
                ? "#ef4444"
                : currentStatus === "cancel"
                ? "#f59e0b"
                : "#3b82f6",
          }}
        >
          <CardHeader className={`rounded-t-lg ${color}`}>
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <Badge
                  className="w-fit mb-2"
                  variant={
                    badgeVariant as
                      | "default"
                      | "destructive"
                      | "outline"
                      | "secondary"
                      | "success"
                  }
                >
                  {badgeText}
                </Badge>
                <CardTitle className="text-2xl">{title}</CardTitle>
                <CardDescription className="mt-2 text-gray-600 dark:text-gray-400">
                  {description}
                </CardDescription>
              </div>
              <div className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm">
                {icon}
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {sessionId && (
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Transaction Reference
                </p>
                <div className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-800 rounded-md">
                  <code className="text-xs font-mono truncate max-w-[250px]">
                    {sessionId}
                  </code>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copySessionId}
                    className="h-8 w-8"
                  >
                    {copied ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            )}

            {currentStatus === "success" && (
              <div className="rounded-md bg-emerald-50 dark:bg-emerald-950/20 p-3 border border-emerald-200 dark:border-emerald-900">
                <p className="text-sm text-emerald-800 dark:text-emerald-300">
                  A confirmation email has been sent to your registered email
                  address.
                </p>
              </div>
            )}

            {currentStatus === "failed" && (
              <div className="rounded-md bg-red-50 dark:bg-red-950/20 p-3 border border-red-200 dark:border-red-900">
                <p className="text-sm text-red-800 dark:text-red-300">
                  If you continue to experience issues, please contact our
                  support team.
                </p>
              </div>
            )}
          </CardContent>

          <Separator />

          <CardFooter className="pt-4 flex justify-between">
            <p className="text-sm text-gray-500">
              {new Date().toLocaleDateString()}
            </p>
            <Button onClick={handleCtaClick} className="gap-1">
              {ctaText}
              {ctaIcon}
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
};
