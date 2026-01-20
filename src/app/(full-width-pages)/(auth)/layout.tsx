import GridShape from "@/components/common/GridShape";
import ThemeTogglerTwo from "@/components/common/ThemeTogglerTwo";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon, CalenderIcon } from "@/icons";

import { ThemeProvider } from "@/context/ThemeContext";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
      <ThemeProvider>
        <div className="relative flex lg:flex-row w-full h-screen justify-center flex-col  dark:bg-gray-900 sm:p-0">
          {children}
          <div className="lg:w-1/2 w-full h-full bg-brand-950 dark:bg-white/5 lg:grid items-center hidden">
            <div className="relative items-center justify-center  flex z-1">
              {/* <!-- ===== Common Grid Shape Start ===== --> */}
              {/* <GridShape /> */}
              <div className="flex flex-col items-center max-w-sm">
                <div className="flex justify-center items-center gap-4 mb-4">
                  <Image
                    width={80}
                    height={80}
                    src="/images/logo/ms_logo.svg"
                    alt="Logo"
                  />
                  <h1 className="font-semibold text-white/90 text-title-sm dark:text-white/90 sm:text-title-md">
                    Mechanic System
                  </h1>
                </div>
                <p className="text-center text-gray-400 dark:text-white/60">
                  Mechanic System - do zarządzania i logistyki Twojego warsztatu samochodowego
                </p>
              </div>
            </div>
          </div>
          {/* Dark/Light theme  */}
          <div className="fixed bottom-6 right-6 z-50 hidden sm:block">
            <ThemeTogglerTwo />
          </div>
        </div>
      </ThemeProvider>
    </div>
  );
}
