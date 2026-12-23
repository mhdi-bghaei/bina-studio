import {
  Baby,
  Eye,
  Glasses,
  ScanEye,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/clinic";

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "eye":
      return <Eye className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "scanEye":
      return <ScanEye className={className} aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "baby":
      return <Baby className={className} aria-hidden="true" />;
    case "glasses":
      return <Glasses className={className} aria-hidden="true" />;
  }
}