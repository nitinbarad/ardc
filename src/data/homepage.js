import {
  ArrowUpRight,
  CalendarDays,
  CircleGauge,
  Flag,
  Handshake,
  Mail,
  MapPin,
  Phone,
  Radio,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";

export const navItems = [
  "Membership",
  "Events",
  "Experiences",
  "Competition",
  "Officials",
  "About",
  "Contact",
];

export const benefits = [
  {
    title: "Event Access",
    text: "Get closer to the action with priority pathways into the events that define the ARDC calendar.",
    Icon: CalendarDays,
    media: "/assets/events-pitlane.png",
  },
  {
    title: "Trackside Experiences",
    text: "Experience Sydney Motorsport Park from the places where speed, sound and community meet.",
    Icon: CircleGauge,
    media: "/assets/hero-circuit.png",
  },
  {
    title: "Partner Benefits",
    text: "Unlock offers and opportunities from trusted motorsport and lifestyle partners.",
    Icon: Handshake,
    media: "/assets/heritage-garage.png",
  },
  {
    title: "Member-Only Events",
    text: "Join social meets, private briefings and community moments built around shared passion.",
    Icon: Users,
    media: "/assets/community-trackside.png",
  },
  {
    title: "Discounted Track Days",
    text: "Make more time on circuit possible with member privileges across selected experiences.",
    Icon: Wrench,
    media: "/assets/events-pitlane.png",
  },
  {
    title: "Community Privileges",
    text: "Belong to a club of drivers, riders, officials and fans who keep motorsport moving.",
    Icon: ShieldCheck,
    media: "/assets/community-trackside.png",
  },
];

export const tiers = [
  {
    name: "Enthusiast",
    Icon: Sparkles,
    cta: "Join as Enthusiast",
    media: "/assets/hero-circuit.png",
    points: ["Club access", "Member events", "Community privileges"],
  },
  {
    name: "Enthusiast Plus",
    Icon: Flag,
    cta: "Join Enthusiast Plus",
    media: "/assets/hero-circuit.png",
    featured: true,
    points: ["Enhanced event access", "Trackside benefits", "Partner privileges"],
  },
  {
    name: "Competitor",
    Icon: Trophy,
    cta: "Join as Competitor",
    media: "/assets/events-pitlane.png",
    points: ["Competition pathway", "Officials network", "Driver community"],
  },
];

export const eventCards = [
  {
    title: "Motorsport Events",
    description: "Race meetings, feature weekends and club moments that turn the circuit into a stage.",
    media: "/assets/events-pitlane.png",
  },
  {
    title: "Track Experiences",
    description: "A closer relationship with Sydney Motorsport Park, from track days to passenger moments.",
    media: "/assets/hero-circuit.png",
  },
  {
    title: "Training",
    description: "Structured learning and practical confidence for drivers, riders and officials.",
    media: "/assets/heritage-garage.png",
  },
  {
    title: "Competition",
    description: "Pathways into the thrill, discipline and craft of Australian motorsport.",
    media: "/assets/events-pitlane.png",
  },
  {
    title: "Officials",
    description: "Join the people who make every safe, memorable motorsport experience possible.",
    media: "/assets/community-trackside.png",
  },
];

export const timeline = [
  ["1952", "ARDC is founded"],
  ["1960", "Motorsport grows nationwide"],
  ["1970", "Sydney Motorsport Park opens"],
  ["1990", "Building a stronger community"],
  ["2026", "Continuing the legacy"],
];

export const heritageTimeline = [
  {
    id: "foundation",
    year: "1952",
    title: "ARDC is founded",
    description: "The beginning of a passionate motorsport community.",
    imageLabel: "1952",
    image: "/assets/heritage-garage.png",
  },
  {
    id: "nationwide",
    year: "1960s",
    title: "Motorsport grows nationwide",
    description: "The club culture expands with racing events and new fans.",
    imageLabel: "1960",
    image: "/assets/hero-circuit.png",
  },
  {
    id: "circuit",
    year: "1970s",
    title: "Sydney Motorsport Park opens",
    description: "A new home for Australian motorsport begins to take shape.",
    imageLabel: "1970",
    image: "/assets/events-pitlane.png",
  },
  {
    id: "community",
    year: "1990s",
    title: "Building a stronger motorsport community",
    description: "The motorsport legacy continues with stronger participation.",
    imageLabel: "1990",
    image: "/assets/community-trackside.png",
  },
  {
    id: "today",
    year: "2026",
    title: "Continuing the legacy",
    description: "ARDC continues to support drivers, officials, riders, and fans.",
    imageLabel: "2026",
    image: "/assets/hero-circuit.png",
  },
];

export const footerLinks = [
  "Membership",
  "Events",
  "Experiences",
  "Competition",
  "Officials",
  "About",
];

export const socialIcons = [
  { label: "Facebook", Icon: Users },
  { label: "Instagram", Icon: Sparkles },
  { label: "YouTube", Icon: ArrowUpRight },
  { label: "LinkedIn", Icon: Radio },
];

export const contactItems = [
  { Icon: MapPin, text: "Turn 1, Sydney Motorsport Park, Eastern Creek" },
  { Icon: Mail, text: "P.O. Box 6747, Blacktown DC NSW 2148" },
  { Icon: Phone, text: "Ph. +612 9672 1000" },
];
