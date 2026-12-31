/**
 * Business sectors we design and build for. Each has a photo in public/sectors
 * (Unsplash, free licence) named after its icon key. `proof` names a real client in that
 * sector (a case study slug or an Instagram account we run), so the home page
 * sector wall is backed by actual work wherever we have it.
 */
export type SectorIcon =
  | "realestate"
  | "builders"
  | "construction"
  | "perfume"
  | "ecommerce"
  | "restaurant"
  | "hotel"
  | "education"
  | "healthcare"
  | "pharma"
  | "fashion"
  | "automobile"
  | "interiors"
  | "beauty"
  | "fitness"
  | "jewellery"
  | "agriculture"
  | "logistics"
  | "finance"
  | "saas"
  | "photography"
  | "events"
  | "manufacturing"
  | "recruitment";

export type Sector = {
  name: string;
  /** What the site or feed does for this kind of business. */
  line: string;
  icon: SectorIcon;
  /** Alt text for the sector photo. */
  photo: string;
  proof?: string;
};

export const sectorImage = (s: Sector) => `/sectors/${s.icon}.webp`;

export const sectors: Sector[] = [
  { name: "Real estate", line: "Listings, virtual tours and lead capture that books site visits.", icon: "realestate", photo: "Modern villa with a pool", proof: "Homestead Community" },
  { name: "Builders & developers", line: "Project launch sites with floor plans, pricing and enquiry flows.", icon: "builders", photo: "White apartment tower with balconies" },
  { name: "Construction companies", line: "Portfolios of completed work that win tenders and contracts.", icon: "construction", photo: "Tower cranes over a building under construction", proof: "Orion Constructions" },
  { name: "Perfume brands", line: "Luxury storefronts that sell a scent you cannot smell online.", icon: "perfume", photo: "Glass perfume bottle on soft fabric", proof: "Reveil Fragrance" },
  { name: "E-commerce brands", line: "Fast stores with carts, payments, delivery checks and analytics.", icon: "ecommerce", photo: "Parcel being handed over at the door", proof: "BCR Traders" },
  { name: "Restaurants & cafés", line: "Menus, ordering and reels that fill tables on a weeknight.", icon: "restaurant", photo: "Chef plating a fine-dining dish", proof: "Peckers Chicken" },
  { name: "Hotels & hospitality", line: "Venue sites that sell the atmosphere and take bookings direct.", icon: "hotel", photo: "Hotel lobby with a gold chandelier", proof: "Coasis" },
  { name: "Coaching & education", line: "Admissions sites with results walls, mock tests and payments.", icon: "education", photo: "Teacher lecturing a class of students", proof: "Samantroy Academy" },
  { name: "Clinics & healthcare", line: "Trust-first sites with online booking, and software that runs the clinic.", icon: "healthcare", photo: "Doctor writing on a patient chart", proof: "Madhaav Aesthetic" },
  { name: "Pharmaceuticals", line: "Product catalogues and compliance-ready company profiles.", icon: "pharma", photo: "Blister packs of tablets", proof: "Renova Pharmaceuticals" },
  { name: "Fashion & handloom", line: "Lookbooks, collection drops and Instagram that moves stock.", icon: "fashion", photo: "Woman in a purple silk saree", proof: "Handloom Garden" },
  { name: "Automobile dealers", line: "Showroom sites and offer reels that bring riders in for test drives.", icon: "automobile", photo: "Red motorcycle in a showroom", proof: "Lakshmi TVS" },
  { name: "Interior designers", line: "Full-bleed portfolios that let the rooms do the selling.", icon: "interiors", photo: "Bright designer living room", proof: "Hayat Interiors" },
  { name: "Salons & beauty", line: "Branded booking apps, service menus and transformation content.", icon: "beauty", photo: "Facial treatment at a beauty salon", proof: "Cray Salon" },
  { name: "Gyms & fitness", line: "Membership plans, class schedules and member stories.", icon: "fitness", photo: "Athlete lifting a barbell" },
  { name: "Jewellery stores", line: "Macro-detail catalogues and gold-rate aware storefronts.", icon: "jewellery", photo: "Gold bangles on a mirror" },
  { name: "Agriculture & agritech", line: "Marketplaces that connect farmers, sellers and machinery.", icon: "agriculture", photo: "Tractor working a field", proof: "DealsOfAgro" },
  { name: "Import, export & logistics", line: "B2B catalogues, certifications and global enquiry forms.", icon: "logistics", photo: "Shipping containers stacked at a port", proof: "Roxy Global" },
  { name: "Finance & accounting", line: "Clear service pages that turn complexity into booked calls.", icon: "finance", photo: "Desk with financial charts and a calculator", proof: "Accountrix Solutions" },
  { name: "IT & SaaS startups", line: "Product sites, dashboards and platforms built to scale.", icon: "saas", photo: "Startup team working on laptops", proof: "Vigro IT" },
  { name: "Photography studios", line: "Work-first galleries with packages and fast booking.", icon: "photography", photo: "Video camera on a tripod in studio light", proof: "Lemon Studio" },
  { name: "Events & weddings", line: "Showreels, packages and enquiry forms for planners and venues.", icon: "events", photo: "Candlelit wedding reception" },
  { name: "Manufacturing & B2B", line: "Supplier catalogues tuned for marketplace search.", icon: "manufacturing", photo: "Robotic arms on a factory line", proof: "Packmax India" },
  { name: "Careers & recruitment", line: "Programme listings and placement stories that build trust.", icon: "recruitment", photo: "Job interview across an office desk", proof: "Job Launch UK" },
];
