import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Trash2,
  AlertCircle,
} from "lucide-react";

interface AdminNotification {
  id: string;
  type: "alert" | "request" | "info" | "urgent";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired: boolean;
  data?: {
    vaccineType?: string;
    quantity?: number;
    centerName?: string;
  };
}

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState<AdminNotification[]>([
    {
      id: "1",
      type: "urgent",
      title: "Critical Stock Alert",
      message:
        "City Medical Center reports COVID-19 Pfizer stock below 20% capacity",
      timestamp: "2 minutes ago",
      read: false,
      actionRequired: true,
      data: {
        vaccineType: "COVID-19 Pfizer",
        quantity: 80,
        centerName: "City Medical Center",
      },
    },
    {
      id: "2",
      type: "request",
      title: "Vaccine Request Received",
      message: "Downtown Pharmacy requesting 200 units of Influenza vaccine",
      timestamp: "15 minutes ago",
      read: false,
      actionRequired: true,
      data: {
        vaccineType: "Influenza",
        quantity: 200,
        centerName: "Downtown Pharmacy",
      },
    },
    {
      id: "3",
      type: "alert",
      title: "Damaged Vaccines Reported",
      message:
        "Regional Hospital reported 5 damaged vials from batch PFIZER-2024-Q4-001",
      timestamp: "1 hour ago",
      read: true,
      actionRequired: false,
    },
    {
      id: "4",
      type: "info",
      title: "Lot Successfully Received",
      message:
        "Community Health Clinic confirmed receipt of vaccine lot OTP-2024-001",
      timestamp: "3 hours ago",
      read: true,
      actionRequired: false,
    },
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case "alert":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case "request":
        return <Bell className="h-5 w-5 text-primary" />;
      case "info":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getNotificationBadge = (type: string) => {
    switch (type) {
      case "urgent":
        return (
          <Badge className="bg-destructive/20 text-destructive border-destructive/50">
            Urgent
          </Badge>
        );
      case "alert":
        return (
          <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/50">
            Alert
          </Badge>
        );
      case "request":
        return (
          <Badge className="bg-primary/20 text-primary border-primary/50">
            Request
          </Badge>
        );
      case "info":
        return (
          <Badge className="bg-green-500/20 text-green-700 border-green-500/50">
            Info
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const actionRequired = notifications.filter((n) => n.actionRequired).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Admin Notifications
          </h1>
          <p className="text-muted-foreground">
            Manage notifications from vaccination centers
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-card to-primary/10 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Unread</span>
                <Bell className="h-4 w-4 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">
                {unreadCount}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-card to-destructive/10 border-destructive/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Action Required</span>
                <AlertTriangle className="h-4 w-4 text-destructive" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-destructive">
                {actionRequired}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-card to-green-500/10 border-green-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                <span>Total</span>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-500">
                {notifications.length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              className={`bg-card border-primary/20 transition-all ${
                !notification.read
                  ? "border-primary/40 shadow-lg"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">
                          {notification.title}
                        </h3>
                        {getNotificationBadge(notification.type)}
                      </div>
                      {notification.actionRequired && (
                        <div className="w-2 h-2 rounded-full bg-destructive flex-shrink-0 mt-2" />
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      {notification.message}
                    </p>

                    {notification.data && (
                      <div className="grid grid-cols-3 gap-2 mb-3 p-2 bg-secondary/10 rounded">
                        {notification.data.vaccineType && (
                          <div className="text-xs">
                            <p className="text-muted-foreground">Vaccine</p>
                            <p className="text-foreground font-semibold">
                              {notification.data.vaccineType}
                            </p>
                          </div>
                        )}
                        {notification.data.quantity && (
                          <div className="text-xs">
                            <p className="text-muted-foreground">Quantity</p>
                            <p className="text-foreground font-semibold">
                              {notification.data.quantity} units
                            </p>
                          </div>
                        )}
                        {notification.data.centerName && (
                          <div className="text-xs">
                            <p className="text-muted-foreground">Center</p>
                            <p className="text-foreground font-semibold">
                              {notification.data.centerName}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {notification.timestamp}
                      </p>

                      <div className="flex gap-2">
                        {!notification.read && (
                          <Button
                            onClick={() => handleMarkAsRead(notification.id)}
                            size="sm"
                            className="bg-primary/20 text-primary hover:bg-primary/30 border border-primary/50"
                          >
                            Mark as Read
                          </Button>
                        )}
                        <Button
                          onClick={() => handleDelete(notification.id)}
                          size="sm"
                          variant="ghost"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
