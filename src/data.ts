/**
 * Krishna Electronics - Central Data Store
 * All business details, products, brands, and page content are easily editable here.
 */

export interface BusinessDetails {
  name: string;
  tagline: string;
  establishmentYear: number;
  phone: string;
  whatsapp: string;
  email: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    fullAddress: string;
  };
  maps: {
    embedUrl: string;
    directionsUrl: string;
  };
  socials: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export const businessDetails: BusinessDetails = {
  name: "Krishna Electronics",
  tagline: "Your Trusted Electronics & Home Appliance Wholesaler in Mirzapur",
  establishmentYear: 1970,
  phone: "+919935104720",
  whatsapp: "+919935104720",
  email: "nitinmzp2@gmail.com",
  address: {
    line1: "Khajanchi Ka Chauraha",
    line2: "Near Bank of India",
    city: "Mirzapur",
    state: "Uttar Pradesh",
    pincode: "231001",
    country: "India",
    fullAddress: "Khajanchi Ka Chauraha, Near Bank of India, Mirzapur, Uttar Pradesh 231001, India",
  },
  maps: {
    // Correct Google Maps search embed for Krishna Electronics, Mirzapur, UP
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.1118671424604!2d82.5647565!3d25.148766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398fed14beffff9b%3A0xe53be03a55b3400a!2sKhajanchi%20Chauraha%2C%20Mirzapur-cum-Vindhyachal%2C%20Uttar%20Pradesh%20231001!5e0!3m2!1sen!2sin!4v1719999999999!5m2!1sen!2sin",
    directionsUrl: "https://maps.google.com/?q=Krishna+Electronics+Khajanchi+Ka+Chauraha+Near+Bank+of+India+Mirzapur+Uttar+Pradesh",
  },
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  }
};

export interface Brand {
  name: string;
  isLeading?: boolean;
  category: "lighting" | "fans" | "cooling" | "cables" | "appliances" | "general";
  description?: string;
}

export const brandsList: Brand[] = [
  // Leading Wholesaler of:
  { name: "Orient Electric", isLeading: true, category: "fans", description: "Premium Fans, Lighting & Home Appliances" },
  { name: "Symphony", isLeading: true, category: "cooling", description: "World Leader in Evaporative Air Coolers" },
  { name: "Blue Star", isLeading: true, category: "cooling", description: "India's Leading Air Conditioning & Commercial Refrigeration" },
  
  // Authorized Dealers/Suppliers of:
  { name: "Havells", category: "appliances", description: "Fast Moving Electrical Goods (FMEG) & Industrial Equipment" },
  { name: "Crompton", category: "fans", description: "High Quality Consumer Electricals & Pumps" },
  { name: "Bajaj", category: "appliances", description: "Inspiring Trust - Premium Consumer Appliances" },
  { name: "Usha", category: "fans", description: "Innovative Fans, Home & Sewing Appliances" },
  { name: "Polycab", category: "cables", description: "Connection Zindagi Ka - Leading Cables & Wires" },
  { name: "Finolex", category: "cables", description: "Be Safe, Feel Secure - High Quality Wires & Pipes" },
  { name: "Anchor by Panasonic", category: "appliances", description: "Smart Electrical Switches & Accessories" },
  { name: "RR Kabel", category: "cables", description: "Safety First - High Performance Electrical Wires" },
  { name: "KEI", category: "cables", description: "Powering the Nation - Premium Cables & Wires" },
  { name: "Philips", category: "lighting", description: "Innovation & You - Global Leader in Lighting Systems" },
  { name: "Syska", category: "lighting", description: "Light Years Ahead - LED & Smart Home Solutions" },
  { name: "V-Guard", category: "appliances", description: "Bringing Home Tomorrow - Voltage Stabilizers & Geysers" },
  { name: "Racold", category: "appliances", description: "Reborn Everyday with Hot Water - Premium Geysers" },
  { name: "Voltas", category: "cooling", description: "A Tata Product - India's Favorite Air Conditioners" },
  { name: "Lloyd", category: "cooling", description: "Grande Electronics for Modern Homes" },
  { name: "Carrier", category: "cooling", description: "Turn to the Experts - Pioneers of Modern AC" },
  { name: "Daikin", category: "cooling", description: "Absolute Professional Cooling & Air Conditioning" },
  { name: "Hitachi", category: "cooling", description: "Inspire the Next - Premium Inverter Air Conditioners" },
  { name: "LG", category: "appliances", description: "Life's Good - Innovating for a Better Life" },
  { name: "Samsung", category: "appliances", description: "World Class Electronics & Smart Appliances" },
  { name: "Panasonic", category: "appliances", description: "A Better Life, A Better World - Durable Appliances" }
];

