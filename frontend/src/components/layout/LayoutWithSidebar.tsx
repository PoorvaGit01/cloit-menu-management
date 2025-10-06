"use client";

import { ReactNode, useState, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Image from "next/image";

interface LayoutWithSidebarProps {
  children: ReactNode;
}

const LayoutWithSidebar = ({ children }: LayoutWithSidebarProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
  <div className="flex flex-col md:flex-row min-h-screen gap-2 relative overflow-x-hidden">
      <div className="md:hidden absolute top-4 left-4 z-30 ml-1">
        <button onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
          <Image
            src="/assets/menu-open.svg"
            alt="Open sidebar"
            width={24}
            height={24}
          />
        </button>
      </div>

      <div className="hidden md:block">
        <Sidebar />
      </div>

      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed top-0 left-0 z-50 h-full w-[240px] shadow-lg transition-transform duration-300 transform translate-x-0 flex flex-col">
              <Image
                src="/assets/gobbler.svg"
                alt="sidebar logo"
                width={70}
                height={21}
                className="w-8 md:w-[70px] h-5 md:h-[21px]"
              />
              <button onClick={() => setSidebarOpen(false)} aria-label="Close sidebar">
                <Image
                  src="/assets/menu-open.svg"
                  alt="Close sidebar"
                  width={24}
                  height={24}
                  className="rotate-180"
                />
              </button>
            </div>
              <div className="fixed top-0 left-0 z-50 h-full w-[240px] shadow-lg transition-transform duration-700 transform translate-x-0 flex flex-col">
            <Sidebar  onCloseSidebar={() => setSidebarOpen(false)} />
          </div>
        </>
      )}

      <div className="flex-1">{children}</div>
    </div>
  );
};

export default LayoutWithSidebar;
