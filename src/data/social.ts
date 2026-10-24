/**
 * Instagram accounts Crayora runs, and their best-performing reels.
 *
 * Instagram hides play counts from logged-out visitors, so reels are ranked by
 * likes, then comments. Add view counts from Instagram Insights (the `views`
 * field) whenever you have them; the ranking prefers views.
 */
export type SocialAccount = {
  handle: string;
  name: string;
  /** Business category, shown as the card label. */
  niche: string;
  location: string;
  followers: number;
  blurb: string;
};

export type Reel = {
  /** Shortcode from instagram.com/reel/<code>/ */
  code: string;
  handle: string;
  caption: string;
  views?: number;
  likes?: number;
  comments?: number;
  /** false when the account has switched off embedding; the card links out instead. */
  embed?: boolean;
};

export const socialAccounts: SocialAccount[] = [
  {
    handle: "lakshmitvs_official",
    name: "Lakshmi TVS",
    niche: "Automobile dealership",
    location: "Bhanjanagar, Odisha",
    followers: 964,
    blurb: "Authorised TVS dealership. Launch reels, offer drops and service tips that bring riders into the showroom.",
  },
  {
    handle: "foodybeta",
    name: "Foody Beta",
    niche: "Food creator",
    location: "Berhampur, Odisha",
    followers: 2573,
    blurb: "Street food and hidden-gem reviews across Berhampur, with paid collaborations for local restaurants.",
  },
  {
    handle: "hungry__hot__07",
    name: "Hungry Hot 07",
    niche: "Fast food restaurant",
    location: "Berhampur, Odisha",
    followers: 719,
    blurb: "Burgers, rolls and loaded fries next to MKCG ground. Food-porn reels that turn scrollers into walk-ins.",
  },
  {
    handle: "thetestytown",
    name: "The Testy Town",
    niche: "Street food brand",
    location: "Berhampur, Odisha",
    followers: 496,
    blurb: "Keema pav, drumsticks and egg puffs. Daily reels built on local trends and shareable food moments.",
  },
  {
    handle: "handloomgarden.puri",
    name: "Handloom Garden",
    niche: "Saree & ethnic wear store",
    location: "Swargadwar, Puri",
    followers: 121,
    blurb: "Handloom sarees and dresses in Puri. Collection walk-throughs and behind-the-counter stories.",
  },
];

/**
 * The two strongest reels from each account. Like counts come from Instagram's
 * official embed (2026-10-24). hungry__hot__07 and thetestytown hide likes, so
 * their reels are ranked by comments; foodybeta has embedding switched off, so
 * its reels open on Instagram instead of playing inline.
 */
export const reels: Reel[] = [
  {
    code: "DdeM0bOpuKx",
    handle: "lakshmitvs_official",
    caption: "₹40K? Raider: “Not happening!” ₹10K? “Okay bro, let’s go!”",
    likes: 24092,
    comments: 255,
  },
  {
    code: "DedqQ8vpkeJ",
    handle: "lakshmitvs_official",
    caption: "Client: “Bhai, showroom ke liye ek video bana doge?” Bas phir kya… ego activate ho gaya!",
    likes: 3512,
  },
  {
    code: "DegnTkuAZLe",
    handle: "handloomgarden.puri",
    caption: "Ladies ki saree shopping = Gents ki payment duty!",
    likes: 27,
  },
  {
    code: "DetWx0rTwS7",
    handle: "handloomgarden.puri",
    caption: "A store is never built by one person alone. The team behind every happy customer.",
    likes: 19,
  },
  {
    code: "DejSYGaBg5P",
    handle: "foodybeta",
    caption: "Dussehra food and decoration bookings, now with a double dhamaka offer.",
    comments: 24,
    embed: false,
  },
  {
    code: "DeWDmNZhJnl",
    handle: "foodybeta",
    caption: "Follow for pizza. Berhampur’s cheesiest new spot, reviewed.",
    comments: 12,
    embed: false,
  },
  {
    code: "Da9dZ9BpX8c",
    handle: "hungry__hot__07",
    caption: "Share with your Berhampuriya friends. MKCG ground backside, Siddhartha Nagar.",
    comments: 9,
  },
  {
    code: "Dazf_tZJTLA",
    handle: "hungry__hot__07",
    caption: "Loaded, fresh and fried to order. Share it with your foodie gang.",
    comments: 5,
  },
  {
    code: "De3aKPyibIg",
    handle: "thetestytown",
    caption: "Share with a foodie lover in Berhampur. Biryani night at The Testy Town.",
    comments: 1,
  },
  {
    code: "Dea-9cCCkuU",
    handle: "thetestytown",
    caption: "Share with a foodie lover in Berhampur. Street food, the Testy Town way.",
  },
];

const score = (r: Reel) => (r.views ?? 0) * 1e6 + (r.likes ?? 0) * 1e3 + (r.comments ?? 0);

/** Top reels across every account, best first. */
export const topReels = [...reels].sort((a, b) => score(b) - score(a)).slice(0, 10);

export const accountByHandle = (handle: string) => socialAccounts.find((a) => a.handle === handle);

export const instagramUrl = (handle: string) => `https://www.instagram.com/${handle}/`;
export const reelUrl = (code: string) => `https://www.instagram.com/reel/${code}/`;

/** 24200 → "24.2K" */
export const compact = (n: number) =>
  new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export const reelStat = (r: Reel) =>
  r.views
    ? `${compact(r.views)} views`
    : r.likes
      ? `${compact(r.likes)} likes`
      : r.comments
        ? `${r.comments} comment${r.comments === 1 ? "" : "s"}`
        : "New";

/**
 * Short-form formats that are working right now in each niche we serve. Used on
 * the social media page to show what we would make for a business like yours.
 */
export const trendingFormats: { niche: string; formats: string[] }[] = [
  { niche: "Real estate", formats: ["60-second walk-through tours", "Price reveal hooks", "Before and after site progress"] },
  { niche: "Builders & construction", formats: ["Time-lapse of a build", "Day on site with the engineer", "Material quality tests"] },
  { niche: "Perfume & fragrance", formats: ["ASMR unboxing", "Scent described in three words", "Blind sniff challenges"] },
  { niche: "Restaurants & cafés", formats: ["Food-porn close-ups", "Kitchen behind the scenes", "Creator taste tests"] },
  { niche: "Fashion & handloom", formats: ["Saree draping in 30 seconds", "Collection walk-throughs", "Weaver stories"] },
  { niche: "Automobile dealers", formats: ["Bargain-style comedy skits", "Delivery-day celebrations", "Service tips"] },
  { niche: "E-commerce brands", formats: ["Problem, product, payoff", "Packing orders POV", "Customer review stitches"] },
  { niche: "Coaching & education", formats: ["Topper interviews", "One-minute exam tips", "Result-day reactions"] },
  { niche: "Salons & beauty", formats: ["Transformation reveals", "Trend recreations", "Product application close-ups"] },
  { niche: "Clinics & healthcare", formats: ["Myth vs fact", "Doctor answers a question", "Patient journey stories"] },
  { niche: "Gyms & fitness", formats: ["Form fixes", "Member transformations", "Workout of the day"] },
  { niche: "Jewellery", formats: ["Macro sparkle shots", "Styling one piece three ways", "Craftsman at work"] },
];
