import { Baby, BookOpen, Compass, Flower2, HandHeart, Heart, HeartCrack, HeartPulse, Home, Lamp, Leaf, ShieldCheck, Sprout, Star, Users, type LucideIcon } from "lucide-react";

export const CORAN_THEME_ICONS: Record<string, LucideIcon> = {
  all: BookOpen,
  guidance: Compass,
  pardon: Leaf,
  dunya: Star,
  famille: Users,
  epreuve: HeartCrack,
  science: Lamp,
  refuge: ShieldCheck,
  rizq: Sprout,
  detresse: Heart,
  foi: Home,
};

export const PROCHES_ICONS: Record<string, LucideIcon> = {
  parents: Users,
  enfants: Baby,
  epoux: Heart,
  freres: HandHeart,
  malades: HeartPulse,
  defunts: Flower2,
};
