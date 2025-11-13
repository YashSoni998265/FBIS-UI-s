// src/components/Header.tsx
import React from "react";

const Header: React.FC = () => {
  return (
    // header has a bottom border that visually separates it from the navbar below
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-24 items-center justify-center gap-4">
          <img
            src="/assets/karnataka-emblem.jpg"
            alt="Government Emblem"
            className="h-16 w-auto object-contain"
          />

          <div className="flex flex-col text-center">
            <h1 className="text-2xl font-semibold text-slate-900 leading-tight">
              Department of Factories, Boilers, Industrial Safety &amp; Health
            </h1>
            <p className="text-base text-slate-600">
              Factory &amp; Boiler Information System (FBIS)
            </p>
          </div>
        </div>
      </div>

      {/* dark separator line between header and navbar — no gap */}
      <div className="w-full border-b-2 border-slate-200" />
    </header>
  );
};

export default Header;
