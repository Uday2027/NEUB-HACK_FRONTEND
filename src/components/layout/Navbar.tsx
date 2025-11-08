import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link, useLocation, useNavigate } from "react-router";
import { ModeToggle } from "../mode-toggle";
import {
  Activity,
  Menu,
  X,
  User,
  LogOut,
  Settings,
  Shield,
} from "lucide-react";
import { useState, useEffect } from "react";

interface NavLink {
  href: string;
  label: string;
}

interface UserData {
  userId: number;
  fullName: string;
  dateOfBirth: string;
  gender: string;
  fatherName: string;
  motherName: string;
  division: string;
  district: string;
  upozilla: string;
  unionName: string;
  postalCode: number;
  villageOrRoad: string;
  phoneNumber: string;
  email: string;
  verified: boolean;
  username: string;
  enabled: boolean;
  accountNonLocked: boolean;
}

// Navigation links array
const navigationLinks: NavLink[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/notifications", label: "Notification" },
  { href: "/apply-vaccine", label: "Apply Vaccine" },
  { href: "/center-map", label: "Center Map" },
  { href: "/upload-vaccine", label: "Upload Card" },
  { href: "/vaccination-certificate", label: "Certificate" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is authenticated
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Fetch user data
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsAuthenticated(!!token);

    const fetchUserData = async () => {
      if (!token) return;

      setIsLoadingUser(true);
      try {
        const response = await fetch("http://192.168.0.153:8080/users/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch user data");
        }

        const data = await response.json();
        setUserData(data);
        localStorage.setItem("userData", JSON.stringify(data));
      } catch (error) {
        console.error("Error fetching user data:", error);
        // If token is invalid, clear auth and redirect
        localStorage.removeItem("authToken");
        localStorage.removeItem("userData");
        setIsAuthenticated(false);
      } finally {
        setIsLoadingUser(false);
      }
    };

    fetchUserData();
  }, []);

  // Check if current path matches the link
  const isActive = (href: string) => {
    return location.pathname === href;
  };

  // Get initials from full name
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
    setUserData(null);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-card/95 backdrop-blur-lg shadow-sm">
      <div className="mx-auto px-4 lg:px-6 flex h-16 items-center justify-between gap-4">
        {/* Left side - Logo & Mobile Menu */}
        <div className="flex items-center gap-4">
          {/* Mobile menu trigger */}
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
              <Button
                className="group size-9 md:hidden text-foreground hover:bg-primary/10 hover:text-primary transition-all"
                variant="ghost"
                size="icon"
              >
                {isOpen ? (
                  <X className="h-5 w-5 transition-transform rotate-90" />
                ) : (
                  <Menu className="h-5 w-5 transition-transform group-hover:scale-110" />
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="w-64 p-3 md:hidden bg-card border-primary/20 shadow-xl rounded-xl"
            >
              <NavigationMenu className="max-w-none *:w-full">
                <NavigationMenuList className="flex-col items-stretch gap-1.5">
                  {navigationLinks.map((link, index) => (
                    <NavigationMenuItem key={index} className="w-full">
                      <Link
                        to={link.href}
                        className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                          isActive(link.href)
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "text-foreground hover:text-primary hover:bg-primary/10"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 md:gap-3 hover:opacity-90 transition-opacity group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary to-primary/70 shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
              <Activity className="h-5 w-5 text-primary-foreground animate-pulse" />
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base md:text-lg bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                VaxGuard
              </span>
              <span className="text-[10px] md:text-xs text-muted-foreground font-medium tracking-wide">
                Healthcare System
              </span>
            </div>
          </Link>
        </div>

        {/* Center - Desktop Navigation Menu */}
        <div className="hidden md:flex items-center justify-center flex-1 px-6 max-w-3xl">
          <NavigationMenu className="w-full">
            <NavigationMenuList className="gap-1 justify-center w-full flex-wrap">
              {navigationLinks.map((link, index) => (
                <NavigationMenuItem key={index}>
                  <Link
                    to={link.href}
                    className={`group relative px-4 py-2 text-sm font-medium transition-all duration-200 flex items-center rounded-lg ${
                      isActive(link.href)
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                    }`}
                  >
                    {link.label}
                    {/* Active indicator dot */}
                    {isActive(link.href) && (
                      <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                    )}
                    {/* Animated underline for non-active items */}
                    {!isActive(link.href) && (
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary/50 group-hover:w-full transition-all duration-300 rounded-full" />
                    )}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right side - Theme Toggle & Auth/Profile */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Theme Toggle */}
          <div className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-secondary/20 border border-primary/10 hover:border-primary/20 transition-colors">
            <ModeToggle />
          </div>

          {isAuthenticated && userData ? (
            /* User Profile Dropdown */
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-10 w-10 rounded-full hover:ring-2 hover:ring-primary/20 transition-all"
                >
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage src="" alt={userData.fullName} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground font-semibold">
                      {getInitials(userData.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  {userData.verified && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-card flex items-center justify-center">
                      <Shield className="w-2.5 h-2.5 text-white" />
                    </div>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-72 p-2" align="end">
                <DropdownMenuLabel className="pb-3">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarImage src="" alt={userData.fullName} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground font-bold text-lg">
                        {getInitials(userData.fullName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold truncate">
                          {userData.fullName}
                        </p>
                        {userData.verified && (
                          <Shield className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {userData.email}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        ID: {userData.userId}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-primary/10 grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-secondary/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Gender</p>
                      <p className="font-medium">{userData.gender}</p>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Location</p>
                      <p className="font-medium truncate">
                        {userData.district}
                      </p>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 cursor-pointer py-2.5 px-2 rounded-md hover:bg-primary/10"
                  >
                    <User className="h-4 w-4" />
                    <span className="font-medium">My Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    to="/settings"
                    className="flex items-center gap-2 cursor-pointer py-2.5 px-2 rounded-md hover:bg-primary/10"
                  >
                    <Settings className="h-4 w-4" />
                    <span className="font-medium">Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex items-center gap-2 cursor-pointer py-2.5 px-2 rounded-md text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 focus:text-red-700 focus:bg-red-50 dark:focus:bg-red-950/20"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="font-medium">Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            /* Auth Buttons for non-authenticated users */
            <>
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="text-sm text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-all font-medium"
              >
                <Link to="/login">Sign In</Link>
              </Button>

              <Button
                asChild
                size="sm"
                className="text-sm bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <Link to="/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
