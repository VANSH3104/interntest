"use client";

import {
  AppWindow,
  Globe,
  MessageSquare,
  Plus,
  Copy,
  LayoutGrid,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed z-40 hidden flex-col items-center rounded-b-lg rounded-t-lg bg-zinc-100 py-6 shadow-xl backdrop-blur-md md:flex"
      style={{
        width: "80px",
        height: "calc(100vh - 150px)",
        top: "68px",
        left: "28px",
        border: "1px solid transparent",
        background: `
              linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)) padding-box,
              linear-gradient(45deg, rgba(255, 255, 255, 0) 33.33%, #FFFFFF 95%) border-box
            `,
      }}
    >
      {/* Top Logo / Brand Icon */}
      <div className="mb-8">
        <Image src="/images/logo.png" alt="Logo" width={96} height={96} />
      </div>

      {/* Navigation Icons */}
      <nav className="flex flex-1 flex-col items-center gap-6 w-full px-2">
        <Link
          href="/"
          className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all bg-zinc-100 text-gray-600 border border-slate-300
                    hover:bg-zinc-200     }`}
        >
          <Copy className="h-6 w-6" />
        </Link>

        <Link
          href="/web"
          className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all bg-zinc-100 text-gray-600 border border-slate-300
                        hover:bg-zinc-200 }`}
        >
          <Globe className="h-6 w-6" />
        </Link>

        {/* Primary Action Button */}
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-transform hover:scale-105 hover:bg-blue-400 active:scale-95">
          <Plus className="h-8 w-8" />
        </button>

        <Link
          href="/"
          className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all bg-zinc-100 text-gray-600 border border-slate-300
                        hover:bg-zinc-200
          }`}
        >
          <Image
            src="/images/not.png"
            alt="Chat Icon"
            width={24}
            height={24}
          />
        </Link>

        <Link
          href="/dashboard"
          className={`group relative flex h-12 w-12 items-center justify-center rounded-full transition-all bg-zinc-100 text-gray-600 border border-slate-300
                       hover:bg-zinc-200
          }`}
        >
          <LayoutGrid className="h-6 w-6" />
        </Link>
        <div className="mt-5 w-10 border-t border-zinc-200 dark:border-zinc-700 mb-4 opacity-50"></div>
      </nav>

      {/* Bottom Spacer / Divider if needed */}
    </aside>
  );
}
