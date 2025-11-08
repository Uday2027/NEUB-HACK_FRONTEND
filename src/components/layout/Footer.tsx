// components/footer/Footer.tsx

import React from "react";
import { Link } from "react-router";
import {
  Activity,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Heart,
  Shield,
  Award,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const footerSections: FooterSection[] = [
  {
    title: "Services",
    links: [
      { label: "Apply for Vaccine", href: "/apply-vaccine" },
      { label: "Vaccination Centers", href: "/center-map" },
      { label: "Upload Card", href: "/upload-vaccine" },
      { label: "Get Certificate", href: "/vaccination-certificate" },
      { label: "AI Assistant", href: "/ai-assistant" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Vaccine Schedule", href: "/schedule" },
      { label: "Health Awareness", href: "/awareness" },
      { label: "Side Effects Guide", href: "/side-effects" },
      { label: "FAQs", href: "/faq" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Mission", href: "/mission" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Data Protection", href: "/data-protection" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/vaxguard", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/vaxguard", label: "Twitter" },
  {
    icon: Instagram,
    href: "https://instagram.com/vaxguard",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/vaxguard",
    label: "LinkedIn",
  },
  { icon: Youtube, href: "https://youtube.com/vaxguard", label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-gradient-to-b from-card to-card/80 border-t border-primary/10">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Activity className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  VaxGuard
                </span>
                <span className="text-xs text-muted-foreground">
                  Vaccination Management System
                </span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Your trusted partner in vaccination management for Bangladesh.
              Empowering communities with accessible, efficient, and secure
              immunization services.
            </p>

            {/* Newsletter */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">
                Stay Updated
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary/20 border-primary/30 text-foreground placeholder:text-muted-foreground"
                  disabled={subscribed}
                />
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={subscribed}
                >
                  {subscribed ? "✓" : "Subscribe"}
                </Button>
              </form>
            </div>

            {/* Trust Badges */}
            <div className="flex gap-3 mt-6">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Secure</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Award className="h-4 w-4 text-blue-500" />
                <span>Certified</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Heart className="h-4 w-4 text-red-500" />
                <span>Trusted</span>
              </div>
            </div>
          </div>

          {/* Footer Links Sections */}
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                    >
                      <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="group-hover:translate-x-1 transition-transform">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-primary/10" />

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-primary/20">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Call Us</p>
              <a
                href="tel:+880123456789"
                className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                +880 123-456-789
              </a>
              <p className="text-xs text-muted-foreground">24/7 Support</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-primary/20">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Email Us</p>
              <a
                href="mailto:support@vaxguard.bd"
                className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                support@vaxguard.bd
              </a>
              <p className="text-xs text-muted-foreground">Quick Response</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-primary/20">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Visit Us</p>
              <p className="text-sm font-semibold text-foreground">
                Dhaka, Bangladesh
              </p>
              <p className="text-xs text-muted-foreground">
                Office Hours: 9AM-5PM
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary/10" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <p>© {new Date().getFullYear()} VaxGuard. All rights reserved.</p>
            <p className="text-xs mt-1">
              Developed with{" "}
              <Heart className="h-3 w-3 inline text-red-500 fill-red-500" /> for
              a healthier Bangladesh
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground mr-2">
              Follow Us:
            </span>
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-secondary/20 border border-primary/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 hover:border-primary/40 transition-all"
                  aria-label={social.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs border-primary/30 text-foreground hover:bg-primary/10"
            >
              🇧🇩 বাংলা
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs border-primary/30 text-foreground hover:bg-primary/10"
            >
              🇬🇧 English
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/10 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link
                to="/privacy"
                className="hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <span>•</span>
              <Link
                to="/terms"
                className="hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
              <span>•</span>
              <Link
                to="/cookies"
                className="hover:text-primary transition-colors"
              >
                Cookie Policy
              </Link>
              <span>•</span>
              <Link
                to="/sitemap"
                className="hover:text-primary transition-colors"
              >
                Sitemap
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <span>Powered by</span>
              <span className="font-semibold text-primary">হঠাৎ আতঙ্ক</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
