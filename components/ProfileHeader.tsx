import Image from 'next/image';
import { Open_Sans } from 'next/font/google';

const openSans = Open_Sans({
    subsets: ['latin'],
    weight: ['600'],
    display: 'swap',
});

export default function ProfileHeader() {
    return (
        <div className="relative w-full mx-auto mb-24">
            {/* Background Banner */}
            <div
                className="relative w-full h-[281px] rounded-[16px] overflow-hidden shadow-[0px_20px_27px_0px_#0000000D]"
            >
                <Image
                    src="/images/background.png"
                    alt="Profile Background"
                    fill
                    className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-300"
                    priority
                />
            </div>

            {/* Floating Profile Card */}
            <div
                className="absolute left-[50%] -translate-x-1/2 -bottom-[60px] w-[95%] lg:w-[971px] h-auto lg:h-[122px] bg-white/80 backdrop-blur-sm rounded-[16px] shadow-lg flex flex-col md:flex-row items-center justify-between p-4 md:px-8 border border-white/50"
            >
                <div className="flex items-center gap-4">
                    <div className="relative w-[78px] h-[74px] rounded-[179.26px] overflow-hidden border-[1px] border-purple-500 shadow-sm">
                        <Image
                            src="/images/user.png"
                            alt="Profile Image"
                            width={105}
                            height={101}
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <div className="flex flex-col">
                        <h2 className={`${openSans.className} text-[20px] font-semibold leading-[27.5px] tracking-normal align-middle text-gray-800`}>Suraj Pandya</h2>
                        <span className="text-sm text-gray-500">AI Enthusiast</span>
                    </div>
                    <button className="ml-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg shadow-md transition-colors">
                        + AI Photo Manager
                    </button>
                </div>

                <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <div className="text-center">
                        <span className="block font-bold text-lg text-gray-800">548</span>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">Post</span>
                    </div>
                    <div className="mt-5 w-px h-10 border-l border-zinc-200 dark:border-zinc-700 mb-4 opacity-50"></div>

                    <div className="text-center">
                        <span className="block font-bold text-lg text-gray-800">12.7k</span>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">Followers</span>
                    </div>
                    <div className="mt-5 w-px h-10 border-l border-zinc-200 dark:border-zinc-700 mb-4 opacity-50"></div>

                    <div className="text-center">
                        <span className={`block font-bold text-lg text-gray-800`}>221</span>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">Following</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
