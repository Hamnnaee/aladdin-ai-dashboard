"use client";

import { useState, useEffect } from "react";
import Header from "../components/header";
import Sidebar from "../components/sidebar"; // optional if using desktop sidebar
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Disable background scroll/touch when Mobile sidebar is open
  useEffect(() => {
    const preventTouch = (e: TouchEvent) => e.preventDefault();

    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("touchmove", preventTouch, { passive: false });
    } else {
      document.body.style.overflow = "";
      document.removeEventListener("touchmove", preventTouch);
    }

    return () => document.removeEventListener("touchmove", preventTouch);
  }, [sidebarOpen]);

  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {/* Pass props to Header */}
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <div className="layout-wrapper">
          <Sidebar />
          <main className="page-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
