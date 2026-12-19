import {
  Activity, Award, Brain, CalendarCheck, Ear, FileText, HeartPulse, House, Luggage, Mail,
  Plane, Ribbon, Slice, Sparkles, Stethoscope, Venus, type LucideIcon,
} from "lucide-react";

const library = {
  activity: Activity, award: Award, brain: Brain, calendar: CalendarCheck, ear: Ear, file: FileText,
  heart: HeartPulse, home: House, luggage: Luggage, mail: Mail, plane: Plane, ribbon: Ribbon,
  surgery: Slice, sparkles: Sparkles, stethoscope: Stethoscope, venus: Venus,
} satisfies Record<string, LucideIcon>;

const MIRROR = "translate(24 0) scale(-1 1)";
const KIDNEY = "M8.6 4C5.200 4 2.500 7.500 2.500 12s2.200 8 4.700 8c1.900 0 2.800-1.500 2.800-3 0-1.800-1.400-2.300-1.400-4.500S10.500 9.500 10.500 7 9.900 4 8.600 4Z";
const LUNG = "M9.800 8C5.900 8.500 3 13 3 18c0 2 1.200 3 2.800 2.700C8 20.300 9.800 19.500 9.800 17Z";

/** Drawn to match the line icons in the brand screens. */
const drawn = {
  tooth: [{ d: "M12 5.500C10.500 4.500 9 3.500 7.200 3.500 4.600 3.500 3 5.600 3 8.300c0 2 .8 3.300 1.400 5 .7 2 .8 7.200 3 7.200 2.100 0 1.600-5.500 4.600-5.500s2.500 5.500 4.600 5.500c2.200 0 2.300-5.200 3-7.200.6-1.700 1.400-3 1.400-5 0-2.700-1.600-4.800-4.200-4.800-1.800 0-3.300 1-4.800 2Z" }],
  joint: [
    { d: "M9 2v5.500c0 1-2 1.600-2 3.400s1.300 2.600 2.800 2.100c1-.4 1.400-.9 2.200-.9s1.200.5 2.200.9c1.500.5 2.800-.3 2.800-2.100S15 8.500 15 7.500V2" },
    { d: "M9 22v-3c0-1-1.500-1.200-1.500-2.300 0-.9 1-1.200 4.500-1.200s4.500.3 4.500 1.200c0 1.100-1.500 1.300-1.500 2.300v3" },
  ],
  kidney: [{ d: KIDNEY }, { d: KIDNEY, transform: MIRROR }],
  lungs: [{ d: "M12 3v8l-2.200 2.200M12 11l2.200 2.200" }, { d: LUNG }, { d: LUNG, transform: MIRROR }],
  lotus: [
    { d: "M12 5c2 2 3 4.500 3 7s-1 5-3 7c-2-2-3-4.500-3-7s1-5 3-7Z" },
    { d: "M9 11C7 9.500 5 9 3.500 9c.2 5 3.500 9.500 8.500 10 5-.5 8.300-5 8.500-10-1.500 0-3.500.5-5.500 2" },
  ],
} satisfies Record<string, { d: string; transform?: string }[]>;

export type IconName = keyof typeof library | keyof typeof drawn;

export function Icon({ name, className = "size-9" }: { name: IconName; className?: string }) {
  if (name in library) {
    const Glyph = library[name as keyof typeof library];
    return <Glyph aria-hidden="true" strokeWidth={1.5} className={`icon shrink-0 ${className}`} />;
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={`icon shrink-0 ${className}`}>
      {drawn[name as keyof typeof drawn].map((path, i) => <path key={i} {...path} />)}
    </svg>
  );
}

const serviceIcons: Record<string, IconName> = {
  "orthopaedics-and-spine": "joint",
  "dental-care": "tooth",
  "urology-and-kidney": "kidney",
  "heart-care": "heart",
  "cancer-care": "ribbon",
  "brain-and-nerves": "brain",
  "general-and-keyhole-surgery": "surgery",
  "vein-and-artery-care": "activity",
  "ear-nose-and-throat": "ear",
  "plastic-and-cosmetic": "sparkles",
  "womens-health": "venus",
  "lung-care": "lungs",
};

export const iconForService = (slug: string): IconName => serviceIcons[slug] ?? "stethoscope";
