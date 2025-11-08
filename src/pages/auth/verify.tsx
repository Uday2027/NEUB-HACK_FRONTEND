import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useLocation, useNavigate } from "react-router";

const verificationSchema = z.object({
  code: z
    .string()
    .min(6, "Verification code must be 6 digits")
    .max(6, "Verification code must be 6 digits")
    .regex(/^[0-9]{6}$/, "Please enter a valid 6-digit code"),
});

type VerificationFormValues = z.infer<typeof verificationSchema>;

function VerifyPage({ className, ...props }: React.ComponentProps<"div">) {
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Get the email/phone from the location state
  const identifier = location.state?.identifier || "";
  const isEmail = identifier.includes("@");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerificationFormValues>({
    resolver: zodResolver(verificationSchema),
  });

  // Card and form animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Make sure elements exist before animating
      if (cardRef.current) {
        gsap.set(cardRef.current, {
          opacity: 0,
          y: -30,
          scale: 0.95,
          rotationY: -10,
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

      // Animate form fields
      if (formRef.current) {
        const formFields = formRef.current.querySelectorAll(".form-field");
        if (formFields.length > 0) {
          gsap.set(formFields, {
            opacity: 0,
            y: 20,
            scale: 0.95,
          });

          gsap.to(formFields, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.2)",
            delay: 0.3,
          });
        }
      }
    }, formRef);

    return () => ctx.revert();
  }, []);

  // Button animations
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

    // Click animation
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

  const onSubmit = async (data: VerificationFormValues) => {
    setError(null);
    setIsLoading(true);

    try {
      // Call the verify/confirm API
      const response = await fetch(
        "http://192.168.0.153:8080/auth/verify/confirm",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: identifier,
            otp: data.code,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || "Invalid verification code");
      }

      const result = await response.json();
      console.log("Verification successful:", result);

      setVerified(true);

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/login", {
          state: {
            message: "Account verified successfully! You can now log in.",
          },
        });
      }, 2000);
    } catch (error) {
      console.error("Verification error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to verify code. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const resendCode = async () => {
    setError(null);
    setIsResending(true);

    try {
      // Call the verify API to resend OTP
      const response = await fetch("http://192.168.0.153:8080/auth/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: identifier,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || "Failed to resend code");
      }

      console.log("OTP resent successfully");
      setError("A new verification code has been sent to your email!");
    } catch (error) {
      console.error("Resend error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to resend code. Please try again."
      );
    } finally {
      setIsResending(false);
    }
  };

  // If no identifier is provided, redirect to signup using an effect
  useEffect(() => {
    if (!identifier) {
      navigate("/signup");
    }
  }, [identifier, navigate]);

  if (!identifier) {
    // Render nothing while the effect redirects the user
    return null;
  }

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
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold text-center text-primary">
            Verify your email
          </CardTitle>
          <CardDescription className="text-center">
            Please enter the 6-digit code sent to your{" "}
            {isEmail ? "email" : "phone"}{" "}
            <span className="font-medium">{identifier}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {verified && (
            <Alert className="mb-4 bg-green-50 border-green-200">
              <AlertDescription className="text-green-700">
                Account verified successfully! Redirecting to login...
              </AlertDescription>
            </Alert>
          )}
          {error && (
            <Alert
              className={cn(
                "mb-4",
                error.includes("sent")
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              )}
            >
              <AlertDescription
                className={
                  error.includes("sent") ? "text-green-700" : "text-red-700"
                }
              >
                {error}
              </AlertDescription>
            </Alert>
          )}
          <div ref={formRef} className="space-y-4">
            <div className="space-y-2 form-field">
              <Input
                id="code"
                type="text"
                placeholder="Enter 6-digit code"
                maxLength={6}
                className="text-center text-2xl tracking-wider"
                {...register("code")}
              />
              {errors.code && (
                <p className="text-sm text-red-500 text-center">
                  {errors.code.message}
                </p>
              )}
            </div>

            <Button
              ref={buttonRef}
              type="button"
              className="w-full bg-blue-600 transition-none"
              disabled={isLoading || verified}
              onClick={handleSubmit(onSubmit)}
            >
              {isLoading ? "Verifying..." : "Verify Account"}
            </Button>

            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">Didn't receive the code?</p>
              <button
                type="button"
                onClick={resendCode}
                className="text-sm text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={verified || isResending}
              >
                {isResending ? "Resending..." : "Resend Code"}
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default VerifyPage;