export interface Category {
  id: string;
  title: string;
  iconName: string; // Lucide icon name
  description: string;
  image: string;
}

export const categoriesList: Category[] = [
  {
    id: "ac",
    title: "Air Conditioners",
    iconName: "Wind",
    description: "Premium cooling solutions including split, window, and commercial cassette ACs from Blue Star, Daikin, Voltas, and Carrier.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "coolers",
    title: "Air Coolers",
    iconName: "Snowflake",
    description: "Personal, desert, and tower air coolers with robust airflow and dynamic cooling pads from Symphony, Orient, and Bajaj.",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "ceiling-fans",
    title: "Ceiling Fans",
    iconName: "Fan",
    description: "Designer, high-speed, and energy-saving BLDC ceiling fans from Orient, Havells, Crompton, and Usha.",
    image: "https://images.unsplash.com/photo-1618944847828-82e943c3dba7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "exhaust-fans",
    title: "Exhaust Fans",
    iconName: "Compass",
    description: "Ventilating, domestic, and industrial exhaust fans designed for kitchen, bathroom, and warehouse air circulation.",
    image: "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "geysers",
    title: "Water Heaters",
    iconName: "Flame",
    description: "Instant and storage geysers featuring safety valves and rust-free tanks from Racold, V-Guard, Orient, and Havells.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "lighting",
    title: "Lighting",
    iconName: "Lightbulb",
    description: "Energy-efficient LED bulbs, panel lights, downlights, floodlights, and decorative chandeliers from Philips, Syska, and Orient.",
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cables",
    title: "Wires & Cables",
    iconName: "Cable",
    description: "Flame retardant, low smoke (FR-LSH) house wires and industrial heavy-duty cables from Polycab, Finolex, RR Kabel, and KEI.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "switches",
    title: "Switches & Modular Boards",
    iconName: "ToggleRight",
    description: "Elegant, child-safe modular switches, sockets, regulators, and distribution boards from Anchor by Panasonic, Havells, and Philips.",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "appliances",
    title: "Home Appliances",
    iconName: "Tv",
    description: "Daily convenience appliances: mixers, grinders, irons, induction cooktops, and stabilizers from Bajaj, Havells, and V-Guard.",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "accessories",
    title: "Electrical Accessories",
    iconName: "Cpu",
    description: "MCBs, RCCBs, distribution boxes, PVC conduits, casing-cappings, insulation tapes, and extension boards.",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=600&q=80",
  }
];

export interface Product {
  id: string;
  name: string;
  category: string; // matches Category.id
  brand: string;
  description: string;
  image: string;
  isFeatured?: boolean;
}

