import type { IconType } from "react-icons";
import {
  FaBolt,
  FaCalendarCheck,
  FaCamera,
  FaCar,
  FaCertificate,
  FaChargingStation,
  FaClock,
  FaCut,
  FaFileAlt,
  FaFire,
  FaHome,
  FaIdBadge,
  FaListUl,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTag,
  FaUsers,
} from "react-icons/fa";
import type { ExampleSite } from "@/components/websites/ExampleDevices";

/**
 * One entry per page under /websites/<slug>. Each trade has its own searches,
 * its own list of what the site needs, its own pages and its own questions.
 * To add a trade, add an entry here: the page, the links to it and the
 * sitemap entry all follow from this list.
 */
export interface Trade {
  slug: string;
  /** Plural, lower case, as it reads in a sentence: "garages". */
  name: string;
  /** Short label for links and the footer: "Garages". */
  label: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  /** The kind of thing a customer types into Google. Examples, not measured figures. */
  searches: string[];
  searchesNote: string;
  needsIntro: string;
  needs: { icon: IconType; title: string; text: string }[];
  pagesIntro: string;
  pages: [string, string][];
  listingIntro: string;
  listing: [string, string][];
  questions: [string, string][];
  example: ExampleSite;
}

export const trades: Trade[] = [
  {
    slug: "garages",
    name: "garages",
    label: "Garages",
    title: "Websites for garages in Bangor and North Down · Angus Blomley",
    description:
      "Websites for independent garages and mechanics in Bangor, Newtownards and North Down: a page for each job you do, MOT preparation explained, and a book-in form that works while you're under a car.",
    heading: "Websites for garages and mechanics",
    intro:
      "A driver with a warning light on doesn't search for a garage by name. They search for the job, in their town, on their phone. I build garage websites that answer that search and make it easy to book the car in.",
    searches: [
      "car service Bangor",
      "MOT preparation Newtownards",
      "brake repair near me",
      "clutch replacement Holywood",
      "car diagnostics Bangor",
      "garage open Saturday",
    ],
    searchesNote:
      "Nearly all of them name a job. A site with one page that says \"all repairs undertaken\" gives Google nothing to match against any of them.",
    needsIntro:
      "Most garage sites I look at are a logo, a phone number and a list of car badges. These are the things that bring in work.",
    needs: [
      {
        icon: FaListUl,
        title: "A page for each job",
        text: "Servicing, brakes, clutches, tyres, diagnostics and air conditioning each get their own page, because each one is its own search.",
      },
      {
        icon: FaFileAlt,
        title: "MOT preparation, explained",
        text: "In Northern Ireland the test is done at a government test centre, not at a garage. Say plainly what you do: a pre-MOT check, the repairs, and whether you take the car to the test.",
      },
      {
        icon: FaCalendarCheck,
        title: "A book-in form",
        text: "Registration, what's wrong, and which day suits. It takes the enquiry while you're under a car, and you ring back when your hands are clean.",
      },
      {
        icon: FaCar,
        title: "What you work on",
        text: "Makes you specialise in, vans, 4x4s, hybrids and electric cars. People with an unusual car search for someone who knows it.",
      },
      {
        icon: FaPhoneAlt,
        title: "Tap to call, at the top",
        text: "Someone broken down is on a phone at the roadside. The number is one tap away on every page.",
      },
      {
        icon: FaMapMarkerAlt,
        title: "Finding you and dropping off",
        text: "A map, where to park, opening hours, and whether there is a courtesy car, a lift home or key drop-off out of hours.",
      },
    ],
    pagesIntro: "A typical garage site, which you can cut down or add to.",
    pages: [
      ["Home", "What you do, where you are, and the book-in button."],
      ["Servicing", "What an interim and a full service include, and how long you need the car."],
      ["MOT preparation", "The pre-test check, common reasons cars fail, and how the day works."],
      ["Repairs", "Brakes, clutches, exhausts, suspension and diagnostics, each with its own section or page."],
      ["About and reviews", "Who works on the car, how long you've been there, and what customers say on Google."],
      ["Book in", "The form, the phone number, the map and the hours."],
    ],
    listingIntro:
      "For \"garage near me\" searches the map results come first, and those come from your Google Business Profile, not your website. I set both up to match.",
    listing: [
      ["Lead with your main work", "Google lets you choose one main category and several extra ones. A garage that mostly services and repairs should lead with car repair, even if it also sells tyres."],
      ["List the jobs as services", "Each service you add to the listing is one more search it can show for."],
      ["Photos of the front and the workshop", "So a new customer recognises the building when they pull up, and can see the place is real and tidy."],
      ["Ask for a review at collection", "The moment someone gets their keys back is the best time to ask. I give you a short link and a card to hand over."],
    ],
    questions: [
      [
        "I'm booked up most weeks already. Why would I want more enquiries?",
        "You may not need more. You may want better ones: more servicing and fewer distress jobs, or cover for the quiet weeks after Christmas. A site lets you push the work you want by giving it the most space.",
      ],
      [
        "Can customers book a slot online?",
        "The site takes a booking request: the registration, the problem and a preferred day, which you confirm by phone or text. That suits most garages, because you need to know the job before you promise a time. A live diary is possible too, and I'd price that separately.",
      ],
      [
        "Should I put my prices on the site?",
        "It's your decision. Fixed jobs such as a service or a pre-MOT check do well with a \"from\" price, because it saves a phone call. Repairs can't be priced unseen, so the site says you'll quote after a look.",
      ],
      [
        "I'm a mobile mechanic with no premises. Does this still work?",
        "Yes. The site lists the towns you cover instead of an address, and your Google listing is set up as a business that travels to customers, so your home address stays private.",
      ],
    ],
    example: {
      name: "Example Motors",
      headline: "Car servicing and repairs in Bangor",
      blurb: "Servicing, brakes, clutches and MOT preparation for all makes.",
      phoneBlurb: "Servicing, repairs and MOT preparation.",
      services: ["Full and interim servicing", "MOT preparation", "Brakes and clutches"],
      action: "Call to book in",
      photosLabel: "The workshop",
      hours: "Open today, 8.30am to 5.30pm",
      areas: "Bangor, Donaghadee and Groomsport",
    },
  },
  {
    slug: "plumbers",
    name: "plumbers and heating engineers",
    label: "Plumbers",
    title: "Websites for plumbers in Bangor and North Down · Angus Blomley",
    description:
      "Websites for plumbers and heating engineers in Bangor, Holywood and Newtownards: gas and oil boiler work on their own pages, your registration numbers on show, and quotes from a photo.",
    heading: "Websites for plumbers and heating engineers",
    intro:
      "Plumbing work arrives in two ways. One is a leak that needs somebody today. The other is a boiler or a bathroom that someone has been pricing up for a month. I build plumbers' websites that handle both, without your phone ringing at 2am unless you want it to.",
    searches: [
      "emergency plumber Bangor",
      "oil boiler service Newtownards",
      "gas boiler installation Holywood",
      "bathroom fitter near me",
      "boiler repair Donaghadee",
      "plumber for leaking radiator",
    ],
    searchesNote:
      "Notice that oil and gas are separate searches. Much of Northern Ireland still heats with oil, while Bangor, Holywood and Newtownards also have mains gas, so a plumber here is often asked for both.",
    needsIntro:
      "A plumber's site has to earn trust fast, because the customer is letting a stranger work on their heating.",
    needs: [
      {
        icon: FaFire,
        title: "Gas and oil kept apart",
        text: "A section each for gas boilers and oil boilers: servicing, repairs and replacements. People search by the fuel they have.",
      },
      {
        icon: FaIdBadge,
        title: "Your registration numbers",
        text: "Your Gas Safe number, and OFTEC if you work on oil, shown where a customer can check them. For gas work it's the law, and careful customers look.",
      },
      {
        icon: FaClock,
        title: "Urgent and planned, split",
        text: "A clear line for emergencies, with the hours you answer it. Everything else goes to a form, so a bathroom enquiry doesn't interrupt a job.",
      },
      {
        icon: FaCamera,
        title: "Quotes from a photo",
        text: "Customers send a picture of the boiler, the leak or the bathroom with their enquiry. You can often price it without a visit.",
      },
      {
        icon: FaMapMarkerAlt,
        title: "The towns you cover, by name",
        text: "Emergency searches name a town. Each place you'll travel to is written on the site, not just \"North Down\".",
      },
      {
        icon: FaHome,
        title: "Finished bathrooms",
        text: "Before and after photos of your own jobs. For a refit, people buy what they can see.",
      },
    ],
    pagesIntro: "A typical plumber's site, which you can cut down or add to.",
    pages: [
      ["Home", "What you do, the towns you cover, and the two ways to reach you."],
      ["Boilers and heating", "Gas and oil: servicing, breakdowns, replacements and what's involved in each."],
      ["Bathrooms", "Refits and wet rooms, with photos of finished work."],
      ["Repairs and emergencies", "Leaks, burst pipes, no heating or hot water, and when you answer the phone."],
      ["Reviews", "What customers have said on Google, with a link so people can read them all."],
      ["Get a quote", "The form with photo upload, and the phone number."],
    ],
    listingIntro:
      "Most plumbers work from a van and a house, and Google has a setting for exactly that.",
    listing: [
      ["Hide the home address", "The listing is set as a business that travels to its customers. It shows the towns you cover and keeps your address off the map."],
      ["Plumber and heating, both", "Plumber as the main category, with heating added, so you can show for boiler searches as well as leaks."],
      ["Honest hours", "Google tells searchers whether you're open now. Only list 24 hours if you really answer at night, or you'll collect bad reviews for missed calls."],
      ["A photo from each good job", "Added regularly. A listing with recent photos looks like a business that is still trading."],
    ],
    questions: [
      [
        "I don't want calls in the middle of the night. Will a website bring them?",
        "Only if you ask for them. The site states the hours you answer the phone. Outside those hours the form takes the details, and you ring back in the morning.",
      ],
      [
        "I work from home. Will my address be on the internet?",
        "No. The site lists the towns you cover, and your Google listing is set up without a street address.",
      ],
      [
        "I already pay a trades directory for leads. Do I need my own site as well?",
        "A directory shows you in a list beside your competitors, and it stops when you stop paying. Your own site belongs to you and only shows you. Plenty of trades keep both, and use the site to check which one brings the better jobs.",
      ],
      [
        "Most of my work is oil boilers. Can the site be about that?",
        "Yes, and it should be. A site that is clearly about oil boiler servicing and repair in your towns has a better chance for those searches than one that lists every plumbing job equally.",
      ],
    ],
    example: {
      name: "Example Plumbing",
      headline: "Plumbing and heating in Bangor",
      blurb: "Gas and oil boilers, bathrooms and repairs across North Down.",
      phoneBlurb: "Gas and oil boilers, bathrooms and repairs.",
      services: ["Boiler service and repair", "Bathroom refits", "Leaks and emergencies"],
      action: "Call now",
      photosLabel: "Recent jobs",
      hours: "Phones answered 8am to 6pm",
      areas: "Bangor, Holywood and Donaghadee",
    },
  },
  {
    slug: "electricians",
    name: "electricians",
    label: "Electricians",
    title: "Websites for electricians in Bangor and North Down · Angus Blomley",
    description:
      "Websites for electricians in Bangor, Belfast and North Down: a page for each job worth having, from fuse boards to EV chargers and landlord reports, with your registration where customers can check it.",
    heading: "Websites for electricians",
    intro:
      "Electrical work has changed. Alongside sockets and rewires there are car chargers, landlord inspections and fuse board upgrades, and each is searched for by name. I build electricians' websites with a page for each job you want more of.",
    searches: [
      "electrician Bangor",
      "EV charger installation Northern Ireland",
      "fuse board replacement Holywood",
      "landlord electrical report Belfast",
      "emergency electrician near me",
      "outdoor lighting electrician",
    ],
    searchesNote:
      "The plain search, \"electrician Bangor\", is the one every electrician competes for. The specific ones have fewer sites answering them, which gives a small business a better chance.",
    needsIntro:
      "A customer can't judge wiring. They judge whether you look qualified, careful and easy to deal with.",
    needs: [
      {
        icon: FaHome,
        title: "Homes, businesses or both",
        text: "Said in the first line. A homeowner and a shop fitter want different things, and each should know at once that they're in the right place.",
      },
      {
        icon: FaChargingStation,
        title: "A page for car chargers",
        text: "Which chargers you fit, what the customer needs at home, and a form that asks for a photo of the fuse board and the parking space.",
      },
      {
        icon: FaCertificate,
        title: "The paperwork, in plain English",
        text: "What certificate comes with a new circuit or fuse board, and what an inspection report covers. Landlords and people selling a house search for exactly this.",
      },
      {
        icon: FaIdBadge,
        title: "Who you're registered with",
        text: "Your scheme, such as NICEIC or NAPIT, with your number, so a customer can look you up.",
      },
      {
        icon: FaBolt,
        title: "No power? Ring this number",
        text: "Whether you take urgent calls and at what hours, kept apart from quote requests for planned work.",
      },
      {
        icon: FaCamera,
        title: "Neat work, photographed",
        text: "A tidy fuse board before and after says more about your standards than any paragraph could.",
      },
    ],
    pagesIntro: "A typical electrician's site, which you can cut down or add to.",
    pages: [
      ["Home", "Who you work for, the towns you cover, and how to reach you."],
      ["Work in homes", "Rewires, fuse boards, extra sockets, lighting and fault finding."],
      ["Car chargers", "What you fit, what it involves, and the photo quote form."],
      ["Landlords and inspections", "What a report covers, how long it takes, and what happens if something fails."],
      ["Commercial work", "Shops, offices and units, if you want that work. Left out if you don't."],
      ["Contact", "The quote form, the phone number and your registration details."],
    ],
    listingIntro:
      "Your Google listing is what shows on the map when someone searches nearby. It needs to say the same things as the site.",
    listing: [
      ["Add what you specialise in", "Electrician as the main category, with a second one for car charger installation if you fit them."],
      ["Fill in the services list", "Fuse boards, rewires, inspections and chargers each added as a service, with a line describing them."],
      ["Cover area, not a street", "The towns you travel to, with your home address kept off the map if you work from the house."],
      ["Reply to every review", "A short, polite reply to each review, good or bad, shows the next customer how you deal with people. I show you how."],
    ],
    questions: [
      [
        "Most of my work comes from builders and letting agents, not the public. Is a website worth it?",
        "Then the site has a different job. An agent or a contractor checks you before they pass you work: are you registered, are you insured, have you done this before. A small site that answers those three questions is enough.",
      ],
      [
        "Should the site list every job I can do?",
        "No. Lead with the work you want more of and give it the most room. A long list of thirty jobs reads the same as every other electrician's site.",
      ],
      [
        "I'm one person with a van. Will a website make me look like something I'm not?",
        "It shouldn't, and I won't write it that way. Many customers prefer to know exactly who is coming to the house. The site says it's you, shows your face if you're happy with that, and gives your registration.",
      ],
      [
        "Can people send photos so I can quote without a visit?",
        "Yes. The quote form takes photos, which works well for fuse boards and car chargers, where one picture tells you most of what you need.",
      ],
    ],
    example: {
      name: "Example Electrical",
      headline: "Electrician in Bangor and North Down",
      blurb: "Fuse boards, rewires, car chargers and landlord reports.",
      phoneBlurb: "Fuse boards, rewires and car chargers.",
      services: ["Fuse board upgrades", "Car charger installation", "Landlord inspection reports"],
      action: "Call for a quote",
      photosLabel: "Recent work",
      hours: "Phones answered 8am to 6pm",
      areas: "Bangor, Holywood and Belfast",
    },
  },
  {
    slug: "hairdressers",
    name: "hairdressers and barbers",
    label: "Hairdressers and barbers",
    title: "Websites for hairdressers and barbers in Bangor · Angus Blomley",
    description:
      "Websites for hair salons and barbers in Bangor, Holywood and North Down: a price list Google can read, a book button that uses the booking system you already have, and your best work up front.",
    heading: "Websites for hairdressers and barbers",
    intro:
      "Your regulars find you on Instagram. Someone new to the town doesn't follow you yet, so they search Google, and what they want to know is simple: what you charge, when you're open and how to book. I build salon and barber websites that answer those three things on the first screen.",
    searches: [
      "hairdresser Bangor",
      "barber near me open now",
      "balayage Holywood",
      "kids haircut Newtownards",
      "wedding hair County Down",
      "walk-in barber Bangor",
    ],
    searchesNote:
      "Half of these name a service and the other half are about whether you're open. That is why the price list and the opening hours matter more on a salon site than anything else.",
    needsIntro:
      "A salon site isn't there to explain what a haircut is. It's there to remove every reason not to book.",
    needs: [
      {
        icon: FaCalendarCheck,
        title: "A book button on every page",
        text: "It opens the booking system you already use, such as Fresha, Booksy or Treatwell. Nothing changes behind the desk.",
      },
      {
        icon: FaTag,
        title: "Prices as real text",
        text: "Not a photo of the board on the wall. Google reads words, not pictures of words, and a photo of a price list is hard to read on a phone.",
      },
      {
        icon: FaClock,
        title: "Opening hours that are right",
        text: "Late nights, Mondays and bank holidays, matching your Google listing exactly. \"Open now\" searches depend on it.",
      },
      {
        icon: FaCamera,
        title: "Your best work, chosen",
        text: "A dozen photos you pick, sized to load fast, with a link to Instagram for the rest.",
      },
      {
        icon: FaUsers,
        title: "Who's in the chairs",
        text: "Each stylist or barber and what they're known for: colour, curls, fades, children's cuts. People book a person as much as a place.",
      },
      {
        icon: FaCut,
        title: "Walk-in or by appointment",
        text: "Said plainly, along with parking and step-free access. They are small questions that decide whether someone turns up.",
      },
    ],
    pagesIntro: "A typical salon or barber site. A walk-in barber may only need the first two.",
    pages: [
      ["Home", "The look of the place, the hours, and the book button."],
      ["Services and prices", "The full list as text, grouped the way customers think: cuts, colour, styling, children."],
      ["The team", "A photo and a few lines on each person."],
      ["Gallery", "Your chosen photos, and the link to Instagram."],
      ["Find us", "Map, parking, hours and how to book."],
    ],
    listingIntro:
      "For a salon, the Google listing does a lot of the work, because \"near me\" and \"open now\" searches are answered straight from it.",
    listing: [
      ["Hair salon or barber shop", "They are different categories, and a search for a barber mostly shows barber shops. I make sure you're in the right one."],
      ["The booking link", "Your listing can carry a book button of its own, pointing at the same booking page as the site."],
      ["Holiday hours", "Set ahead for Christmas and bank holidays, so nobody arrives at a locked door and leaves a one-star review."],
      ["New photos often", "A listing with recent photos looks like a busy salon, and for you that is easy: one good photo from the week's work."],
    ],
    questions: [
      [
        "All my clients book through Instagram. Why would I need a website?",
        "Instagram reaches people who already follow you. A person who has just moved to the area searches Google, where the results are a map and websites. The site and your Instagram link to each other, so each one feeds the other.",
      ],
      [
        "I use a booking app. Do I have to change it?",
        "No. The book button goes to the booking page you already have. If you don't use one, the site can take booking requests through a form, or I can help you choose a system.",
      ],
      [
        "Who changes the prices when they go up?",
        "Send me the new list and I change it. Small changes like that are covered by the optional care plan, or I can do them as one-off jobs.",
      ],
      [
        "I'm a walk-in barber. There's nothing to book.",
        "Then the site is short: where you are, when you're open, what a cut costs, and a few photos. One or two pages is enough, and I'll tell you if I think you need less than you're asking for.",
      ],
    ],
    example: {
      name: "Example Hair",
      headline: "Hair salon in Bangor",
      blurb: "Cuts, colour and styling. Open late on Thursdays.",
      phoneBlurb: "Cuts, colour and styling.",
      services: ["Cut and finish", "Colour and balayage", "Wedding and occasion hair"],
      action: "Call or book online",
      photosLabel: "Recent work",
      hours: "Open today, 9am to 8pm",
      areas: "Main Street, Bangor",
    },
  },
];

export function getTrade(slug: string): Trade | undefined {
  return trades.find((trade) => trade.slug === slug);
}
