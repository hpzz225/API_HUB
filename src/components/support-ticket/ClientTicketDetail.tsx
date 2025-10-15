"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  MessageSquare,
  Plus,
  Send,
  User,
} from "lucide-react";
import type { Ticket } from "@/validation/ticketSchema";
import type { RefObject } from "react";

interface ClientTicketDetailProps {
  activeTicket: Ticket | null;
  selectedTicketId: string | null;
  newMessage: string;
  loadingAction: boolean;
  messagesEndRef: RefObject<HTMLDivElement>;
  clientTickets: Ticket[];
  onNewMessageChange: (message: string) => void;
  onSendMessage: () => void;
  onOpenCloseDialog: () => void;
  onOpenCreateDialog: () => void;
  formatDate: (dateString: string) => string;
  getStatusIcon: (status: string) => string;
  getStatusColor: (status: string) => string;
}

export function ClientTicketDetail({
  activeTicket,
  selectedTicketId,
  newMessage,
  loadingAction,
  messagesEndRef,
  clientTickets,
  onNewMessageChange,
  onSendMessage,
  onOpenCloseDialog,
  onOpenCreateDialog,
  formatDate,
  getStatusIcon,
  getStatusColor,
}: ClientTicketDetailProps) {
  const renderStatusIcon = (status: string) => {
    const iconType = getStatusIcon(status);
    switch (iconType) {
      case "Clock":
        return <Clock className="h-4 w-4 text-blue-500" />;
      case "MessageSquare":
        return <MessageSquare className="h-4 w-4 text-yellow-500" />;
      case "AlertCircle":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case "CheckCircle":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  // Hàm tạo màu dựa trên ID của provider
  const getProviderColor = (providerId: string) => {
    // Tạo màu dựa trên hash của providerId
    let hash = 0;
    for (let i = 0; i < providerId.length; i++) {
      hash = providerId.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Danh sách các màu nền và màu chữ tương ứng
    const colors = [
      { bg: "bg-yellow-400", text: "text-black" },
      { bg: "bg-green-500", text: "text-white" },
      { bg: "bg-purple-500", text: "text-white" },
      { bg: "bg-pink-500", text: "text-white" },
      { bg: "bg-indigo-500", text: "text-white" },
      { bg: "bg-orange-500", text: "text-white" },
    ];

    // Chọn màu dựa trên hash
    const colorIndex = Math.abs(hash) % colors.length;
    return colors[colorIndex];
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (newMessage.trim() && !loadingAction) {
        onSendMessage();
      }
    }
  };

  if (!selectedTicketId || !activeTicket) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <User className="h-12 w-12 mx-auto text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">
            No ticket selected
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Select a ticket from the sidebar or create a new one
          </p>
          {clientTickets.length === 0 && (
            <Button className="mt-4" onClick={onOpenCreateDialog}>
              <Plus className="h-4 w-4 mr-2" />
              Create New Ticket
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col mt-16">
      {/* Ticket Header */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-semibold">{activeTicket.subject}</h1>
            <div className="flex items-center space-x-2 mt-1">
              <Badge className={`${getStatusColor(activeTicket.status)}`}>
                {renderStatusIcon(activeTicket.status)}
                <span className="ml-1">{activeTicket.status}</span>
              </Badge>
              <span className="text-sm text-gray-500">
                Opened {formatDate(activeTicket.createdAt)}
              </span>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={onOpenCloseDialog}
              disabled={loadingAction || activeTicket.status === "resolved"}
            >
              {activeTicket.status === "resolved"
                ? "Ticket Closed"
                : "Close Ticket"}
            </Button>
          </div>
        </div>
      </div>

      {/* Ticket Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {activeTicket.messages.map((message) => {
            const isCurrentUser = message.sender.role === "client";

            // Xác định màu sắc dựa trên vai trò
            let bgColor = "";
            let textColor = "";

            if (message.sender.role === "staff") {
              bgColor = "bg-black";
              textColor = "text-white";
            } else if (message.sender.role === "client") {
              bgColor = "bg-blue-600";
              textColor = "text-white";
            } else if (
              message.sender.role === "provider" &&
              message.responderId
            ) {
              // Sử dụng màu khác nhau cho các provider khác nhau
              const providerColor = getProviderColor(message.responderId);
              bgColor = providerColor.bg;
              textColor = providerColor.text;
            } else {
              bgColor = "bg-gray-400";
              textColor = "text-black";
            }

            // Xác định tên hiển thị
            let displayName = "";
            if (message.sender.role === "staff") {
              displayName = "Staff";
            } else if (message.sender.role === "client") {
              displayName = "You";
            } else if (
              message.sender.role === "provider" &&
              message.responderId
            ) {
              displayName = `Provider ${message.responderId.substring(0, 6)}`;
            }

            return (
              <div
                key={message.id}
                className={`flex flex-col ${
                  isCurrentUser ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[80%] ${
                    isCurrentUser ? "ml-auto" : "mr-auto"
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="font-medium">{displayName}</p>
                    <span className="text-xs text-gray-500">
                      {formatDate(message.timestamp)}
                    </span>
                  </div>
                  <div className={`p-3 rounded-lg ${bgColor} ${textColor}`}>
                    {message.content}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Reply Box */}
      {activeTicket.status !== "resolved" && (
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-end space-x-2">
            <Textarea
              className="flex-1"
              placeholder="Type your reply..."
              value={newMessage}
              onChange={(e) => onNewMessageChange(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loadingAction}
            />
            <Button
              onClick={onSendMessage}
              disabled={loadingAction || !newMessage.trim()}
            >
              <Send className="h-4 w-4 mr-2" />
              Send
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