export const initialProducts: Product[] = [
  {
    id: "p1",
    name: "Blue Star Premium Inverter AC",
    category: "ac",
    brand: "Blue Star",
    description: "5-Star high-cooling efficiency air conditioner with smart controls and dust filters.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
    isFeatured: true
  },
  {
    id: "p2",
    name: "Symphony Diet 3D Tower Cooler",
    category: "coolers",
    brand: "Symphony",
    description: "Sleek, highly mobile tower cooler with multi-stage air purification and magnetic remote control.",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80",
    isFeatured: true
  },
  {
    id: "p3",
    name: "Orient Aeroquiet Ceiling Fan",
    category: "ceiling-fans",
    brand: "Orient Electric",
    description: "Premium silent BLDC ceiling fan with aerodynamic glass-filled composite blades and golden motifs.",
    image: "https://images.unsplash.com/photo-1618944847828-82e943c3dba7?auto=format&fit=crop&w=600&q=80",
    isFeatured: true
  },
  {
    id: "p4",
    name: "Polycab Green FR-LSH House Wire",
    category: "cables",
    brand: "Polycab",
    description: "Flame-retardant, high conductivity electrolytic copper wires ideal for residential wiring.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    isFeatured: true
  },
  {
    id: "p5",
    name: "Racold Omnis Lux Plus Geyser",
    category: "geysers",
    brand: "Racold",
    description: "Smart 5-star storage water heater with silver-ion technology and Wi-Fi scheduling control.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    isFeatured: true
  },
  {
    id: "p6",
    name: "Philips Smart LED Panel Light",
    category: "lighting",
    brand: "Philips",
    description: "Ultra-slim rimless energy-saving cool day white and warm golden light options.",
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=600&q=80",
    isFeatured: true
  },
  {
    id: "p7",
    name: "Havells Crabtree Modular Switches",
    category: "switches",
    brand: "Havells",
    description: "Sleek designer modular switch plates with glowing indicators and absolute safety shutter mechanisms.",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p8",
    name: "Symphony Sumo 115 Desert Cooler",
    category: "coolers",
    brand: "Symphony",
    description: "Heavy-duty desert cooler with 115-liter tank capacity and cooling pads on three sides for massive rooms.",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p9",
    name: "Daikin Triple Inverter AC",
    category: "ac",
    brand: "Daikin",
    description: "Premium Japanese technology 1.5 Ton AC with smart PM 2.5 filter and dynamic 3D airflow.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p10",
    name: "Finolex 3-Core Flexible Industrial Cable",
    category: "cables",
    brand: "Finolex",
    description: "Heavy-duty PVC insulated flexible cables for power supply tools and industrial machinery connections.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p11",
    name: "Crompton Energion BLDC Fan",
    category: "ceiling-fans",
    brand: "Crompton",
    description: "5-star energy efficient ceiling fan that saves up to 50% power, controllable with RF remote control.",
    image: "https://images.unsplash.com/photo-1618944847828-82e943c3dba7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p12",
    name: "V-Guard VG400 Voltage Stabilizer",
    category: "appliances",
    brand: "V-Guard",
    description: "Top-tier digital screen stabilizer with low and high voltage cut-off mechanisms for AC protection.",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80"
  }
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  text: string;
  rating: number;
  avatar: string;
}

