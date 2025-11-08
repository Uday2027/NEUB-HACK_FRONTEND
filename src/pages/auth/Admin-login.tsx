import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Link, useNavigate } from "react-router";
import { Shield } from "lucide-react";

const adminLoginSchema = z.object({
  adminId: z.string().min(1, "Admin ID is required"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

type AdminLoginFormValues = z.infer<typeof adminLoginSchema>;

export function AdminLoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  useLayoutEffect(() => {
    // Initial animation timeline
    const ctx = gsap.context(() => {
      // Make sure elements exist before animating
      if (cardRef.current) {
        gsap.set(cardRef.current, {
          opacity: 0,
          y: -50,
          scale: 0.9,
          rotationY: -15,
        });

        gsap.to(cardRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationY: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      }

      // Animate form fields with a slick cyber effect
      if (formRef.current) {
        const formFields = formRef.current.querySelectorAll(".form-field");
        if (formFields.length > 0) {
          gsap.set(formFields, {
            opacity: 0,
            x: -20,
            scale: 0.95,
          });

          gsap.to(formFields, {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.15,
            ease: "back.out(1.2)",
            delay: 0.3,
          });
        }
      }
    }, formRef);

    return () => ctx.revert();
  }, []);

  // Button hover and click animations
  useLayoutEffect(() => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const timeline = gsap.timeline({ paused: true });

    // Hover animation with glow effect
    timeline.to(button, {
      scale: 1.02,
      duration: 0.2,
      ease: "power2.out",
      backgroundColor: "#dc2626",
      boxShadow:
        "0 0 20px rgba(220, 38, 38, 0.6), 0 0 40px rgba(220, 38, 38, 0.3)",
      textShadow: "0 0 8px rgba(255, 255, 255, 0.8)",
    });

    // Add hover listeners
    const onEnter = () => timeline.play();
    const onLeave = () => timeline.reverse();

    // Click animation with ripple effect
    const onClick = () => {
      gsap.to(button, {
        scale: 0.98,
        duration: 0.1,
        ease: "power2.in",
        backgroundColor: "#b91c1c",
        boxShadow:
          "0 0 30px rgba(220, 38, 38, 0.8), 0 0 60px rgba(220, 38, 38, 0.4)",
        yoyo: true,
        repeat: 1,
      });
    };

    button.addEventListener("mouseenter", onEnter);
    button.addEventListener("mouseleave", onLeave);
    button.addEventListener("click", onClick);

    return () => {
      button.removeEventListener("mouseenter", onEnter);
      button.removeEventListener("mouseleave", onLeave);
      button.removeEventListener("click", onClick);
    };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminLoginFormValues>({
    resolver: zodResolver(adminLoginSchema),
  });

  const onSubmit = async (data: AdminLoginFormValues) => {
    setError(null);
    setIsLoading(true);

    try {
      // Call the admin login API with proper error handling
      const response = await fetch("http://192.168.0.153:8080/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include", // Include credentials if needed
        body: JSON.stringify({
          adminId: parseInt(data.adminId),
          password: data.password,
          email: data.email,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `Server error: ${response.status}`
        );
      }

      const result = await response.json();
      console.log("Admin login successful:", result);

      // Store the admin token if provided by the API
      if (result.token) {
        localStorage.setItem("adminAuthToken", result.token);
      }

      // Store admin data if provided
      if (result.admin) {
        localStorage.setItem("adminData", JSON.stringify(result.admin));
      }

      setSubmitted(true);

      // Redirect to admin dashboard after successful login
      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 1500);
    } catch (error) {
      console.error("Admin login error:", error);

      // Better error messages for common issues
      let errorMessage = "Failed to login. Please try again.";

      if (error instanceof TypeError && error.message.includes("fetch")) {
        errorMessage =
          "Cannot connect to server. Please ensure the backend is running on http://localhost:8080";
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "min-h-screen w-full bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-950 dark:via-orange-950 dark:to-yellow-950 flex items-center justify-center p-4",
        className
      )}
      {...props}
    >
      <Card
        ref={cardRef}
        className="w-full max-w-md border-red-200 dark:border-red-800 shadow-xl"
      >
        <CardHeader className="space-y-2">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-red-600 to-red-500 rounded-full flex items-center justify-center mb-2 form-field shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Admin Access
          </CardTitle>
          <CardDescription className="text-center">
            Sign in to the admin dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted && (
            <Alert className="mb-4 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
              <AlertDescription className="text-green-700 dark:text-green-400">
                Login successful! Redirecting to dashboard...
              </AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert className="mb-4 bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800">
              <AlertDescription className="text-red-700 dark:text-red-400">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div ref={formRef} className="space-y-4">
            <div className="space-y-2 form-field">
              <Label htmlFor="adminId">Admin ID</Label>
              <Input
                id="adminId"
                type="text"
                placeholder="Enter your admin ID"
                className="border-red-200 focus:border-red-500 focus:ring-red-500"
                {...register("adminId")}
              />
              {errors.adminId && (
                <p className="text-sm text-red-500">{errors.adminId.message}</p>
              )}
            </div>

            <div className="space-y-2 form-field">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                className="border-red-200 focus:border-red-500 focus:ring-red-500"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2 form-field">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                className="border-red-200 focus:border-red-500 focus:ring-red-500"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              ref={buttonRef}
              type="button"
              className="w-full bg-red-600 hover:bg-red-700 text-white transition-none"
              disabled={isLoading || submitted}
              onClick={handleSubmit(onSubmit)}
            >
              {isLoading ? "Signing In..." : "Admin Sign In"}
            </Button>
          </div>

          <div className="mt-6 pt-4 border-t border-red-200 dark:border-red-800">
            <div className="text-center text-sm text-muted-foreground">
              <Shield className="w-4 h-4 inline mr-1" />
              Authorized personnel only
            </div>
          </div>

          <div className="mt-4 text-center text-sm">
            <Link to="/login" className="text-red-600 hover:underline">
              ← Back to user login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
