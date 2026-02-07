'use client';

import { Search, Bell, Settings, Menu } from 'lucide-react';
import Image from 'next/image';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 h-[52px] w-full border-b border-zinc-200 bg-white shadow-sm">
            <div className="mx-auto flex h-full items-center justify-between px-4">

                {/* Left: Logo & Brand */}
                <div className="flex items-center ">
                  <div className="flex h-10 w-10 items-center justify-center">
                      <Image
                        src="/images/logo.png"
                        alt="Logo"
                        width={40}
                        height={40}
                        className="h-10 w-10 object-contain"
                      />
                    </div>

                    <span className="font-comfortaa font-bold text-base leading-none tracking-normal text-black w-[73px] h-[18px] top-[18px] left-[59px] rotate-0 opacity-100
">
                        Deckoviz
                    </span>
                </div>

                {/* Center: Search */}
                <div className="hidden flex-1 px-8 md:flex">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full rounded-md bg-zinc-100 py-1.5 pl-9 pr-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>
                </div>


          <div className="flex items-center gap-4 ">
            {/* Right: Actions */}
            <button className="top-[12px] left-[1063px] w-7 h-[27px] rounded-[40px] border-1 flex items-center justify-center overflow-hidden border-blue-700">
              <Image
                src="/images/user.png"
                alt="User"
                width={28}
                height={28}
                className="h-6 w-6 rounded-full object-cover transition-transform duration-200 hover:scale-110"
              />
            </button>
                    <button className="rounded-md p-2 hover:bg-zinc-100 opacity-65">
                        <Image
                          src="/images/bell.png"
                          alt="Notification"
                          width={28}
                          height={28}
                          className="h-[20px] w-[20px]"
                        />
                    </button>

                    <button className="hidden sm:block rounded-md p-2 text-zinc-600 hover:bg-zinc-100">
                        <Image
                          src="/images/setting.png"
                          alt="Settings"
                          width={28}
                          height={28}
                          className="h-[20px] w-[20px]"
                        />
                    </button>

                    

                    <button className="rounded-md p-2 text-zinc-600 hover:bg-zinc-100">
                        <Menu className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
