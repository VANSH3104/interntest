import Image from 'next/image';

interface FollowersListProps {
    type: 'followers' | 'following';
}

export default function FollowersList({ type }: FollowersListProps) {
    const followers = [
        { id: 1, name: 'emma_ 25', username: 'Emma Wilson', image: '/images/girl.png' },
        { id: 2, name: 'emma_ 25', username: 'Emma Wilson', image: '/images/girl.png' },
        { id: 3, name: 'emma_ 25', username: 'Emma Wilson', image: '/images/girl.png' },
        { id: 4, name: 'emma_ 25', username: 'Emma Wilson', image: '/images/girl.png' },
        { id: 5, name: 'emma_ 25', username: 'Emma Wilson', image: '/images/girl.png' },
        { id: 6, name: 'emma_ 25', username: 'Emma Wilson', image: '/images/girl.png' },
        { id: 7, name: 'emma_ 25', username: 'Emma Wilson', image: '/images/girl.png' },
    ];

    const isFollowingByType = type === 'following';

    return (
        <div className="w-full mx-auto bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">
                    {isFollowingByType ? 'Following' : 'Followers'}
                </h3>
            </div>
            <div className="divide-y divide-gray-100">
                {followers.map((follower) => (
                    <div key={follower.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 rounded-full overflow-hidden">
                                <Image
                                    src={follower.image}
                                    alt={follower.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-gray-900">{follower.name}</h4>
                                <p className="text-xs text-gray-500">{follower.username}</p>
                            </div>
                        </div>
                        <button className="px-4 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors">
                            {isFollowingByType ? 'Following' : 'Follower'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
