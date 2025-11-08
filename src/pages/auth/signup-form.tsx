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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Link, useNavigate } from "react-router";

const signupSchema = z
  .object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    phoneNumber: z.string().min(11, "Phone number must be at least 11 digits"),
    gender: z.enum(["Male", "Female", "Other"], {
      error: "Please select a gender",
    }),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    nid: z.string().min(10, "NID must be at least 10 characters"),
    fatherName: z
      .string()
      .min(2, "Father's name must be at least 2 characters"),
    motherName: z
      .string()
      .min(2, "Mother's name must be at least 2 characters"),
    villageOrRoad: z
      .string()
      .min(2, "Village/Road must be at least 2 characters"),
    upozilla: z.string().min(2, "Upazilla must be at least 2 characters"),
    district: z.string().min(2, "District must be at least 2 characters"),
    division: z.string().min(2, "Division must be at least 2 characters"),
    unionName: z.string().min(2, "Union name must be at least 2 characters"),
    postalCode: z.string().min(4, "Postal code must be at least 4 digits"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export function SignupForm({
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
          y: 50,
          scale: 0.9,
          rotationX: 15,
        });

        gsap.to(cardRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 1,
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
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            delay: 0.4,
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

    // Hover animation
    timeline.to(button, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out",
      backgroundColor: "#2563eb",
      boxShadow: "0 0 20px rgba(37, 99, 235, 0.5)",
    });

    // Add hover listeners
    const onEnter = () => timeline.play();
    const onLeave = () => timeline.reverse();

    // Click animation
    const onClick = () => {
      gsap.to(button, {
        scale: 0.95,
        duration: 0.1,
        ease: "power2.in",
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
    control,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    setError(null);
    setIsLoading(true);

    try {
      // Prepare the request body to match the API structure
      const requestBody = {
        nid: parseInt(data.nid),
        fullName: data.fullName,
        dateOfBirth: data.dateOfBirth,
        gender: data.gender,
        fatherName: data.fatherName,
        motherName: data.motherName,
        division: data.division,
        district: data.district,
        upozilla: data.upozilla,
        unionName: data.unionName,
        postalCode: parseInt(data.postalCode),
        villageOrRoad: data.villageOrRoad,
        phoneNumber: data.phoneNumber.startsWith("+88")
          ? data.phoneNumber
          : `+88${data.phoneNumber}`,
        email: data.email,
        password: data.password,
      };

      const response = await fetch("http://192.168.0.153:8080/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `HTTP error! status: ${response.status}`
        );
      }

      const result = await response.json();
      console.log("Signup successful:", result);

      // Send OTP verification email
      try {
        const otpResponse = await fetch(
          "http://192.168.0.153:8080/auth/verify",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: data.email,
            }),
          }
        );

        if (!otpResponse.ok) {
          console.error("Failed to send OTP");
        } else {
          console.log("OTP sent successfully");
        }
      } catch (otpError) {
        console.error("Error sending OTP:", otpError);
      }

      setSubmitted(true);

      // Navigate to verify page after successful signup
      setTimeout(() => {
        navigate("/verify", {
          state: {
            identifier: data.email || data.phoneNumber,
          },
        });
      }, 2000);
    } catch (error) {
      console.error("Signup error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to create account. Please try again."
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
      <Card ref={cardRef} className="w-full max-w-4xl">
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
            Create an account
          </CardTitle>
          <CardDescription className="text-center">
            Enter your information to create an account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted && (
            <Alert className="mb-4 bg-green-50 border-green-200">
              <AlertDescription className="text-green-700">
                Account created successfully! Redirecting to verification...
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

          <div ref={formRef} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 form-field">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="John Doe"
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p className="text-sm text-red-500">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="phoneNumber">Phone Number</Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  {...register("phoneNumber")}
                />
                {errors.phoneNumber && (
                  <p className="text-sm text-red-500">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="gender">Gender</Label>
                <Controller
                  name="gender"
                  control={control}
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.gender && (
                  <p className="text-sm text-red-500">
                    {errors.gender.message}
                  </p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  {...register("dateOfBirth")}
                />
                {errors.dateOfBirth && (
                  <p className="text-sm text-red-500">
                    {errors.dateOfBirth.message}
                  </p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="nid">NID</Label>
                <Input
                  id="nid"
                  type="text"
                  placeholder="Enter NID number"
                  {...register("nid")}
                />
                {errors.nid && (
                  <p className="text-sm text-red-500">{errors.nid.message}</p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="fatherName">Father's Name</Label>
                <Input
                  id="fatherName"
                  type="text"
                  {...register("fatherName")}
                />
                {errors.fatherName && (
                  <p className="text-sm text-red-500">
                    {errors.fatherName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="motherName">Mother's Name</Label>
                <Input
                  id="motherName"
                  type="text"
                  {...register("motherName")}
                />
                {errors.motherName && (
                  <p className="text-sm text-red-500">
                    {errors.motherName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Address Information</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 form-field">
                  <Label htmlFor="villageOrRoad">Village/Road</Label>
                  <Input
                    id="villageOrRoad"
                    type="text"
                    {...register("villageOrRoad")}
                  />
                  {errors.villageOrRoad && (
                    <p className="text-sm text-red-500">
                      {errors.villageOrRoad.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 form-field">
                  <Label htmlFor="unionName">Union Name</Label>
                  <Input
                    id="unionName"
                    type="text"
                    {...register("unionName")}
                  />
                  {errors.unionName && (
                    <p className="text-sm text-red-500">
                      {errors.unionName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 form-field">
                  <Label htmlFor="upozilla">Upazilla</Label>
                  <Input id="upozilla" type="text" {...register("upozilla")} />
                  {errors.upozilla && (
                    <p className="text-sm text-red-500">
                      {errors.upozilla.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 form-field">
                  <Label htmlFor="district">District</Label>
                  <Input id="district" type="text" {...register("district")} />
                  {errors.district && (
                    <p className="text-sm text-red-500">
                      {errors.district.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 form-field">
                  <Label htmlFor="division">Division</Label>
                  <Input id="division" type="text" {...register("division")} />
                  {errors.division && (
                    <p className="text-sm text-red-500">
                      {errors.division.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 form-field">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    id="postalCode"
                    type="text"
                    placeholder="4560"
                    {...register("postalCode")}
                  />
                  {errors.postalCode && (
                    <p className="text-sm text-red-500">
                      {errors.postalCode.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 form-field">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2 form-field">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword && (
                  <p className="text-sm text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            <Button
              ref={buttonRef}
              type="button"
              className="w-full bg-blue-600 transition-none"
              disabled={isLoading}
              onClick={handleSubmit(onSubmit)}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </div>

          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
