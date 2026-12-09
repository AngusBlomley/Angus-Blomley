import { FaChrome, FaPlay } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { LuBookOpen, LuGift, LuGlobe, LuUserCheck } from "react-icons/lu";

/**
 * A scaled-down copy of the Vocabo website's hero, built in code so its icon
 * floats and its sparkles turn as they do on the real site.
 */
export function VocaboMiniWebsite({ rating }: { rating: number }) {
  return (
    <div
      className="bg-gradient-to-r from-blue-50 to-purple-50 overflow-hidden scale-[0.44] origin-top-left flex items-center"
      style={{ width: "227.3%", height: "227.3%" }}
    >
      <div className="w-full max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between gap-12">
          <div className="flex flex-col w-3/5">
            <h1 className="text-5xl font-bold leading-tight mb-4 text-gray-900">
              Master vocabulary while you browse
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-md">
              Vocabo is a free Chrome extension that replaces words on the
              pages you read with their translation in the language
              you&apos;re learning.
            </p>
            <div className="flex gap-4 mb-6">
              <span className="w-[230px] px-6 py-3 bg-vocabo-gradient text-white rounded-xl font-semibold shadow-md flex items-center justify-center">
                <FaChrome className="mr-2 h-4 w-4" aria-hidden="true" />
                Add to Chrome
              </span>
              <span className="w-[230px] px-6 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-semibold shadow-md flex items-center justify-center">
                <FaPlay className="mr-2 h-3 w-3" aria-hidden="true" />
                Watch Demo
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <span className="text-yellow-500 tracking-tight">★★★★★</span>
              <span>{rating.toFixed(1)}/5 on Chrome Web Store</span>
            </div>
          </div>

          <div className="w-2/5 flex justify-end">
            <div className="relative motion-safe:animate-float">
              <div className="w-72 h-72 bg-vocabo-gradient rounded-2xl flex items-center justify-center shadow-2xl">
                <LuBookOpen className="w-36 h-36 text-white" aria-hidden="true" />
              </div>
              <HiSparkles
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-12 h-12 text-vocabo-secondary motion-safe:animate-sparkle"
              />
              <HiSparkles
                aria-hidden="true"
                className="absolute -bottom-2 -left-4 w-10 h-10 text-vocabo-primary motion-safe:animate-sparkle"
                style={{ animationDelay: "1s" }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-10">
          <div className="p-6 bg-white/80 rounded-xl shadow-lg flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4">
              <LuGlobe className="w-7 h-7 text-vocabo-primary" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-gray-900">249+ Languages</h3>
            <p className="text-sm text-gray-600 leading-relaxed">Spanish, Japanese, Arabic and 249+ others.</p>
          </div>
          <div className="p-6 bg-white/80 rounded-xl shadow-lg flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <LuGift className="w-7 h-7 text-green-600" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-gray-900">Completely Free</h3>
            <p className="text-sm text-gray-600 leading-relaxed">No premium tiers, no subscriptions, no ads.</p>
          </div>
          <div className="p-6 bg-white/80 rounded-xl shadow-lg flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mb-4">
              <LuUserCheck className="w-7 h-7 text-vocabo-secondary" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-gray-900">No Sign Up!</h3>
            <p className="text-sm text-gray-600 leading-relaxed">Install and start learning immediately.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
