// src/pages/HomePage.tsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ChevronDownIcon } from "../components/icons";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

/* Services configuration */
const SERVICES = [
  {
    key: "factories",
    label: "Services - Factories",
    items: [
      { label: "Approval of Plans (FORM No.1)", path: "/services/factories/approval-of-plans" },
      { label: "Certificate of Stability", path: "/services/factories/stability-certificate" },
      { label: "Registration of Factories", path: "/services/factories/registration" },
      { label: "Factory Inspections", path: "/services/factories/inspection" },
    ],
  },
  {
    key: "boilers",
    label: "Services - Boilers",
    items: [
      { label: "Register Boiler / Issue Certificate", path: "/services/boilers/register" },
      { label: "Boiler Safety Audit", path: "/services/boilers/audit" },
      { label: "Pressure Vessel Approval", path: "/services/boilers/pressure-vessel" },
    ],
  },
  {
    key: "status",
    label: "Application Status",
    items: [
      { label: "Track Application", path: "/application-status" },
      { label: "Pending Actions", path: "/application-status/pending" },
    ],
  },
  {
    key: "manufacturer",
    label: "Boiler Manufacturer",
    items: [
      { label: "Approved Manufacturers", path: "/manufacturer/list" },
      { label: "Manufacturer Registration", path: "/manufacturer/register" },
    ],
  },
  {
    key: "more",
    label: "More",
    items: [
      { label: "Guidelines", path: "/more/guidelines" },
      { label: "FAQs", path: "/more/faqs" },
      { label: "Contact", path: "/contact" },
    ],
  },
];

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const [openKey, setOpenKey] = useState<string | null>(null);
  const timersRef = useRef<Record<string, number | null>>({});
  const containerRef = useRef<HTMLDivElement | null>(null);

  // close on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) setOpenKey(null);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const openWithCancel = (key: string) => {
    if (timersRef.current[key]) {
      window.clearTimeout(timersRef.current[key]!);
      timersRef.current[key] = null;
    }
    setOpenKey(key);
  };

  const closeDelayed = (key: string, delay = 220) => {
    if (timersRef.current[key]) window.clearTimeout(timersRef.current[key]!);
    timersRef.current[key] = window.setTimeout(() => {
      if (openKey === key) setOpenKey(null);
      timersRef.current[key] = null;
    }, delay);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    // full width navbar directly under header (no gap)
    <div className="w-full bg-white shadow-md">
      <div className="w-full" />

      <div className="w-full bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center py-3">
            {/* left placeholder to center the services */}
            <div className="flex-1" />

            {/* center services row; each service has equal weight */}
            <div className="flex-1 flex justify-center gap-6">
              {SERVICES.map((svc) => (
                <div
                  key={svc.key}
                  className="relative flex-1 max-w-[240px] min-w-[150px] flex justify-center"
                  onMouseEnter={() => openWithCancel(svc.key)}
                  onMouseLeave={() => closeDelayed(svc.key)}
                >
                  <button
                    onClick={() => setOpenKey((k) => (k === svc.key ? null : svc.key))}
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-md transition transform hover:-translate-y-0.5 hover:shadow-sm bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200"
                    aria-expanded={openKey === svc.key}
                    aria-controls={`${svc.key}-menu`}
                  >
                    <span className="text-sm font-medium">{svc.label}</span>
                    <ChevronDownIcon className={`w-4 h-4 transition-transform ${openKey === svc.key ? "rotate-180" : ""}`} />
                  </button>

                  {/* dropdown - vertical list similar to image */}
                  <div
                    id={`${svc.key}-menu`}
                    role="menu"
                    aria-hidden={openKey !== svc.key}
                    onMouseEnter={() => openWithCancel(svc.key)}
                    onMouseLeave={() => closeDelayed(svc.key)}
                    className={`absolute left-0 top-full mt-1 z-50 transition-all duration-200 origin-top rounded-lg bg-blue-500 border-0 shadow-lg ${openKey === svc.key ? "opacity-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-95 pointer-events-none"}`}
                  >
                    <div className="py-0">
                      {svc.items.map((it, idx) => (
                        <button
                          key={idx}
                          onClick={() => navigate(it.path)}
                          className="w-full text-left px-4 py-2.5 hover:bg-blue-600 transition text-white text-sm border-b border-blue-400 last:border-b-0 first:rounded-t-lg last:rounded-b-lg"
                        >
                          {it.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* right: account/logout */}
            <div className="flex-1 flex justify-end items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-blue-600">{user?.name}</p>
                    <p className="text-xs text-blue-500">{user?.email}</p>
                  </div>
                  <button onClick={handleLogout} className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="text-right" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [license, setLicense] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [licenseResult, setLicenseResult] = useState<{ status: string; expiry: string } | null>(null);

  const checkLicenseStatus = async () => {
    if (!license) return;
    setIsLoading(true);
    setLicenseResult(null);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    if (license.toUpperCase() === "KA-F-12345") setLicenseResult({ status: "Active", expiry: "2025-12-31" });
    else setLicenseResult({ status: "Not Found", expiry: "N/A" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navbar flush under header */}
      <Navbar />

      {/* Hero */}
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Welcome to FBIS{user?.name ? `, ${user.name}` : ""}!</h1>
          <p className="mt-2 text-lg text-slate-600">Factory &amp; Boiler Information System</p>
        </div>

        {/* Main two cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Check Your License Status</CardTitle>
              <CardDescription>Enter your license number to view its current status and expiry date.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Input placeholder="e.g., KA-F-12345" value={license} onChange={(e) => setLicense(e.target.value)} />
                <Button onClick={checkLicenseStatus} isLoading={isLoading}>Check</Button>
              </div>
              {licenseResult && (
                <div className="mt-4 p-4 bg-white rounded-lg border">
                  <p><strong>Status:</strong> <span className={licenseResult.status === "Active" ? "text-green-600" : "text-red-600"}>{licenseResult.status}</span></p>
                  <p><strong>Expires on:</strong> {licenseResult.expiry}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>New Application</CardTitle>
              <CardDescription>Start a new application for plan approvals or renewals.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-orange-50 text-orange-800 border-l-4 border-orange-300 rounded-r-lg">
                <p className="font-semibold">Your certificate is expiring soon!</p>
                <p className="text-sm">Please apply for renewal before the expiry date to avoid penalties.</p>
              </div>
            </CardContent>
            <CardFooter className="space-x-4">
              <Button onClick={() => navigate("/services/factories/approval-of-plans")}>New Plan Approval</Button>
              <Button variant="secondary">Apply for Renewal</Button>
            </CardFooter>
          </Card>
        </div>

        {/* Additional guides row (Factory & Boiler guides) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 bg-gradient-to-r from-white to-slate-50 rounded-xl border shadow-md">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-full">
                {/* icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h18"/><path d="M6 7v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7"/></svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Factory Guide</h3>
                <p className="text-slate-600 mt-1">A step-by-step guide to factory registration, safety requirements and plan approvals.</p>
                <div className="mt-3">
                  <Button variant="default" onClick={() => navigate("/guides/factory")}>Read Factory Guide</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-white to-slate-50 rounded-xl border shadow-md">
            <div className="flex items-start gap-4">
              <div className="bg-amber-50 text-amber-600 p-3 rounded-full">
                {/* icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21V11"/><path d="M4 21v-6"/><path d="M4 7h16"/></svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Boiler Guide</h3>
                <p className="text-slate-600 mt-1">Information about registering boilers, safety audits and certification processes.</p>
                <div className="mt-3">
                  <Button variant="default" onClick={() => navigate("/guides/boiler")}>Read Boiler Guide</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HomePage;
