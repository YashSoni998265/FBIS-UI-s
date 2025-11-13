// AuthPage.tsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { LockIcon } from "../components/icons";
import { useAuth } from "../hooks/useAuth";

/**
 * Notes:
 * - Card width is fixed (change CARD_WIDTH variable below).
 * - Card height is dynamic and animates smoothly to match the active form content.
 * - Uses ResizeObserver to detect internal form height changes (no callbacks needed).
 */

/* ============================
   -- Small helpers / types --
   ============================ */
type SignupPayload = {
  name: string;
  email: string;
  phone?: string;
};

/* ============================
   -- LoginForm (inline) --
   ============================ */
const LoginForm: React.FC = () => {
  const [userId, setUserId] = useState("user@test.com");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const success: boolean = await login(userId, password);
      setIsLoading(false);
      if (success) navigate("/home");
      else setError("Invalid credentials. Please try again.");
    } catch {
      setIsLoading(false);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4 px-6 py-4">
      <div className="space-y-2">
        <Label htmlFor="userId">User ID (Email)</Label>
        <Input
          id="userId"
          type="email"
          placeholder="email@example.com"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <a href="#" className="text-sm text-primary hover:underline">
            Forgot password?
          </a>
        </div>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button type="submit" className="w-full" isLoading={isLoading}>
        Login
      </Button>
    </form>
  );
};

/* ============================
   -- SignupForm (inline) --
   ============================ */
const SignupForm: React.FC<{ switchToLogin?: () => void }> = ({
  switchToLogin,
}) => {
  const [step, setStep] = useState<number>(1);
  const [licenseNumber, setLicenseNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const checkLicense = async () => {
    setIsLoading(true);
    setError("");
    // Simulate license check
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);

    if (licenseNumber.trim() === "VALID-123") {
      alert("License validated! You can now log in.");
      navigate("/");
    } else {
      setError("Invalid license number.");
    }
  };

  const handleFullSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as Record<string, string>;

    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      const success: boolean = await signup({
        name: data.name as string,
        email: data.email as string,
        phone: data.phone as string,
      } as SignupPayload);

      setIsLoading(false);
      if (success) {
        alert("Signup successful! Please proceed to login.");
        if (switchToLogin) switchToLogin();
      } else {
        setError("An error occurred during signup.");
      }
    } catch {
      setIsLoading(false);
      setError("An error occurred during signup.");
    }
  };

  if (step === 1) {
    return (
      <div className="space-y-4 px-6 py-4">
        <p className="text-sm text-text/80">Do you have a Factory License Number?</p>
        <div className="flex items-center space-x-2">
          <Input
            id="licenseNumber"
            value={licenseNumber}
            onChange={(e) => setLicenseNumber(e.target.value)}
            placeholder="Enter License Number"
          />
          <Button onClick={checkLicense} isLoading={isLoading}>
            Check
          </Button>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="text-center">
          <Button variant="link" onClick={() => setStep(2)}>
            No, I am a new user
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleFullSignup} className="space-y-3 px-6 py-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" name="name" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input id="email" name="email" type="email" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input id="phone" name="phone" type="tel" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password-signup">Password</Label>
        <Input id="password-signup" name="password" type="password" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <Input id="confirmPassword" name="confirmPassword" type="password" required />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button type="submit" className="w-full" isLoading={isLoading}>
        Register
      </Button>

      <Button variant="link" onClick={() => setStep(1)} className="w-full">
        Have a license number?
      </Button>
    </form>
  );
};

/* ============================
   -- AuthPage (main) --
   ============================ */
const AuthPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerHeight, setContainerHeight] = useState<number | undefined>(undefined);

  // Card width - change to desired width
  const CARD_WIDTH = "w-[540px]"; // fixed width for consistent layout

  // update height based on the currently visible panel
  useEffect(() => {
    const measure = () => {
      const activeRef = activeTab === "login" ? leftPanelRef.current : rightPanelRef.current;
      if (activeRef) {
        // use scrollHeight so content that overflows is considered
        const h = activeRef.scrollHeight;
        setContainerHeight(h);
      }
    };

    measure();
  }, [activeTab]);

  // ResizeObservers to update height automatically when inner content changes
  useEffect(() => {
    const left = leftPanelRef.current;
    const right = rightPanelRef.current;
    if (!left || !right) return;

    let leftObs: ResizeObserver | null = null;
    let rightObs: ResizeObserver | null = null;

    if ("ResizeObserver" in window) {
      leftObs = new ResizeObserver(() => {
        if (activeTab === "login") setContainerHeight(left.scrollHeight);
      });
      rightObs = new ResizeObserver(() => {
        if (activeTab === "signup") setContainerHeight(right.scrollHeight);
      });

      leftObs.observe(left);
      rightObs.observe(right);
    } else {
      // Fallback: window resize
      const onResize = () => {
        const activeRef = activeTab === "login" ? left : right;
        if (activeRef) setContainerHeight(activeRef.scrollHeight);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    return () => {
      leftObs?.disconnect();
      rightObs?.disconnect();
    };
  }, [activeTab]);

  // Initial measure after mount
  useEffect(() => {
    const t = setTimeout(() => {
      const activeRef = activeTab === "login" ? leftPanelRef.current : rightPanelRef.current;
      if (activeRef) setContainerHeight(activeRef.scrollHeight);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className={`${CARD_WIDTH} max-w-full`}>
        <Card
          className="w-full rounded-2xl bg-white/80 backdrop-blur-md border border-gray-100 shadow-xl"
          // ensure the card's inner content can grow; we control height of the internal sliding area.
        >
          <CardHeader className="text-center pt-6 px-6">
            <div className="flex justify-center mb-4">
              <div className="bg-primary/10 text-primary p-3 rounded-full shadow-sm">
                <LockIcon className="w-8 h-8" />
              </div>
            </div>

            <CardTitle className="text-lg font-semibold">Welcome to FBIS</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Login or create an account to continue
            </CardDescription>
          </CardHeader>

          {/* Tabs header */}
          <div className="px-4 mt-4">
            <div className="relative rounded-md">
              {/* sliding indicator is behind (z-0) */}
              <div className="relative z-10 flex border border-gray-200 rounded-full overflow-hidden bg-white/60">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  aria-pressed={activeTab === "login"}
                  className={`w-1/2 py-2 text-sm font-semibold transition-colors duration-200 flex items-center justify-center ${
                    activeTab === "login" ? "text-white" : "text-gray-700"
                  }`}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("signup")}
                  aria-pressed={activeTab === "signup"}
                  className={`w-1/2 py-2 text-sm font-semibold transition-colors duration-200 flex items-center justify-center ${
                    activeTab === "signup" ? "text-white" : "text-gray-700"
                  }`}
                >
                  Signup
                </button>
              </div>

              {/* Indicator behind the buttons (z-0). uses transform for smooth motion */}
              <div
                aria-hidden
                className={`absolute top-0 left-0 h-full w-1/2 rounded-full transition-transform duration-450 ease-out pointer-events-none`}
                style={{
                  transform: activeTab === "login" ? "translateX(0%)" : "translateX(100%)",
                  background:
                    "linear-gradient(90deg, rgba(59,130,246,1) 0%, rgba(99,102,241,1) 100%)",
                  zIndex: 0,
                  boxShadow: "0 6px 18px rgba(59,130,246,0.14)",
                }}
              />
            </div>
          </div>

          {/* Animated card content area with dynamic height */}
          <CardContent
            className="relative overflow-hidden px-0 pt-4"
            // style height with smooth transition; add a small extra px so padding fits
          >
            <div
              ref={containerRef}
              className="mx-0 transition-[height] duration-450 ease-out"
              style={{
                height: containerHeight ? `${containerHeight}px` : "auto",
              }}
            >
              {/* sliding container: 2x width, translateX to show left or right */}
              <div
                className="flex w-[200%] transition-transform duration-500"
                style={{ transform: activeTab === "login" ? "translateX(0%)" : "translateX(-50%)" }}
              >
                {/* Left panel (login) */}
                <div
                  ref={leftPanelRef}
                  className="w-1/2 min-h-[260px] flex items-start justify-center"
                >
                  <div className="w-full">
                    <LoginForm />
                  </div>
                </div>

                {/* Right panel (signup) */}
                <div
                  ref={rightPanelRef}
                  className="w-1/2 min-h-[260px] flex items-start justify-center"
                >
                  <div className="w-full">
                    <SignupForm switchToLogin={() => setActiveTab("login")} />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>

          {/* Small decorative footer (optional) */}
          <div className="px-6 pb-6">
            <div className="text-xs text-center text-muted-foreground">
              By continuing you agree to our Terms & Privacy policy.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AuthPage;
