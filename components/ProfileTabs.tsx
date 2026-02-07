'use client';

import Image from 'next/image';
import { Search } from 'lucide-react';

interface ProfileTabsProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export default function ProfileTabs({ activeTab, onTabChange }: ProfileTabsProps) {
    const tabs = [
        { id: 'profile', label: 'Profile', icon: "/images/profile.png" },
        { id: 'post', label: 'Post', icon: "/images/post.png" },
        { id: 'followers', label: 'Followers', icon: "/images/profile.png" },
        { id: 'following', label: 'Following', icon: "/images/profile.png" },
    ];

    return (
        <div className="w-full mx-auto mt-20 mb-6 bg-white">
            <div className="flex flex-col md:flex-row items-center justify-between py-2">
                <div className="flex items-center gap-8 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                    <div className='px-3 gap-2 flex'>
                        {tabs.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => onTabChange(tab.id)}
                                    className={`flex items-center gap-2 p-3 text-sm font-semibold transition-colors  ${isActive
                                        ? 'text-blue-800 rounded-2xl bg-gray-50 border-gray-200 border'
                                        : 'text-gray-500 hover:text-gray-800'
                                        }`}
                                >
                                    <div
                                        className={`w-4 h-4 drop-shadow-sm ${isActive ? 'bg-blue-800' : 'bg-gray-500'}`}
                                        style={{
                                            maskImage: `url(${tab.icon})`,
                                            maskSize: 'contain',
                                            maskRepeat: 'no-repeat',
                                            maskPosition: 'center',
                                            WebkitMaskImage: `url(${tab.icon})`,
                                            WebkitMaskSize: 'contain',
                                            WebkitMaskRepeat: 'no-repeat',
                                            WebkitMaskPosition: 'center',
                                        }}
                                    />
                                    {tab.label}

                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="relative w-full md:w-[310px] mt-4 md:mt-0 p-2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search Followers ..."
                        className="w-full h-[28px] pl-9 pr-4 bg-gray-50 border-[0.65px] border-gray-200 rounded-[6px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-400"
                    />
                </div>
            </div>
        </div>
    );
}
