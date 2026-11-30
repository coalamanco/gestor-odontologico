"use client";

import type { ReactNode } from "react";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-full w-full bg-gradient-to-br from-[#f7f5f7] via-[#f5f1f4] to-[#eee9ed] px-2 pb-20 pt-1 sm:px-4 sm:pb-10 sm:pt-2">
      <div className="mx-auto w-full max-w-[1700px] space-y-3 md:space-y-4">
        {children}
      </div>
    </div>
  );
}