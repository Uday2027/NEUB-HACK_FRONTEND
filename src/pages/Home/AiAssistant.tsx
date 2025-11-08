"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Send,
  Bot,
  User,
  Loader2,
  Sparkles,
  Calendar,
  MapPin,
  AlertTriangle,
  ExternalLink,
  Lightbulb,
  BookOpen,
  Stethoscope,
  Shield,
  CheckCircle,
  Heart,
  Zap,
  TrendingUp,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Baby,
  Clock,
  Activity,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import parse from "html-react-parser";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://192.168.0.115:8000";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  citations?: Array<{ url: string }>;
  relatedQuestions?: Array<{ text: string }>;
  feedback?: "helpful" | "unhelpful" | null;
}

const quickPrompts = [
  {
    icon: Shield,
    label: "টিকা কেন দরকার",
    labelEn: "Why vaccines are needed",
    prompt: "টিকা কেন দরকার? Why are vaccines important for health protection?",
    category: "মৌলিক তথ্য",
    categoryEn: "Basic Info",
  },
  {
    icon: Clock,
    label: "কখন টিকা দিতে হবে",
    labelEn: "When to vaccinate",
    prompt:
      "শিশুদের কখন কখন টিকা দিতে হবে? What is the vaccination schedule for children?",
    category: "সময়সূচী",
    categoryEn: "Schedule",
  },
  {
    icon: Baby,
    label: "শিশুর টিকা তালিকা",
    labelEn: "Child vaccine list",
    prompt:
      "বাংলাদেশে শিশুদের জন্য কোন কোন টিকা দেওয়া হয়? Show me the EPI schedule for Bangladesh",
    category: "শিশু টিকা",
    categoryEn: "Child Vaccines",
  },
  {
    icon: MapPin,
    label: "টিকা কেন্দ্র খুঁজুন",
    labelEn: "Find vaccination center",
    prompt:
      "আমার কাছাকাছি টিকা কেন্দ্র কোথায়? Where can I find vaccination centers near me?",
    category: "সেবা",
    categoryEn: "Services",
  },
  {
    icon: AlertTriangle,
    label: "পার্শ্ব প্রতিক্রিয়া",
    labelEn: "Side effects",
    prompt:
      "টিকার পার্শ্ব প্রতিক্রিয়া কী এবং কীভাবে সামলাবেন? What are vaccine side effects?",
    category: "নিরাপত্তা",
    categoryEn: "Safety",
  },
  {
    icon: Heart,
    label: "গর্ভবতী মায়ের টিকা",
    labelEn: "Pregnancy vaccines",
    prompt:
      "গর্ভাবস্থায় কোন টিকা নিরাপদ? Which vaccines are safe during pregnancy?",
    category: "বিশেষ ক্ষেত্রে",
    categoryEn: "Special Cases",
  },
  {
    icon: Activity,
    label: "টিকা কীভাবে কাজ করে",
    labelEn: "How vaccines work",
    prompt:
      "টিকা শরীরে কীভাবে রোগ প্রতিরোধ ক্ষমতা তৈরি করে? How does vaccine immunity work?",
    category: "শিক্ষা",
    categoryEn: "Education",
  },
  {
    icon: FileText,
    label: "টিকা কার্ড সংরক্ষণ",
    labelEn: "Vaccine card",
    prompt:
      "টিকা কার্ড কীভাবে সংরক্ষণ করবেন এবং ট্র্যাক করবেন? How to track vaccination status?",
    category: "রেকর্ড",
    categoryEn: "Records",
  },
  {
    icon: Calendar,
    label: "বয়স অনুযায়ী টিকা",
    labelEn: "Age-based vaccines",
    prompt: "আমার বয়সে কোন টিকা দরকার? What vaccines do I need at my age?",
    age: "25",
    category: "সুপারিশ",
    categoryEn: "Recommendations",
  },
  {
    icon: BookOpen,
    label: "ইপিআই কর্মসূচি",
    labelEn: "EPI Program",
    prompt:
      "বাংলাদেশের সম্প্রসারিত টিকাদান কর্মসূচি (ইপিআই) সম্পর্কে জানান। Show Bangladesh EPI schedule",
    category: "তথ্য",
    categoryEn: "Information",
  },
  {
    icon: Stethoscope,
    label: "টিকার ব্যথা কমানো",
    labelEn: "Reduce vaccine pain",
    prompt:
      "টিকা নেওয়ার পর ব্যথা কমানোর উপায় কী? How to manage pain after vaccination?",
    category: "যত্ন",
    categoryEn: "Care",
  },
  {
    icon: TrendingUp,
    label: "বুস্টার ডোজ",
    labelEn: "Booster dose",
    prompt: "বুস্টার ডোজ কী এবং কেন প্রয়োজন? Why are booster doses important?",
    category: "তথ্য",
    categoryEn: "Information",
  },
  {
    icon: Shield,
    label: "একসাথে একাধিক টিকা",
    labelEn: "Multiple vaccines",
    prompt:
      "একসাথে একাধিক টিকা নেওয়া কি নিরাপদ? Is it safe to get multiple vaccines?",
    category: "নিরাপত্তা",
    categoryEn: "Safety",
  },
  {
    icon: Heart,
    label: "প্রাপ্তবয়স্কদের টিকা",
    labelEn: "Adult vaccines",
    prompt: "বড়দের জন্য কোন কোন টিকা দরকার? What vaccines do adults need?",
    category: "প্রাপ্তবয়স্ক",
    categoryEn: "Adults",
  },
  {
    icon: Zap,
    label: "জরুরি টিকা",
    labelEn: "Emergency vaccines",
    prompt:
      "কোন পরিস্থিতিতে জরুরি ভিত্তিতে টিকা নিতে হবে? When to get emergency vaccines?",
    category: "জরুরি",
    categoryEn: "Emergency",
  },
];