export const testimonialsList: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh Kumar Maurya",
    role: "Government Contractor",
    company: "Maurya Infra Projects",
    text: "We have been buying all our electrical cables and distribution boards from Krishna Electronics for over 15 years. Their wholesale rates are unmatched, and they always supply 100% genuine products directly from brands like Polycab and Havells.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "t2",
    name: "Anjali Gupta",
    role: "Interior Designer",
    company: "Studio Elegant",
    text: "As an interior designer in Mirzapur, finding the latest modern modular switches and premium lighting is crucial. Krishna Electronics has a stellar range of Anchor and Philips collections. Highly professional service and exceptional product consultation!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "t3",
    name: "Sanjay Mishra",
    role: "Retail Store Owner",
    company: "Mishra Electricals, Vindhyachal",
    text: "Krishna Electronics is our primary wholesale supplier. For Symphony coolers and Blue Star air conditioners, they are the most reliable dealers in the entire Mirzapur region. Their logistics and delivery support make running our retail store a breeze.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  }
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqList: FAQ[] = [
  {
    question: "Is Krishna Electronics an authorized dealer of the listed brands?",
    answer: "Yes, we are authorized direct dealers and primary wholesale suppliers of leading national brands including Orient Electric, Symphony, Blue Star, Havells, Polycab, Crompton, Racold, V-Guard, and more. All products come with official brand warranty cards."
  },
  {
    question: "Do you supply products outside of Mirzapur city?",
    answer: "Absolutely. We service retail dealers, residential builders, electrical contractors, and industrial clients throughout the Mirzapur district, including Vindhyachal, Lalganj, Chunar, and nearby regions of eastern Uttar Pradesh."
  },
  {
    question: "Do you offer special rates for bulk wholesale orders?",
    answer: "Yes, our core expertise is wholesale distribution. We provide customized competitive price charts and high-volume discounts for dealers, government projects, builders, electrical contractors, and corporate institutions."
  },
  {
    question: "How can I check product availability or request a price quote?",
    answer: "You can easily request a quote by clicking the 'Enquire Now' button on any product card, using our floating WhatsApp/Call buttons (+91 9935104720), or submitting the contact inquiry form. Our experts will get back to you with rates within a few hours."
  },
  {
    question: "Are there shipping or transport arrangements for large supplies?",
    answer: "Yes, we have a dedicated delivery and logistics network. We arrange safe, timely transport for wholesale shipments directly to your shop, warehouse, or active construction site."
  }
];

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const servicesList: Service[] = [
  {
    id: "wholesale",
    title: "Wholesale Supply",
    description: "Leading wholesale catalog of wires, cables, fans, and stabilizers with highly competitive profit-maximizing pricing for dealers.",
    iconName: "Truck"
  },
  {
    id: "retail",
    title: "Retail Sales",
    description: "Premium retail counters providing genuine home appliances, air conditioners, and modular fittings directly to consumers with full warranty support.",
    iconName: "ShoppingBag"
  },
  {
    id: "bulk",
    title: "Bulk Orders",
    description: "Rapid fulfillment of large-scale bulk orders for apartments, shopping complexes, schools, and offices with coordinated deliveries.",
    iconName: "Layers"
  },
  {
    id: "dealer",
    title: "Dealer Network",
    description: "Join our expanding network of sub-dealers across eastern UP and get priority supplies, special margins, and manufacturer marketing materials.",
    iconName: "Users"
  },
  {
    id: "contractor",
    title: "Contractor Supply",
    description: "Dedicated supply channels for electrical contractors and government project builders, compliant with standard specifications (ISI marked).",
    iconName: "FileCheck"
  },
  {
    id: "consultation",
    title: "Product Consultation",
    description: "Professional advice by our experts to choose the correct wire gauges, stabilizer capacities, or cooling tonnages based on your architectural blueprints.",
    iconName: "MessageCircle"
  },
  {
    id: "delivery",
    title: "Delivery Support",
    description: "Safe, transit-insured transport networks ensuring that fragile appliances, lights, and bulky cables reach your target locations perfectly intact.",
    iconName: "ShieldCheck"
  }
];

export interface GalleryItem {
  id: string;
  title: string;
  category: "showroom" | "products" | "warehouse" | "deliveries";
  image: string;
}

export const galleryList: GalleryItem[] = [
  {
    id: "g1",
    title: "Krishna Electronics Main Showroom Frontage",
    category: "showroom",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g2",
    title: "Premium Air Cooler Displays - Symphony & Orient",
    category: "products",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g3",
    title: "Heavy Duty Cable Spools in Stock - Polycab & Finolex",
    category: "warehouse",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g4",
    title: "Display of Designer Ceiling Fans and Smart Lights",
    category: "showroom",
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g5",
    title: "Wholesale Distribution Consignment Ready for Dispatch",
    category: "deliveries",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g6",
    title: "Modular Switches and Smart Home Display Panel",
    category: "products",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=800&q=80"
  }
];

export const statCards = [
  { value: "50+", label: "Years of Trust", desc: "Serving Mirzapur Since 1970+" },
  { value: "24+", label: "Authorized Brands", desc: "Top-tier national partnerships" },
  { value: "15,000+", label: "Happy Customers", desc: "Wholesalers, retailers, & builders" },
  { value: "100%", label: "Genuine Quality", desc: "Direct manufacturer warranty" }
];

export const smallTrustBadges = [
  "50+ Years of Excellence",
  "Genuine Products",
  "Authorized Dealers",
  "Wholesale Prices",
  "Trusted by Generations",
  "Customer Satisfaction",
  "Best Quality Assured"
];
