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
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().min(11, "Phone number must be at least 11 digits"),
    gender: z.enum(["male", "female", "other"], {
      error: "Please select a gender",
    }),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    nidBirthId: z
      .string()
      .min(10, "NID/Birth ID must be at least 10 characters"),
    fatherName: z
      .string()
      .min(2, "Father's name must be at least 2 characters"),
    motherName: z
      .string()
      .min(2, "Mother's name must be at least 2 characters"),
    address: z.object({
      roadVillage: z
        .string()
        .min(2, "Road/Village must be at least 2 characters"),
      upazilla: z.string().min(2, "Upazilla must be at least 2 characters"),
      zilla: z.string().min(2, "Zilla must be at least 2 characters"),
      division: z.string().min(2, "Division must be at least 2 characters"),
    }),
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
  const formRef = useRef<HTMLFormElement>(null);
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
    }, formRef); // Scope GSAP animations to the form element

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
      backgroundColor: "#2563eb", // Slightly lighter blue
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

  const onSubmit = (data: SignupFormValues) => {
    console.log(data);
    setSubmitted(true);

    try {
      if (data) {
        // Pass email or phone as identifier to verify page
        navigate("/verify", {
          state: {
            identifier: data.email || data.phone,
          },
        });
      }
    } catch (error) {
      console.log(error);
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
            <Alert className="mb-4">
              <AlertDescription className="text-green-700">
                Account created successfully! Check your email for verification.
              </AlertDescription>
            </Alert>
          )}
          <form
            ref={formRef}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 form-field">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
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

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-2">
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
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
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

              <div className="space-y-2">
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

              <div className="space-y-2">
                <Label htmlFor="nidBirthId">NID/Birth ID</Label>
                <Input
                  id="nidBirthId"
                  type="text"
                  placeholder="Enter NID or Birth ID"
                  {...register("nidBirthId")}
                />
                {errors.nidBirthId && (
                  <p className="text-sm text-red-500">
                    {errors.nidBirthId.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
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

              <div className="space-y-2">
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
                <div className="space-y-2">
                  <Label htmlFor="roadVillage">Road/Village</Label>
                  <Input
                    id="roadVillage"
                    type="text"
                    {...register("address.roadVillage")}
                  />
                  {errors.address?.roadVillage && (
                    <p className="text-sm text-red-500">
                      {errors.address.roadVillage.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="upazilla">Upazilla</Label>
                  <Input
                    id="upazilla"
                    type="text"
                    {...register("address.upazilla")}
                  />
                  {errors.address?.upazilla && (
                    <p className="text-sm text-red-500">
                      {errors.address.upazilla.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zilla">Zilla</Label>
                  <Input
                    id="zilla"
                    type="text"
                    {...register("address.zilla")}
                  />
                  {errors.address?.zilla && (
                    <p className="text-sm text-red-500">
                      {errors.address.zilla.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="division">Division</Label>
                  <Input
                    id="division"
                    type="text"
                    {...register("address.division")}
                  />
                  {errors.address?.division && (
                    <p className="text-sm text-red-500">
                      {errors.address.division.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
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

              <div className="space-y-2">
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
              type="submit"
              className="w-full bg-blue-600 transition-none"
            >
              Create Account
            </Button>
          </form>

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
