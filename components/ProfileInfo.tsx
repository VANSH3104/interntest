import Image from "next/image";
import { Heart, Star, ChevronDown } from "lucide-react";

export default function ProfileInfo() {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full flex gap-5">

        {/* LEFT COLUMN */}
        <div className="flex-[0.5925] h-full bg-white rounded-[6px] overflow-hidden flex flex-col">

          {/* 🔹 SECTION 1: PROFILE CARD */}
          <div className="p-7">
            <div className="flex flex-col items-center text-center gap-3 px-5 ">

              {/* Profile Image */}
              <div className="relative pt-14">
                <div className="relative w-[105px] h-[101px] rounded-[179.26px] overflow-hidden border-[1px] border-purple-500 shadow-sm">
                  <Image
                    src="/images/user.png"
                    alt="Profile Image"
                    width={105}
                    height={101}
                    className="object-cover w-full h-full"
                  />
                </div>
                {/* Online dot */}
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-purple-500 rounded-full border-2 border-white" />
              </div>

              {/* Name & Username */}
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Suraj Pandya
                </h2>
                <p className="text-sm text-gray-500">@suraj_pandya_123</p>
                <p className="text-sm text-gray-500">
                  UK, London Metropolitan
                </p>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div className="text-center">
                  <p className="font-bold text-gray-900">548</p>
                  <p className="text-xs text-gray-500">Post</p>
                </div>

                <div className="w-px bg-gray-300" />

                <div className="text-center">
                  <p className="font-bold text-gray-900">12.7k</p>
                  <p className="text-xs text-gray-500">Followers</p>
                </div>

                <div className="w-px bg-gray-300" />

                <div className="text-center">
                  <p className="font-bold text-gray-900">221</p>
                  <p className="text-xs text-gray-500">Following</p>
                </div>
              </div>

            </div>
          </div>
          <div className="p-6 space-y-8 overflow-y-auto">

            {/* About Me */}
            <section>
              <h3 className="font-inter font-medium text-lg ">
                About me
              </h3>
              <div className="pt-2">
                <p className="text-gray-600 leading-relaxed mb-2 text-sm">
                  Hi there! I'm Suraj Pandya — an AI enthusiast, deep thinker,
                  artist at heart, and passionate content writer.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Whether it's translating complex ideas into compelling words
                  or diving into AI, my work is driven by curiosity.
                </p>
              </div>
            </section>

            {/* Favourite Art Styles */}
            <section>
              <h3 className="font-inter font-medium text-lg">
                My Favourite Art Styles
              </h3>

              <div className="flex flex-wrap gap-4 mt-3">
                {[
                  'Surrealism',
                  'Abstract Expressionism',
                  'Conceptual Portraits',
                  'Minimalism',
                ].map((style) => (
                  <div
                    key={style}
                    className="flex font-inter items-center gap-2 text-sm text-gray-700 font-light"
                  >
                    <Image
                      src="/images/star.png"
                      alt={style}
                      width={20}
                      height={20}
                    />
                    <span>{style}</span>
                  </div>
                ))}
              </div>
            </section>


          </div>
        </div>


        {/* RIGHT COLUMN */}
        <div className="flex-[0.4075] h-[800px] bg-white rounded-[6px] border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="flex border-b border-gray-200">
            <button className="flex-1 py-4 text-sm font-semibold border-b-2 border-blue-600 text-gray-900">
              Favourite Artworks
            </button>
            <button className="flex-1 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors border-b border-gray-200">
              Favourite Collections
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {[1, 2, 3].map((item, index) => (
              <div key={item} className="p-4 border-b border-gray-100/80 hover:bg-gray-50/50 transition-colors group">
                {/* Header: Image + Details + Heart */}
                <div className="flex gap-2 relative">
                  {/* Image */}
                  <div className="relative w-[144px] h-[87px] rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src="/images/boat.png"
                      alt="Artwork"
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          Boat in Pond
                        </h4>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Ux Pilot Monet, 1919
                        </p>
                      </div>
                      <button className="text-red-500 hover:scale-110 transition-transform">
                        <Heart className="w-5 h-5 fill-current" />
                      </button>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4].map((star) => (
                        <Star key={star} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                      <div className="relative w-3.5 h-3.5">
                        <Star className="w-3.5 h-3.5 text-yellow-400 absolute top-0 left-0" />
                        <div className="absolute top-0 left-0 w-[50%] h-full overflow-hidden">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        </div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 ml-1">4.5</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="px-2.5 py-1 bg-[#DDE6F0] text-xs font-medium text-gray-700 rounded-md">
                        Abstract Artcrafts
                      </span>
                      <span className="px-2.5 py-1 bg-[#DDE6F0] text-xs font-medium text-gray-700 rounded-md">
                        Contemporary
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="mt-4 pl-3 relative w-[344px]">
                  <span className="absolute -top-1 -left-1 text-4xl text-blue-500 leading-none ">&ldquo;</span>
                  <p className="text-[8.76px] text-blue-500 italic font-medium leading-relaxed pl-1">
                    I love the dreamy quality and use of light in this piece, The way light dances through it feels like quiet magic.
                    <span className="text-4xl leading-none align-ri ml-1">&rdquo;</span>
                  </p>
                </div>

                {/* Footer */}
                <div className="mt-3 pt-3 flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 font-medium">
                    Rated on March 15, 2025
                  </span>
                </div>
              </div>
            ))}

            {/* View More */}
            <button className="w-full py-4 flex items-center justify-center gap-2 text-gray-400 hover:text-gray-600 transition-colors border-t border-gray-100">
              <span className="font-medium text-sm">View More</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
