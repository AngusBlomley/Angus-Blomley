import type { IconType } from "react-icons";
import {
  FaBolt,
  FaCalendarCheck,
  FaCamera,
  FaCar,
  FaCertificate,
  FaChargingStation,
  FaClock,
  FaCloudRain,
  FaCut,
  FaDog,
  FaFileAlt,
  FaFire,
  FaHeart,
  FaHome,
  FaIdBadge,
  FaImages,
  FaLeaf,
  FaListUl,
  FaMapMarkerAlt,
  FaPaw,
  FaPhoneAlt,
  FaRulerCombined,
  FaSeedling,
  FaShieldAlt,
  FaShoppingBag,
  FaTag,
  FaUsers,
  FaUtensils,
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
    title: "Websites for garages in Bangor, Co. Down · Angus Blomley",
    description:
      "Websites for independent garages and mechanics in Bangor, Newtownards and Co. Down: a page for each job you do, MOT preparation explained, and a book-in form that works while you're under a car.",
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
    title: "Websites for plumbers in Bangor, Co. Down · Angus Blomley",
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
      blurb: "Gas and oil boilers, bathrooms and repairs across Co. Down.",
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
    title: "Websites for electricians in Bangor, Co. Down · Angus Blomley",
    description:
      "Websites for electricians in Bangor, Belfast and Co. Down: a page for each job worth having, from fuse boards to EV chargers and landlord reports, with your registration where customers can check it.",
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
      headline: "Electrician in Bangor, Co. Down",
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
    label: "Hairdressers",
    title: "Websites for hairdressers and barbers in Bangor · Angus Blomley",
    description:
      "Websites for hair salons and barbers in Bangor, Holywood and Co. Down: a price list Google can read, a book button that uses the booking system you already have, and your best work up front.",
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
  {
    slug: "cafes",
    name: "cafés and takeaways",
    label: "Cafés and takeaways",
    title: "Websites for cafés and takeaways in Bangor, Co. Down · Angus Blomley",
    description:
      "Websites for cafés, coffee shops and takeaways in Bangor, Holywood and Co. Down: the menu as real text, today's opening hours at the top, and ordering that doesn't cost you a commission.",
    heading: "Websites for cafés and takeaways",
    intro:
      "Someone deciding where to eat checks three things on their phone: the menu, whether you're open, and where you are. Too often what they find is a blurry photo of an old menu. I build café and takeaway websites that answer all three on the first screen.",
    searches: [
      "cafe Bangor",
      "breakfast near me",
      "takeaway open now Holywood",
      "dog friendly cafe Bangor",
      "chippy Newtownards menu",
      "coffee shop Donaghadee",
    ],
    searchesNote:
      "Many of these are answered from the map before anyone reaches a website, so for a café the Google listing matters as much as the site. The site's job is the menu and the reasons to pick you.",
    needsIntro:
      "A café site doesn't need to be big. It needs to be right, today, on a phone.",
    needs: [
      {
        icon: FaUtensils,
        title: "The menu as real text",
        text: "Typed out with prices, not a photo or a PDF. Google can read it, a phone can show it, and changing a price takes a minute.",
      },
      {
        icon: FaClock,
        title: "Open now, and until when",
        text: "Today's hours at the top of the page, including when the kitchen stops and what happens on bank holidays.",
      },
      {
        icon: FaShoppingBag,
        title: "Ordering that's yours",
        text: "A number to ring an order in, or a link to order online. If you use a delivery app the site links to it, and we can look at taking orders direct as well.",
      },
      {
        icon: FaLeaf,
        title: "Who you cater for",
        text: "Vegan, vegetarian and gluten-free choices marked on the menu. People who need them search for exactly that.",
      },
      {
        icon: FaDog,
        title: "What kind of place it is",
        text: "Dog friendly, high chairs, outdoor tables, step-free access, wifi. Each one is a search somebody makes before choosing.",
      },
      {
        icon: FaCamera,
        title: "The food and the room",
        text: "A few good photos of what you serve and where people sit, so a visitor knows what to expect.",
      },
    ],
    pagesIntro: "A typical café or takeaway site. Many need only the first three.",
    pages: [
      ["Home", "What you serve, today's hours, and where you are."],
      ["Menu", "The whole menu as text, with prices and dietary marks."],
      ["Find us", "Map, parking, opening hours and the phone number."],
      ["Ordering and catering", "How to order ahead, and what you can do for groups or events."],
      ["About", "Who runs the place and what you're known for."],
    ],
    listingIntro:
      "For food, most people decide from the map. Your Google listing is often the only thing they look at, so I set it up alongside the site.",
    listing: [
      ["The menu on the listing too", "Google lets a food business add its menu to the listing, so it shows before anyone clicks through."],
      ["Tick what applies", "Dog friendly, outdoor seating, wheelchair access, takeaway, delivery. These are the filters people use when they search."],
      ["Your own photos first", "Customers add photos to your listing whether you like it or not. Adding good ones of your own means the first impression is yours."],
      ["Holiday hours", "Set ahead for Christmas, Easter and bank holidays, so nobody arrives at a closed door."],
    ],
    questions: [
      [
        "We're busy and we post on Facebook every day. Why would we need a website?",
        "Facebook reaches the people who already follow you, and yesterday's post is buried by today's. Visitors to the town and people new to the area search Google instead, and they want a menu and opening hours that stay put.",
      ],
      [
        "We're on a delivery app. Isn't that our website?",
        "The app shows you beside every competitor and takes a cut of each order. Your own site only shows you, and a regular who orders through it costs you nothing extra. Most places keep both.",
      ],
      [
        "Our menu changes all the time.",
        "Then the site is built for that. For specials that change often I can set it up so you update them yourself from your phone, and bigger changes are covered by the optional care plan.",
      ],
      [
        "Do we need online table booking?",
        "Most cafés don't, and a phone number does the job. If you take bookings for evenings or groups, the site can have a simple request form or link to a booking system.",
      ],
    ],
    example: {
      name: "Example Café",
      headline: "Coffee and breakfast in Bangor",
      blurb: "Breakfast, lunch and home baking. Dog friendly, near the seafront.",
      phoneBlurb: "Breakfast, lunch and home baking.",
      services: ["Breakfast until 12", "Lunch and traybakes", "Outside catering"],
      action: "Call to order",
      photosLabel: "From the kitchen",
      hours: "Open today, 8am to 4pm",
      areas: "Seafront, Bangor",
    },
  },
  {
    slug: "dog-groomers",
    name: "dog groomers",
    label: "Dog groomers",
    title: "Websites for dog groomers in Bangor, Co. Down · Angus Blomley",
    description:
      "Websites for dog groomers in Bangor, Holywood and Co. Down: guide prices by size and coat, before and after photos by breed, and a booking request that asks the right questions.",
    heading: "Websites for dog groomers",
    intro:
      "An owner choosing a groomer is handing over a member of the family. Before they ring, they want to see dogs like theirs looking good, know roughly what it costs, and know how to get a slot. I build groomers' websites around those three things.",
    searches: [
      "dog groomer Bangor",
      "cockapoo grooming near me",
      "puppy first groom Holywood",
      "mobile dog groomer Newtownards",
      "dog nail clipping Bangor",
      "groomer for nervous dogs",
    ],
    searchesNote:
      "Breed and temperament come up again and again. The owner of a nervous rescue, or of a doodle with a matted coat, is looking for a groomer who says they handle exactly that.",
    needsIntro:
      "Most groomers answer the same five questions by message every day. The site answers them once.",
    needs: [
      {
        icon: FaPaw,
        title: "Guide prices by size and coat",
        text: "A \"from\" price for small, medium and large dogs, and what a full groom includes. It saves the same conversation ten times a week.",
      },
      {
        icon: FaCamera,
        title: "Before and after, by breed",
        text: "Owners look for their own kind of dog. Photos are grouped so a spaniel owner sees spaniels.",
      },
      {
        icon: FaCalendarCheck,
        title: "How to get a slot",
        text: "How far ahead you're booked, whether you're taking new dogs, and how to join the list. Being full is fine, as long as the site says so.",
      },
      {
        icon: FaHeart,
        title: "Nervous, elderly and first-time dogs",
        text: "How you handle them, and what a puppy's first visit involves. This is what worried owners read most closely.",
      },
      {
        icon: FaIdBadge,
        title: "Qualifications and insurance",
        text: "Whatever you hold, such as a grooming qualification, canine first aid and insurance, stated plainly.",
      },
      {
        icon: FaHome,
        title: "Salon, home or mobile",
        text: "Where the grooming happens, where to park, and when to drop off and collect.",
      },
    ],
    pagesIntro: "A typical groomer's site, which you can cut down or add to.",
    pages: [
      ["Home", "Who you are, where you are, and how to book."],
      ["Services and prices", "Full grooms, baths, puppy visits and nails, with guide prices by size."],
      ["Gallery", "Before and after photos, grouped by breed."],
      ["Your dog's first visit", "What to bring, how long it takes, and what happens if a dog is anxious."],
      ["Book", "The request form, or a link to the booking app you use."],
    ],
    listingIntro:
      "A groomer has something most businesses would envy: a new photo worth sharing after every job. The Google listing is where they do the most good.",
    listing: [
      ["A steady flow of photos", "A fresh before and after added each week keeps the listing looking busy and shows the range of breeds you groom."],
      ["Ask at collection", "The owner is delighted and the dog looks its best. That is the moment to ask for a review, with a short link I set up for you."],
      ["A booking link on the listing", "So someone searching nearby can ask for a slot without hunting for your number."],
      ["The right kind of listing", "Set up as a salon customers visit, or as a mobile service that covers named towns, whichever you are."],
    ],
    questions: [
      [
        "I'm fully booked. Why would I want a website?",
        "To stop answering the same questions by message, to hold a waiting list, and to attract the regular six-weekly clients you want more of. It also means that if you raise prices or take someone on, the demand is already there.",
      ],
      [
        "Everything I do is on Facebook and Instagram.",
        "Keep them. The site gathers your best photos, your prices and your booking details in one place that shows up on Google, and it links to both.",
      ],
      [
        "Can people book online?",
        "Yes. The request form asks the breed, the size, the state of the coat and for a photo, so you know what's coming before you say yes. If you already use a booking app, the button goes there.",
      ],
      [
        "Should I show prices when every dog is different?",
        "A \"from\" price by size, with a line saying the final price depends on the coat, works well. It sets expectations and filters out enquiries that were never going to book.",
      ],
    ],
    example: {
      name: "Example Grooming",
      headline: "Dog grooming in Bangor",
      blurb: "Full grooms, puppy introductions and nail trims. All breeds welcome.",
      phoneBlurb: "Full grooms, puppy visits and nail trims.",
      services: ["Full groom", "Puppy introduction", "Nails and tidy-ups"],
      action: "Call to book",
      photosLabel: "Before and after",
      hours: "Tuesday to Saturday, 9am to 5pm",
      areas: "Bangor and Donaghadee",
    },
  },
  {
    slug: "landscapers",
    name: "landscapers and gardeners",
    label: "Landscapers",
    title: "Websites for landscapers and gardeners in Bangor, Co. Down · Angus Blomley",
    description:
      "Websites for landscapers and gardeners in Bangor, Holywood and Co. Down: finished projects shown properly, one-off jobs kept apart from regular maintenance, and quote requests that come with photos.",
    heading: "Websites for landscapers and gardeners",
    intro:
      "Garden work is sold on photographs. Someone planning a patio or a new fence looks for who has done one nearby, then asks two or three people for a price. I build landscapers' websites that show the work and make asking for a quote easy.",
    searches: [
      "landscape gardener Bangor",
      "patio installation Holywood",
      "fencing contractor Newtownards",
      "artificial grass County Down",
      "garden maintenance near me",
      "hedge cutting Bangor",
    ],
    searchesNote:
      "There are two different customers here. One wants a single project, the other wants the grass cut every fortnight. Decide which you want more of, and the site leads with it.",
    needsIntro:
      "A landscaper's best salesman is last month's job. The site's work is to show it properly.",
    needs: [
      {
        icon: FaImages,
        title: "Projects, not loose photos",
        text: "Each job told briefly: what the garden was like, what you built, and how long it took, with before and after pictures.",
      },
      {
        icon: FaSeedling,
        title: "Projects and maintenance, kept apart",
        text: "Someone after a new patio and someone after a regular gardener each land on a page written for them.",
      },
      {
        icon: FaListUl,
        title: "A page for each big job",
        text: "Patios and paving, fencing, decking, and turf or artificial grass. Each one is searched for by name.",
      },
      {
        icon: FaRulerCombined,
        title: "Quotes that start with photos",
        text: "The form asks for pictures and a rough size, so you can tell which enquiries are worth a visit.",
      },
      {
        icon: FaShieldAlt,
        title: "Insurance and waste",
        text: "Your public liability cover and, if you take green waste away, your waste carrier registration. Careful customers ask.",
      },
      {
        icon: FaCalendarCheck,
        title: "What you're booking now",
        text: "A line at the top saying how far ahead you're booked and what you're taking on this season.",
      },
    ],
    pagesIntro: "A typical landscaper's site, which you can cut down or add to.",
    pages: [
      ["Home", "The kind of work you do, your best project, and the quote button."],
      ["Landscaping", "Patios, paving, fencing, decking and lawns, each with its own section or page."],
      ["Garden maintenance", "Regular visits, hedge cutting and tidy-ups, and the areas your round covers."],
      ["Projects", "Finished jobs with before and after photos and the town they were in."],
      ["About", "Who you are, how long you've been at it, and your insurance."],
      ["Get a quote", "The form with photo upload, and the phone number."],
    ],
    listingIntro:
      "You work in other people's gardens, so your Google listing is set up to cover towns, not to show a yard or a home address.",
    listing: [
      ["Landscaper or gardener", "They are separate categories. I lead with the one that matches the work you want, and add the other."],
      ["A photo from every finished job", "Added with the town it was in. It shows people nearby that you work in their area."],
      ["Reviews with pictures", "A customer's own photo of their new patio in a review is worth more than anything you could write."],
      ["The towns you cover", "Named one by one, with your home address kept off the map."],
    ],
    questions: [
      [
        "My work is seasonal. Is a website worth it for half the year?",
        "People plan garden projects in winter and want them done in spring. A site that is found in February fills the diary before the season starts, and in the quiet months it can push the work you do then, such as fencing and clearing.",
      ],
      [
        "I get a lot of people wanting a free design and then vanishing.",
        "The quote form can ask for photos, a rough size and a budget range before you go out. People who fill that in are serious, and you can decline the rest politely.",
      ],
      [
        "I don't have good photos of my work.",
        "Start with the next three jobs: a photo before, during and after, taken from the same spot on your phone. The site can launch with what you have and grow from there.",
      ],
      [
        "I only want regular maintenance near home, not big projects.",
        "Then the site says exactly that. It names the areas your round covers and what a visit includes, and it stays small.",
      ],
    ],
    example: {
      name: "Example Landscapes",
      headline: "Landscaping and garden care in Bangor",
      blurb: "Patios, fencing, turf and regular maintenance across Co. Down.",
      phoneBlurb: "Patios, fencing and garden care.",
      services: ["Patios and paving", "Fencing and decking", "Garden maintenance"],
      action: "Call for a quote",
      photosLabel: "Recent projects",
      hours: "Phones answered 8am to 6pm",
      areas: "Bangor, Holywood and Comber",
    },
  },
  {
    slug: "roofers",
    name: "roofers",
    label: "Roofers",
    title: "Websites for roofers in Bangor, Co. Down · Angus Blomley",
    description:
      "Websites for roofers in Bangor, Holywood and Co. Down: a clear number for leaks and storm damage, a page for each kind of roof work, and the proof that you are local and accountable.",
    heading: "Websites for roofers",
    intro:
      "Nobody thinks about their roof until water comes through the ceiling. Then they search on a phone and ring the first roofer who looks trustworthy, who is often up a ladder and can't answer. I build roofers' websites that win that call, and catch the enquiry when you can't pick up.",
    searches: [
      "roofer Bangor",
      "roof repair near me",
      "emergency roof leak Holywood",
      "flat roof replacement Newtownards",
      "chimney repointing Bangor",
      "gutter repair County Down",
    ],
    searchesNote:
      "Roofing has a trust problem. Customers can't see the work, and most have heard a story about a cold caller. Everything on the site is there to show you are local, established and answerable for the job.",
    needsIntro:
      "A roofer's site has one job before any other: to look nothing like a knock at the door.",
    needs: [
      {
        icon: FaIdBadge,
        title: "A real name and a real base",
        text: "Who you are, where you work from, and how many years you've been trading.",
      },
      {
        icon: FaCloudRain,
        title: "Leaks and storm damage",
        text: "The number to ring, the hours you answer it, and what to do until you arrive. After a storm these searches jump.",
      },
      {
        icon: FaListUl,
        title: "A page for each kind of work",
        text: "Slates and tiles, flat roofs, chimneys and leadwork, gutters and fascias. Each is its own search.",
      },
      {
        icon: FaCamera,
        title: "Photos from up there",
        text: "Before and after pictures taken on the roof. The customer can't climb up to look, so photos are their proof.",
      },
      {
        icon: FaShieldAlt,
        title: "Guarantee and insurance",
        text: "What your guarantee covers and for how long, and your public liability insurance, in plain words.",
      },
      {
        icon: FaPhoneAlt,
        title: "An enquiry form for when you're on a roof",
        text: "The address, the problem and a photo from the ground. It tells them when you'll ring back.",
      },
    ],
    pagesIntro: "A typical roofer's site, which you can cut down or add to.",
    pages: [
      ["Home", "Who you are, the areas you cover, and the number for urgent work."],
      ["Roof repairs", "Leaks, slipped slates, storm damage, and what an inspection involves."],
      ["New roofs and flat roofs", "Re-roofing and flat roof replacement, and the materials you use."],
      ["Chimneys, gutters and fascias", "The smaller jobs people search for by name."],
      ["Recent work", "Before and after photos, with the town for each."],
      ["Contact", "The form with photo upload, the phone number and your details."],
    ],
    listingIntro:
      "For a roofer, reviews on the Google listing carry more weight than anything else, because trust is what the customer is short of.",
    listing: [
      ["Reviews after every job", "A short link sent by text when the job is finished. A steady run of recent reviews is the strongest thing you can have."],
      ["Reply to each one", "A polite reply, including to the occasional unhappy one, shows the next customer how you deal with people."],
      ["Photos of real jobs", "Your own roofs, not stock pictures. Customers can tell, and so can Google."],
      ["Cover area, not a yard", "The towns you work in, with your home address kept off the map if you work from the house."],
    ],
    questions: [
      [
        "My work comes from builders and word of mouth.",
        "Recommended customers still look you up before they ring, and so do landlords and insurers. A small site that confirms who you are and shows recent work is what they are checking for.",
      ],
      [
        "I can't answer the phone when I'm on a roof.",
        "That is what the form is for. It takes the address, the problem and a photo, and tells the customer when to expect your call, so the enquiry is still there at the end of the day.",
      ],
      [
        "People want a price over the phone and I can't give one.",
        "The site explains that you inspect first, show photos of what you find, and then give a written price. Setting that out in advance makes the first call shorter and easier.",
      ],
      [
        "How do I show I'm not a cowboy?",
        "With the things a cowboy can't show: a name, a base, years of trading, a guarantee in writing, reviews from local people and photos of finished roofs. The site puts all of those up front.",
      ],
    ],
    example: {
      name: "Example Roofing",
      headline: "Roof repairs in Bangor and Co. Down",
      blurb: "Slates, flat roofs, chimneys and gutters. Free inspection with photos.",
      phoneBlurb: "Slates, flat roofs and gutters.",
      services: ["Leaks and storm damage", "Flat roof replacement", "Chimneys and gutters"],
      action: "Call now",
      photosLabel: "Recent work",
      hours: "Phones answered 7am to 7pm",
      areas: "Bangor, Holywood and Newtownards",
    },
  },
];

export function getTrade(slug: string): Trade | undefined {
  return trades.find((trade) => trade.slug === slug);
}
