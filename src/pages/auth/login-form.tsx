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
import { Link, useNavigate, useLocation } from "react-router";

const loginSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm({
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
  const location = useLocation();

  // Get success message from location state (from verify page)
  const verificationMessage = location.state?.message;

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

  // Button hover and click animations with cyberpunk effect
  useLayoutEffect(() => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const timeline = gsap.timeline({ paused: true });

    // Hover animation with glow effect
    timeline.to(button, {
      scale: 1.02,
      duration: 0.2,
      ease: "power2.out",
      backgroundColor: "#2563eb",
      boxShadow:
        "0 0 20px rgba(37, 99, 235, 0.6), 0 0 40px rgba(37, 99, 235, 0.3)",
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
        backgroundColor: "#1d4ed8",
        boxShadow:
          "0 0 30px rgba(37, 99, 235, 0.8), 0 0 60px rgba(37, 99, 235, 0.4)",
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
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setError(null);
    setIsLoading(true);

    try {
      // Call the login API
      const response = await fetch("http://192.168.0.153:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: data.userId,
          password: data.password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || "Invalid email/phone or password"
        );
      }

      const result = await response.json();
      console.log("Login successful:", result);

      // Store the token if provided by the API
      if (result.token) {
        localStorage.setItem("authToken", result.token);
      }

      // Store user data if provided
      if (result.user) {
        localStorage.setItem("userData", JSON.stringify(result.user));
      }

      setSubmitted(true);

      // Redirect to home page after successful login
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.error("Login error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to login. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "min-h-screen w-full bg-blue-50 flex items-center justify-center p-4",
        className
      )}
      {...props}
    >
      <Card ref={cardRef} className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <div className="mx-auto w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-2 form-field">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold text-center text-primary">
            Welcome back
          </CardTitle>
          <CardDescription className="text-center">
            Sign in to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {verificationMessage && (
            <Alert className="mb-4 bg-green-50 border-green-200">
              <AlertDescription className="text-green-700">
                {verificationMessage}
              </AlertDescription>
            </Alert>
          )}

          {submitted && (
            <Alert className="mb-4 bg-green-50 border-green-200">
              <AlertDescription className="text-green-700">
                Login successful! Redirecting...
              </AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert className="mb-4 bg-red-50 border-red-200">
              <AlertDescription className="text-red-700">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div ref={formRef} className="space-y-4">
            <div className="space-y-2 form-field">
              <Label htmlFor="userId">User ID</Label>
              <Input
                id="userId"
                type="text"
                placeholder="Enter your user ID"
                {...register("userId")}
              />
              {errors.userId && (
                <p className="text-sm text-red-500">{errors.userId.message}</p>
              )}
            </div>

            <div className="space-y-2 form-field">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              ref={buttonRef}
              type="button"
              className="w-full bg-blue-600 transition-none"
              disabled={isLoading || submitted}
              onClick={handleSubmit(onSubmit)}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </div>

          <div className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </div>

          <div className="mt-2 text-center text-sm">
            <Link
              to="/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot your password?
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
