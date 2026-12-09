import {
  FaCamera,
  FaCheck,
  FaClock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaStar,
} from "react-icons/fa";

/** The made-up business shown in the example layout. */
export interface ExampleSite {
  name: string;
  headline: string;
  /** One or two short sentences under the headline. */
  blurb: string;
  /** A shorter version that fits the phone screen. */
  phoneBlurb: string;
  services: [string, string, string];
  /** The button a customer would press, e.g. "Call now" or "Book online". */
  action: string;
  /** Heading above the photo squares on the phone, e.g. "Recent jobs". */
  photosLabel: string;
  hours: string;
  areas: string;
}

export const plumbingExample: ExampleSite = {
  name: "Example Plumbing",
  headline: "Plumbing and heating in Bangor",
  blurb: "Boilers, bathrooms and repairs. Same-day call-outs across North Down.",
  phoneBlurb: "Boilers, bathrooms and repairs. Same-day call-outs.",
  services: ["Boiler service and repair", "Bathroom refits", "Leaks and emergencies"],
  action: "Call now",
  photosLabel: "Recent jobs",
  hours: "Open today, 8am to 6pm",
  areas: "Bangor, Holywood and Donaghadee",
};

/** The same example site as it looks in a browser on a computer. Drawn in code. */
function ExampleDesktop({ site }: { site: ExampleSite }) {
  return (
    <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/10 dark:ring-white/10 bg-white text-gray-900">
      <div aria-hidden="true" className="h-9 px-3 flex items-center gap-1.5 bg-gray-200">
        <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
        <span className="ml-3 flex-1 max-w-xs h-5 px-3 rounded-full bg-white text-[10px] leading-5 text-gray-500">
          your-business.co.uk
        </span>
      </div>
      <div className="px-6 py-3 flex items-center justify-between border-b border-gray-200">
        <span className="font-semibold text-sm">{site.name}</span>
        <span className="hidden sm:flex items-center gap-5 text-xs text-gray-600">
          <span>Services</span>
          <span>Reviews</span>
          <span>Areas</span>
          <span>Contact</span>
        </span>
        <span className="flex items-center gap-2 rounded-full bg-gray-900 text-white text-xs font-medium px-3 py-1.5">
          <FaPhoneAlt aria-hidden="true" className="text-[10px]" />
          {site.action}
        </span>
      </div>
      <div className="grid grid-cols-[3fr_2fr] gap-6 px-6 py-7 bg-gray-100">
        <div>
          <p className="text-xl sm:text-2xl font-bold leading-snug">
            {site.headline}
          </p>
          <p className="mt-2 text-xs sm:text-sm text-gray-600">
            {site.blurb}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="flex text-amber-500 text-xs" aria-hidden="true">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </span>
            <span className="text-xs text-gray-600">Reviews from Google</span>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="min-h-[7rem] rounded-lg bg-gradient-to-br from-gray-300 to-gray-200 flex items-center justify-center text-gray-500 text-xl"
        >
          <FaCamera />
        </span>
      </div>
      <ul className="grid grid-cols-3 gap-3 px-6 py-5 text-xs">
        {site.services.map((service) => (
          <li key={service} className="rounded-lg border border-gray-200 p-3">
            <FaCheck aria-hidden="true" className="text-gray-500 mb-2" />
            {service}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The example site on a current-style phone: thin bezel, pill cut-out, status
 * bar and home bar, turned slightly in 3D. Drawn in code; the business is made up.
 */
function ExamplePhone({ site }: { site: ExampleSite }) {
  return (
    <div className="w-[280px]">
      {/* Turned slightly in 3D; it straightens a little when hovered */}
      <div className="relative [transform:perspective(1400px)_rotateY(-20deg)_rotateX(8deg)_rotateZ(2deg)] motion-safe:transition-transform motion-safe:duration-500 hover:[transform:perspective(1400px)_rotateY(-8deg)_rotateX(3deg)_rotateZ(0deg)]">
        {/* Side buttons */}
        <span aria-hidden="true" className="absolute -left-[3px] top-24 w-[3px] h-7 rounded-l bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -left-[3px] top-36 w-[3px] h-12 rounded-l bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -left-[3px] top-52 w-[3px] h-12 rounded-l bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -right-[3px] top-40 w-[3px] h-20 rounded-r bg-[#a8a39b]" />
        <span aria-hidden="true" className="absolute -right-[2px] top-[22rem] w-[2px] h-12 rounded-r bg-[#8f8a83]" />

        {/* Metal frame, then the black bezel, then the screen */}
        <div className="rounded-[3rem] p-[4px] bg-[linear-gradient(125deg,#e9e6e1_0%,#b9b4ac_18%,#8f8a83_38%,#d8d4cd_55%,#9a958d_75%,#c9c5be_100%)] shadow-[1px_1px_0_#a39e96,2px_2px_0_#99948c,3px_2px_0_#8f8a82,5px_3px_0_#827d76,7px_4px_0_#75716a,9px_5px_0_#68645e,11px_6px_0_#5a5752,40px_54px_70px_rgba(0,0,0,0.5)]">
          <div className="rounded-[2.8rem] p-[5px] bg-black ring-1 ring-inset ring-white/10">
            <div className="relative rounded-[2.55rem] overflow-hidden bg-white text-gray-900 aspect-[9/19.5] flex flex-col">
              {/* Status bar with the pill cut-out */}
              <div className="relative shrink-0 h-11 px-6 flex items-center justify-between text-[11px] font-semibold">
                <span>9:41</span>
                <span aria-hidden="true" className="absolute left-1/2 top-2.5 -translate-x-1/2 w-[76px] h-[22px] rounded-full bg-black" />
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="flex items-end gap-[2px]">
                    <span className="w-[3px] h-[4px] rounded-sm bg-gray-900" />
                    <span className="w-[3px] h-[6px] rounded-sm bg-gray-900" />
                    <span className="w-[3px] h-[8px] rounded-sm bg-gray-900" />
                    <span className="w-[3px] h-[10px] rounded-sm bg-gray-900" />
                  </span>
                  <span className="relative w-[22px] h-[11px] rounded-[3px] border border-gray-900/60">
                    <span className="absolute inset-[1px] right-[4px] rounded-[1.5px] bg-gray-900" />
                  </span>
                </span>
              </div>

              <div className="px-4 py-3 flex items-center justify-between border-b border-gray-200">
                <span className="font-semibold text-sm">{site.name}</span>
                <span className="text-[10px] uppercase tracking-wide text-gray-500">Menu</span>
              </div>
              <div className="px-4 pt-5 pb-4 bg-gray-100">
                <p className="text-lg font-bold leading-snug">
                  {site.headline}
                </p>
                <p className="mt-1 text-xs text-gray-600">
                  {site.phoneBlurb}
                </p>
                <div className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gray-900 text-white text-sm font-medium py-2.5">
                  <FaPhoneAlt aria-hidden="true" className="text-xs" />
                  {site.action}
                </div>
              </div>
              <div className="px-4 py-3 flex items-center gap-2 border-b border-gray-200">
                <span className="flex text-amber-500 text-xs" aria-hidden="true">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </span>
                <span className="text-xs text-gray-600">Reviews from Google</span>
              </div>
              <ul className="px-4 py-3 space-y-2 text-xs">
                {site.services.map((service) => (
                  <li key={service} className="flex items-center gap-2">
                    <FaCheck aria-hidden="true" className="text-[10px] text-gray-500" />
                    {service}
                  </li>
                ))}
              </ul>
              <div className="px-4 pt-1 pb-3 border-t border-gray-200">
                <p className="pt-3 text-xs font-semibold">{site.photosLabel}</p>
                <div aria-hidden="true" className="mt-2 grid grid-cols-2 gap-2">
                  <span className="h-12 rounded-lg bg-gradient-to-br from-gray-300 to-gray-200 flex items-center justify-center text-gray-500">
                    <FaCamera />
                  </span>
                  <span className="h-12 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-500">
                    <FaCamera />
                  </span>
                </div>
              </div>
              <div className="px-4 py-1.5 flex items-center gap-2 text-xs text-gray-600">
                <FaClock aria-hidden="true" />
                {site.hours}
              </div>
              <div className="px-4 py-1.5 flex items-center gap-2 text-xs text-gray-600">
                <FaMapMarkerAlt aria-hidden="true" />
                {site.areas}
              </div>

              {/* Light catching the glass */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.38)_0%,rgba(255,255,255,0.12)_22%,rgba(255,255,255,0)_38%,rgba(255,255,255,0)_100%)]"
              />

              {/* Home bar */}
              <div className="mt-auto pt-3 pb-2 flex justify-center">
                <span aria-hidden="true" className="w-28 h-1 rounded-full bg-gray-900" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The example site on a computer with the phone version in front of it. */
export function ExampleDevices({ site = plumbingExample }: { site?: ExampleSite }) {
  return (
    <figure>
      <div className="relative mx-auto max-w-3xl md:pr-28 md:pb-32">
        <ExampleDesktop site={site} />
        <div className="max-md:mt-12 max-md:flex max-md:justify-center md:absolute md:right-0 md:bottom-0 md:origin-bottom-right md:scale-[0.78]">
          <ExamplePhone site={site} />
        </div>
      </div>
      <figcaption className="mt-8 text-center text-sm opacity-60">
        An example layout on a computer and on a phone. The business is made
        up.
      </figcaption>
    </figure>
  );
}
