import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import type { NavLink } from "@/types";

// Navigation links array
const navigationLinks: NavLink[] = [
  { href: "dashboard", label: "Dashboard" },
  { href: "notifications", label: "Notification" },
  { href: "apply-vaccine", label: "Apply Vaccine" },
  { href: "center-map", label: "Center Map" },
  { href: "upload-vaccine", label: "Upload Card" },
  { href: "vaccination-certificate", label: "Certificate" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinksRef = useRef<(HTMLElement | null)[]>([]);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Initial navbar animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current, {
          y: -80,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      }

      const validLinks = navLinksRef.current.filter(Boolean) as HTMLElement[];
      if (validLinks.length > 0) {
        gsap.from(validLinks, {
          y: -20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          delay: 0.3,
          ease: "back.out(1.7)",
        });
      }
    });
    return () => ctx.revert();
  }, []);

  // Desktop hover animations
  useEffect(() => {
    const links = navLinksRef.current.filter(Boolean) as HTMLElement[];

    links.forEach((link) => {
      const handleMouseEnter = () => {
        gsap.to(link, {
          color: "#0ea5e9",
          duration: 0.3,
          ease: "power2.out",
        });

        gsap.to(link, {
          scale: 1.08,
          duration: 0.3,
          ease: "power2.out",
        });

        if (!link.querySelector(".nav-underline")) {
          const underline = document.createElement("div");
          underline.className = "nav-underline";
          underline.style.position = "absolute";
          underline.style.bottom = "0";
          underline.style.left = "0";
          underline.style.height = "2px";
          underline.style.background =
            "linear-gradient(to right, #60a5fa, #06b6d4)";
          underline.style.borderRadius = "2px";
          link.style.position = "relative";
          link.appendChild(underline);

          gsap.fromTo(
            underline,
            { width: 0 },
            { width: "100%", duration: 0.4, ease: "power2.out" }
          );
        }
      };

      const handleMouseLeave = () => {
        gsap.to(link, {
          color: "#22d3ee",
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });

        const underline = link.querySelector(".nav-underline");
        if (underline) {
          gsap.to(underline, {
            width: 0,
            duration: 0.3,
            ease: "power2.out",
            onComplete: () => underline.remove(),
          });
        }
      };

      link.addEventListener("mouseenter", handleMouseEnter);
      link.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        link.removeEventListener("mouseenter", handleMouseEnter);
        link.removeEventListener("mouseleave", handleMouseLeave);
      };
    });
  }, []);

  // Mobile menu animation
  const handleMobileMenuToggle = () => {
    const newState = !isOpen;
    setIsOpen(newState);

    if (mobileMenuRef.current) {
      if (newState) {
        gsap.to(mobileMenuRef.current, {
          opacity: 1,
          pointerEvents: "auto",
          duration: 0.3,
          ease: "power2.out",
        });

        const mobileLinks = mobileMenuRef.current.querySelectorAll("a");
        gsap.from(mobileLinks, {
          x: -30,
          opacity: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: "back.out(1.7)",
        });
      } else {
        const mobileLinks = mobileMenuRef.current.querySelectorAll("a");
        gsap.to(mobileLinks, {
          x: -30,
          opacity: 0,
          stagger: 0.05,
          duration: 0.3,
          ease: "power2.in",
        });

        gsap.to(mobileMenuRef.current, {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.3,
          ease: "power2.in",
          delay: 0.15,
        });
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-blue-500/30 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 backdrop-blur-md shadow-lg shadow-blue-900/20"
    >
      <nav className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex h-16 items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-8">
            {/* Mobile Button */}
            <button
              onClick={handleMobileMenuToggle}
              className="group inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50 active:scale-95 md:hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="h-5 w-5 text-white" />
              ) : (
                <Menu className="h-5 w-5 text-white" />
              )}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="hidden sm:flex items-center gap-2 transition-all duration-300"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white font-bold text-sm">
                V
              </div>
              <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-100 hover:from-blue-100 hover:to-blue-50 transition-all">
                VaxGuard
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex gap-1.5">
              {navigationLinks.map((link, index) => (
                <Link
                  key={link.href}
                  ref={(el) => (navLinksRef.current[index] = el)}
                  to={link.href}
                  className="relative block px-4 py-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 whitespace-nowrap transition-all duration-300 hover:bg-blue-600/30 rounded-lg"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden xs:inline-flex text-sm text-cyan-300 hover:text-cyan-200 hover:bg-blue-600/30 transition-all duration-300"
            >
              <Link to="/login">Sign In</Link>
            </Button>
            <Button
              asChild
              size="sm"
              className="text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 hover:shadow-lg hover:shadow-blue-500/50 active:scale-95 transition-all duration-300"
            >
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            ref={mobileMenuRef}
            className="mt-3 space-y-1 rounded-lg border border-blue-500/30 bg-gradient-to-b from-blue-900 to-blue-950 p-2 md:hidden"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 hover:bg-blue-600/40 transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Bottom Gradient Line */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
    </header>
  );
}
