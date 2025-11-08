import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Bell,
  Mail,
  Smartphone,
  Calendar,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  AppointmentReminder,
  Notification,
  NotificationSettings,
} from "@/types";

gsap.registerPlugin(ScrollTrigger);

const upcomingAppointments: AppointmentReminder[] = [
  {
    id: 1,
    vaccine: "COVID-19 Booster",
    date: "2024-12-15",
    time: "10:00 AM",
    center: "City Medical Center",
    daysUntil: 38,
    reminderSent: false,
  },
];

const notificationHistory: Notification[] = [
  {
    id: 1,
    type: "reminder",
    title: "Appointment Reminder",
    message: "Your COVID-19 Booster appointment is tomorrow at 10:00 AM",
    date: "2024-11-06",
    read: true,
    icon: Calendar,
  },
  {
    id: 2,
    type: "wishlist",
    title: "Vaccine Now Available!",
    message: "HPV Vaccine is now available at Downtown Health Clinic",
    date: "2024-11-05",
    read: false,
    icon: CheckCircle2,
  },
  {
    id: 3,
    type: "confirmation",
    title: "Appointment Confirmed",
    message: "Your vaccination appointment has been scheduled successfully",
    date: "2024-11-03",
    read: true,
    icon: CheckCircle2,
  },
  {
    id: 4,
    type: "due",
    title: "Vaccine Due Soon",
    message: "Hepatitis B Dose 1 is due by November 20, 2024",
    date: "2024-11-01",
    read: true,
    icon: Clock,
  },
];

export default function NotificationsComponent() {
  const [settings, setSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    reminderTiming: "1day",
    wishlistAlerts: true,
    dueReminders: true,
  });
  const [notifications, setNotifications] =
    useState<Notification[]>(notificationHistory);
  const [testSent, setTestSent] = useState(false);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const notifRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current.filter(Boolean), {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current[0],
          start: "top 80%",
        },
      });

      notifRefs.current.filter(Boolean).forEach((notif, index) => {
        gsap.from(notif, {
          x: -50,
          opacity: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: notif,
            start: "top 90%",
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSettingChange = (
    key: keyof NotificationSettings,
    value: boolean
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleMarkAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
  };

  const handleTestNotification = () => {
    setTestSent(true);
    gsap.from(".test-alert", {
      y: -20,
      opacity: 0,
      duration: 0.5,
      ease: "back.out(1.7)",
    });
    setTimeout(() => setTestSent(false), 3000);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getNotificationColor = (type: Notification["type"]) => {
    switch (type) {
      case "reminder":
        return "border-yellow-500/30 bg-yellow-900/20";
      case "wishlist":
        return "border-pink-500/30 bg-pink-900/20";
      case "confirmation":
        return "border-green-500/30 bg-green-900/20";
      case "due":
        return "border-orange-500/30 bg-orange-900/20";
      default:
        return "border-blue-500/30 bg-blue-900/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-blue-900/40 border-blue-500/30 rounded-xl p-6 shadow-xl border border-blue-400/30">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Notifications
              </h1>
              <p className="text-blue-100">Manage your alerts and reminders</p>
            </div>
            <div className="relative">
              <Bell className="w-10 h-10 text-white" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white">
                  {unreadCount}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {testSent && (
          <div className="test-alert bg-blue-600 border border-blue-400 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-white" />
              <div>
                <p className="font-semibold text-white">
                  Test Notification Sent!
                </p>
                <p className="text-sm text-blue-100">
                  Check your email and phone for the test message
                </p>
              </div>
            </div>
          </div>
        )}

        <Card
          ref={(el) => {
            cardsRef.current[0] = el;
          }}
          className="bg-blue-900/40 border-blue-500/30"
        >
          <CardHeader>
            <CardTitle className="text-blue-100 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Settings
            </CardTitle>
            <CardDescription className="text-blue-300">
              Choose how you want to receive updates
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-950/50 rounded-lg border border-blue-500/20">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <Label htmlFor="email" className="text-blue-100">
                    Email Notifications
                  </Label>
                </div>
                <Switch
                  id="email"
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) =>
                    handleSettingChange("emailNotifications", checked)
                  }
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-950/50 rounded-lg border border-blue-500/20">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-blue-400" />
                  <Label htmlFor="sms" className="text-blue-100">
                    SMS Notifications
                  </Label>
                </div>
                <Switch
                  id="sms"
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) =>
                    handleSettingChange("smsNotifications", checked)
                  }
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-950/50 rounded-lg border border-blue-500/20">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-blue-400" />
                  <Label htmlFor="push" className="text-blue-100">
                    Push Notifications
                  </Label>
                </div>
                <Switch
                  id="push"
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) =>
                    handleSettingChange("pushNotifications", checked)
                  }
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>
            </div>

            <Button
              onClick={handleTestNotification}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white"
            >
              Send Test Notification
            </Button>
          </CardContent>
        </Card>

        <Card
          ref={(el) => {
            cardsRef.current[1] = el;
          }}
          className="bg-blue-900/40 border-blue-500/30"
        >
          <CardHeader>
            <CardTitle className="text-blue-100">Upcoming Reminders</CardTitle>
            <CardDescription className="text-blue-300">
              Your scheduled appointment notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="p-4 bg-blue-950/50 rounded-lg border border-blue-500/20"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="font-semibold text-blue-100">
                      {appointment.vaccine}
                    </p>
                    <p className="text-sm text-blue-300">
                      {appointment.date} at {appointment.time}
                    </p>
                    <p className="text-sm text-blue-400">
                      {appointment.center}
                    </p>
                  </div>
                  <Badge className="bg-blue-600 text-white">
                    {appointment.daysUntil} days
                  </Badge>
                </div>
              </div>
            ))}
            <p className="text-xs text-blue-400 pt-2">
              You'll receive reminders 1 day before your appointments via all
              enabled channels
            </p>
          </CardContent>
        </Card>

        <Card
          ref={(el) => {
            cardsRef.current[2] = el;
          }}
          className="bg-blue-900/40 border-blue-500/30"
        >
          <CardHeader>
            <CardTitle className="text-blue-100">
              Notification History
            </CardTitle>
            <CardDescription className="text-blue-300">
              Recent alerts and messages
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((notification, index) => {
              const Icon = notification.icon;
              return (
                <div
                  key={notification.id}
                  ref={(el) => {
                    notifRefs.current[index] = el;
                  }}
                  className={`p-4 rounded-lg border ${getNotificationColor(
                    notification.type
                  )} ${
                    !notification.read ? "border-l-4 border-l-blue-500" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-blue-400 mt-1" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-blue-100">
                            {notification.title}
                          </p>
                          <p className="text-sm text-blue-300 mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-blue-400 mt-2">
                            {notification.date}
                          </p>
                        </div>
                        {!notification.read && (
                          <Button
                            onClick={() => handleMarkAsRead(notification.id)}
                            variant="ghost"
                            size="sm"
                            className="text-blue-400 hover:text-blue-300"
                          >
                            Mark as read
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
