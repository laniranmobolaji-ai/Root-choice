import { Clock, MapPin, Phone, ShieldCheck, Wrench, Droplets, Flame, Search, Star } from 'lucide-react';

export const BUSINESS_INFO = {
  name: "Root Choice Plumbing",
  phone: "+1 (601) 559-1461",
  phoneClean: "16015591461",
  whatsapp: "https://wa.me/16015591461",
  email: "service@rootchoiceplumbing.com",
  address: "Jackson, MS Area", // Inferred from 601 area code
  hours: "Open 24 Hours / 7 Days a Week",
  rating: 5.0,
  reviewCount: 82,
};

export const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Pricing", path: "/pricing" },
  { name: "Contact", path: "/contact" },
];

export const SERVICES_LIST = [
  {
    id: 'emergency',
    title: '24/7 Emergency Plumbing',
    description: 'Burst pipes, severe clogs, or leaks? We are available around the clock to prevent water damage.',
    icon: Clock
  },
  {
    id: 'drain',
    title: 'Drain Cleaning',
    description: 'Professional hydro-jetting and snaking to clear stubborn blockages and restore flow.',
    icon: Droplets
  },
  {
    id: 'water-heater',
    title: 'Water Heaters',
    description: 'Repair, installation, and maintenance of tankless and traditional water heater systems.',
    icon: Flame
  },
  {
    id: 'leak',
    title: 'Leak Detection',
    description: 'Advanced technology to locate hidden leaks behind walls or underground without destruction.',
    icon: Search
  },
  {
    id: 'fixture',
    title: 'Fixture Installation',
    description: 'Modern faucets, toilets, sinks, and showerhead installations to upgrade your home.',
    icon: Wrench
  },
  {
    id: 'sewer',
    title: 'Sewer Line Repair',
    description: 'Camera inspections and trenchless repair options for damaged sewer lines.',
    icon: ShieldCheck
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    rating: 5,
    text: "Woke up to a flooded kitchen at 3 AM. Root Choice answered immediately and had someone here in 45 minutes. Incredible service!",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Mike Ross",
    rating: 5,
    text: "Honest pricing and very professional. They explained exactly what needed to be done to fix my water heater. Highly recommend.",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    rating: 5,
    text: "Best plumbers in the area. Clean workmanship, they wore shoe covers and cleaned up after themselves. 10/10.",
    date: "2 months ago"
  }
];