export default function VaccineAIAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthConditions, setHealthConditions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectionStatus] = useState<
    "checking" | "connected" | "disconnected"
  >("connected");
  const [showSidebar, setShowSidebar] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const callAIAPI = async (query: string): Promise<any> => {
    const conversationContext = messages
      .slice(-5)
      .map((m) => `${m.role}: ${m.content}`)
      .join("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/ai-chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          age: age ? parseInt(age) : null,
          gender: gender || null,
          healthConditions: healthConditions || null,
          context: conversationContext,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = `Server error: ${response.status}`;
        try {
          const errorJson = JSON.parse(errorText);
          errorMessage = errorJson.error || errorMessage;
        } catch {
          errorMessage = errorText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      console.error("API Error:", error);
      throw error;
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    if (connectionStatus === "disconnected") {
      setError("Server is not reachable. Please check your connection.");
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
      feedback: null,
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const aiResult = await callAIAPI(currentInput);

      if (aiResult.success) {
        const assistantResponse: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            aiResult.response ||
            "I apologize, but I couldn't generate a response.",
          timestamp: new Date(),
          citations: aiResult.citations || [],
          relatedQuestions: aiResult.relatedQuestions || [],
          feedback: null,
        };

        setMessages((prev) => [...prev, assistantResponse]);
      } else {
        throw new Error(aiResult.error || "Failed to get AI response");
      }
    } catch (error: any) {
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `⚠️ Error: ${error.message}`,
        timestamp: new Date(),
        feedback: null,
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleQuickAction = (prompt: string, suggestedAge?: string) => {
    setInput(prompt);
    if (suggestedAge) setAge(suggestedAge);
    inputRef.current?.focus();
  };

  const handleRelatedQuestion = (question: string) => {
    setInput(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleCopyMessage = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFeedback = (
    messageId: string,
    feedback: "helpful" | "unhelpful"
  ) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === messageId ? { ...msg, feedback } : msg))
    );
  };

  const handleClearChat = () => {
    if (confirm("Are you sure you want to clear the chat history?")) {
      setMessages([]);
    }
  };

  const renderMessageContent = (content: string) => {
    const hasHTML = /<[^>]*>/g.test(content);
    if (hasHTML) {
      return (
        <div className="text-xs sm:text-sm leading-relaxed prose prose-sm max-w-none">
          {parse(content)}
        </div>
      );
    }
    return (
      <p className="text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">
        {content}
      </p>
    );
  };

  const renderMessage = (message: Message) => {
    const isUser = message.role === "user";

    return (
      <div
        key={message.id}
        className={cn(
          "flex gap-2 sm:gap-3 mb-3 sm:mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
          isUser ? "flex-row-reverse" : "flex-row"
        )}
      >
        <div
          className={cn(
            "flex-shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-md",
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-gradient-to-br from-primary to-primary/70 text-primary-foreground"
          )}
        >
          {isUser ? (
            <User className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          ) : (
            <Bot className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
          )}
        </div>

        <div
          className={cn(
            "flex-1 max-w-[85%] sm:max-w-xl",
            isUser && "flex justify-end"
          )}
        >
          <div
            className={cn(
              "rounded-lg p-2.5 sm:p-4 shadow-sm text-xs sm:text-sm",
              isUser
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-primary/20 hover:border-primary/40 transition-all"
            )}
          >
            {renderMessageContent(message.content)}

            {/* Message Actions */}
            {!isUser && (
              <div className="flex gap-1 sm:gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-primary/10 flex-wrap">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 px-1.5 text-xs hover:bg-primary/10"
                  onClick={() => handleCopyMessage(message.id, message.content)}
                >
                  {copiedId === message.id ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                      <span className="hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 mr-1" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 px-1.5 text-xs hover:bg-primary/10"
                  onClick={() => handleFeedback(message.id, "helpful")}
                >
                  <ThumbsUp
                    className={cn(
                      "h-3 w-3",
                      message.feedback === "helpful"
                        ? "fill-green-500 text-green-500"
                        : ""
                    )}
                  />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 px-1.5 text-xs hover:bg-primary/10"
                  onClick={() => handleFeedback(message.id, "unhelpful")}
                >
                  <ThumbsDown
                    className={cn(
                      "h-3 w-3",
                      message.feedback === "unhelpful"
                        ? "fill-red-500 text-red-500"
                        : ""
                    )}
                  />
                </Button>
              </div>
            )}

            {/* Citations */}
            {!isUser && message.citations && message.citations.length > 0 && (
              <div className="border-t border-primary/10 pt-2 sm:pt-3 mt-2 sm:mt-3">
                <p className="text-xs font-semibold text-muted-foreground mb-1.5 sm:mb-2 flex items-center gap-1">
                  <ExternalLink className="h-3 w-3" />
                  <span className="hidden sm:inline">Sources</span>
                  <span className="inline sm:hidden">Src</span> (
                  {message.citations.length}):
                </p>
                <div className="space-y-0.5 max-h-20 sm:max-h-24 overflow-y-auto">
                  {message.citations
                    .slice(0, 3)
                    .map((citation: any, idx: number) => (
                      <a
                        key={idx}
                        href={citation.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline block p-1 sm:p-2 bg-primary/5 rounded border border-primary/10 hover:border-primary/30 transition-colors truncate"
                      >
                        [{idx + 1}] {citation.url}
                      </a>
                    ))}
                </div>
              </div>
            )}

            {/* Related Questions */}
            {!isUser &&
              message.relatedQuestions &&
              message.relatedQuestions.length > 0 && (
                <div className="border-t border-primary/10 pt-2 sm:pt-3 mt-2 sm:mt-3">
                  <p className="text-xs font-semibold text-muted-foreground mb-1.5 sm:mb-2 flex items-center gap-1">
                    <Lightbulb className="h-3 w-3" />
                    Follow-up
                  </p>
                  <div className="space-y-0.5 max-h-24 sm:max-h-32 overflow-y-auto">
                    {message.relatedQuestions
                      .slice(0, 3)
                      .map((question: any, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => handleRelatedQuestion(question.text)}
                          className="w-full text-left text-xs text-foreground p-1 sm:p-2 bg-secondary/10 rounded border border-primary/10 hover:border-primary/30 hover:bg-primary/5 transition-colors truncate"
                        >
                          <span className="text-primary">?</span>{" "}
                          {question.text}
                        </button>
                      ))}
                  </div>
                </div>
              )}

            <p className="text-xs opacity-70 mt-1.5 sm:mt-2">
              {message.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Get unique categories
  const categories = Array.from(new Set(quickPrompts.map((p) => p.category)));

  // Sidebar Component
  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="p-3 sm:p-4 border-b border-primary/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="font-bold text-primary text-xs sm:text-sm">
              VaxGuard AI
            </p>
            <p className="text-xs text-muted-foreground">Smart Assistant</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={handleClearChat}
          className="w-full text-xs h-8"
        >
          <Loader2 className="h-3 w-3 mr-1" />
          <span className="hidden sm:inline">New Chat</span>
          <span className="inline sm:hidden">New</span>
        </Button>
      </div>

      {/* User Profile Section */}
      <div className="p-3 sm:p-4 border-b border-primary/10 space-y-2.5 sm:space-y-3">
        <Label className="text-xs font-semibold">Health Profile</Label>
        <div className="space-y-2">
          <Input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age / বয়স"
            className="h-7 sm:h-8 text-xs border-primary/30"
            min="0"
            max="120"
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full h-7 sm:h-8 text-xs px-2 rounded border border-primary/30 bg-secondary/20"
          >
            <option value="">Gender / লিঙ্গ</option>
            <option value="male">Male / পুরুষ</option>
            <option value="female">Female / মহিলা</option>
            <option value="other">Other / অন্যান্য</option>
          </select>
          <Input
            value={healthConditions}
            onChange={(e) => setHealthConditions(e.target.value)}
            placeholder="Health conditions / স্বাস্থ্য সমস্যা"
            className="h-7 sm:h-8 text-xs border-primary/30"
          />
        </div>
      </div>

      {/* Quick Prompts by Category */}
      <div className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-2 sm:space-y-3">
        {categories.map((category) => {
          const categoryPrompts = quickPrompts.filter(
            (p) => p.category === category
          );
          if (categoryPrompts.length === 0) return null;

          return (
            <div key={category}>
              <p className="text-xs font-bold text-primary mb-1.5">
                {category}
              </p>
              <div className="space-y-0.5 sm:space-y-1">
                {categoryPrompts.map((prompt, idx) => {
                  const Icon = prompt.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        handleQuickAction(prompt.prompt, prompt.age);
                        setShowSidebar(false);
                      }}
                      disabled={
                        isLoading || connectionStatus === "disconnected"
                      }
                      className="w-full text-left text-xs p-1.5 sm:p-2 rounded border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all disabled:opacity-50"
                    >
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Icon className="h-3 w-3 text-primary flex-shrink-0" />
                        <span className="truncate">{prompt.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Connection Status */}
      <div className="p-2 sm:p-3 border-t border-primary/10">
        <div
          className={cn(
            "flex items-center gap-2 p-1.5 sm:p-2 rounded text-xs",
            connectionStatus === "connected"
              ? "bg-green-500/10 text-green-700"
              : connectionStatus === "checking"
              ? "bg-yellow-500/10 text-yellow-700"
              : "bg-red-500/10 text-red-700"
          )}
        >
          <div
            className={cn(
              "w-2 h-2 rounded-full",
              connectionStatus === "connected"
                ? "bg-green-500"
                : connectionStatus === "checking"
                ? "bg-yellow-500"
                : "bg-red-500"
            )}
          />
          {connectionStatus === "connected"
            ? "Connected"
            : connectionStatus === "checking"
            ? "Checking..."
            : "Disconnected"}
        </div>
      </div>
    </>
  );

  return (
    <div className="h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col lg:flex-row overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {showSidebar && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setShowSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "w-full sm:w-72 lg:w-64 bg-card border-b lg:border-b-0 lg:border-r border-primary/10 flex flex-col transition-all duration-300 fixed lg:static h-full lg:h-auto z-40",
          showSidebar ? "translate-y-0" : "-translate-y-full lg:translate-y-0"
        )}
      >
        <SidebarContent />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Alerts */}
        {(connectionStatus === "disconnected" || error) && (
          <div className="px-3 sm:px-4 pt-2 sm:pt-3 flex-shrink-0">
            {connectionStatus === "disconnected" && (
              <Alert className="bg-destructive/10 border-destructive/30 text-xs sm:text-sm py-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                <AlertDescription className="text-destructive ml-2">
                  Server disconnected. Please check your connection.
                </AlertDescription>
              </Alert>
            )}

            {error && (
              <Alert className="bg-destructive/10 border-destructive/30 text-xs sm:text-sm py-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                <AlertDescription className="text-destructive ml-2">
                  {error}
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-3 sm:mb-4 shadow-lg flex-shrink-0">
                <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground" />
              </div>
              <h2 className="text-lg sm:text-2xl font-bold text-foreground mb-1.5 sm:mb-2">
                Welcome to VaxGuard AI
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xs sm:max-w-md mb-4 sm:mb-6">
                টিকা, টিকাদান কর্মসূচি এবং স্বাস্থ্য সংক্রান্ত যেকোনো প্রশ্ন
                করুন। Ask me anything about vaccines and health in Bangladesh.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2 w-full max-w-md px-2">
                {quickPrompts.slice(0, 6).map((prompt, idx) => {
                  const Icon = prompt.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        handleQuickAction(prompt.prompt, prompt.age);
                      }}
                      className="p-2 sm:p-3 rounded-lg border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all text-xs font-medium text-foreground flex flex-col items-center gap-1"
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                      <span className="line-clamp-2">{prompt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => renderMessage(message))}

              {isLoading && (
                <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4 animate-in fade-in">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md flex-shrink-0">
                    <Bot className="h-3.5 w-3.5 sm:h-5 sm:w-5 text-primary-foreground" />
                  </div>
                  <div className="bg-card border border-primary/20 rounded-lg p-2.5 sm:p-4 shadow-sm">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-primary flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        Analyzing your question...
                      </span>
                    </div>
                    <div className="mt-2 flex gap-1">
                      <div
                        className="h-1 w-1 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <div
                        className="h-1 w-1 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <div
                        className="h-1 w-1 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-primary/10 px-3 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-t from-primary/5 to-transparent space-y-2 flex-shrink-0">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) =>
                e.key === "Enter" && !isLoading && handleSendMessage()
              }
              placeholder="টিকা সম্পর্কে জিজ্ঞাসা করুন / Ask about vaccines..."
              className="text-xs sm:text-sm bg-secondary/20 border-primary/30 text-foreground placeholder:text-muted-foreground h-9 sm:h-10"
              disabled={isLoading || connectionStatus === "disconnected"}
            />
            <Button
              onClick={handleSendMessage}
              disabled={
                isLoading ||
                !input.trim() ||
                connectionStatus === "disconnected"
              }
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md h-9 sm:h-10 px-2 sm:px-4 flex-shrink-0"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center leading-tight">
            <span className="hidden sm:inline">
              💡 আপনার স্বাস্থ্য তথ্য যোগ করুন ব্যক্তিগতকৃত পরামর্শের জন্য
            </span>
            <span className="inline sm:hidden">
              💡 Add health info for personalized advice
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
