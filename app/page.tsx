'use client';

import { useState } from 'react';
import ProfileHeader from '../components/ProfileHeader';
import ProfileTabs from '../components/ProfileTabs';
import ProfileInfo from '../components/ProfileInfo';
import Link from 'next/link'; // Not needed but keeping existing imports if any
import FollowersList from '../components/FollowersList';
import PostItem from '../components/PostItem';

export default function Home() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      <main className="container mx-auto  pt-4">
        <ProfileHeader />

        <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-5">
          {activeTab === 'profile' && <ProfileInfo />}
          {activeTab === 'followers' && <FollowersList type="followers" />}
          {activeTab === 'following' && <FollowersList type="following" />}
          {activeTab === 'post' && (
            <div className="flex flex-col gap-3 items-center">
              <PostItem />
              <PostItem />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
