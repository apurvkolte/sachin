/**
 * Central icon registry (lucide-react, tree-shaken).
 * Content files reference icons by short name, so swapping an icon set later touches only this file.
 */
import {
  Search, MapPin, ClipboardCheck, CirclePlay, ShoppingCart, ShieldCheck, CodeXml, Building2, LayoutTemplate, PenLine,
  Target, TrendingUp, IndianRupee, Eye, Users, Star, Layers, FileText, Globe, ChartColumn, Gauge, Zap, Award,
  MessageCircle, TriangleAlert, Clock, Phone, Mail, HeartHandshake, Check, ArrowRight, Sparkles, Smartphone,
  Compass, Lightbulb, Handshake, Rocket, BadgeCheck, Flag,
  type LucideProps,
} from "lucide-react";

const ICONS = {
  search: Search, pin: MapPin, audit: ClipboardCheck, video: CirclePlay, cart: ShoppingCart, shield: ShieldCheck,
  code: CodeXml, building: Building2, layout: LayoutTemplate, pen: PenLine, target: Target, trending: TrendingUp,
  rupee: IndianRupee, eye: Eye, users: Users, star: Star, layers: Layers, file: FileText, globe: Globe, chart: ChartColumn,
  gauge: Gauge, zap: Zap, award: Award, chat: MessageCircle, alert: TriangleAlert, clock: Clock, phone: Phone, mail: Mail,
  heart: HeartHandshake, check: Check, arrow: ArrowRight, sparkles: Sparkles, smartphone: Smartphone,
  compass: Compass, bulb: Lightbulb, handshake: Handshake, rocket: Rocket, badge: BadgeCheck, flag: Flag,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 22, ...rest }: { name: IconName } & LucideProps) {
  const C = ICONS[name];
  return <C size={size} strokeWidth={2} aria-hidden="true" {...rest} />;
}
