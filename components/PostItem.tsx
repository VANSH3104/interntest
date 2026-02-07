
import Image from 'next/image';
import { MoreVertical, ThumbsUp, MessageSquare, Bookmark, Send } from 'lucide-react';

export default function PostItem() {
    return (
        <div className="w-full  mx-auto bg-white rounded-[6px] border border-gray-200 shadow-sm p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-100">
                        <Image
                            src="/images/girl.png"
                            alt="User Avatar"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">Emma wilson</h3>
                        <p className="text-xs text-gray-500">Product Designer, Sloth UI</p>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </div>

            {/* Content Text */}
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
                This piece is a reflection of everything we carry inside — joy, chaos, calm, wonder. Art, for me, is a bridge between what we feel and what we see. <span className="text-blue-600 cursor-pointer">#EmotionalArt</span> <span className="text-blue-600 cursor-pointer">#Inspiration</span> <span className="text-blue-600 cursor-pointer">#ArtLovers</span>
            </p>

            {/* Post Image */}
            <div className="relative w-full h-[300px] mb-4 rounded-lg overflow-hidden ">
                <Image
                    src="/images/boat111.png"
                    alt="Post Content"
                    fill
                    className="object-cover"
                    priority
                />
            </div>


            {/* Action Bar */}
            <div className="flex items-center justify-between px-2 pt-2 border-t border-gray-100">
                <div className="flex items-center gap-10">
                    <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
                        <ThumbsUp className="w-5 h-5" />
                        <span className="text-xs font-medium">12 Likes</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
                        <MessageSquare className="w-5 h-5" />
                        <span className="text-xs font-medium">25 Comments</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors">
                        <Image
                            src="/images/share.png"
                            alt="Share Icon"
                            width={20}
                            height={20}
                            className="w-5 h-5 filter grayscale brightness-75 opacity-80"
                        />

                        <span className="text-xs font-medium">186 Share</span>
                    </button>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                    <Bookmark className="w-5 h-5" />
                </button>
            </div>

            {/* Comment Section */}
            <div className="mt-6 flex items-center gap-4">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-gray-100">
                    <Image
                        src="/images/girl.png"
                        alt="My Avatar"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder="Write your comments..."
                        className="w-full h-[45px] bg-gray-50 border border-gray-200 rounded-[10px] pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-700 placeholder-gray-500"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-700">
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>

        </div>
    );
}
