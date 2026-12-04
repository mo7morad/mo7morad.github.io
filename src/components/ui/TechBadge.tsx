import {
  Activity,
  Bot,
  Camera,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  FileCode2,
  FlaskConical,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Network,
  Radio,
  Search,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";

interface TechBadgeProps {
  label: string;
  size?: "sm" | "md";
  variant?: "spec" | "pill";
}

function getSignifier(label: string): ReactNode {
  const key = label.trim().toLowerCase();

  // TypeScript
  if (key === "typescript") {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="14" height="14" rx="2.5" fill="#3178C6" />
        <path
          d="M4.2 7.2H8.4V8.4H6.95V13H5.65V8.4H4.2V7.2ZM11.15 13.15C10.25 13.15 9.5 12.88 9.05 12.52V11.18C9.55 11.6 10.26 11.88 10.97 11.88C11.58 11.88 11.9 11.64 11.9 11.27C11.9 10.9 11.6 10.71 10.8 10.42C9.68 10.02 9.02 9.54 9.02 8.53C9.02 7.5 9.83 6.86 11.08 6.86C11.85 6.86 12.45 7.03 12.92 7.28V8.56C12.43 8.25 11.85 8.06 11.22 8.06C10.67 8.06 10.37 8.27 10.37 8.58C10.37 8.95 10.67 9.1 11.53 9.42C12.71 9.85 13.28 10.34 13.28 11.3C13.28 12.43 12.43 13.15 11.15 13.15Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Cloudflare Workers
  if (key.includes("cloudflare")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          d="M11.6 11.8H3.8C2.4 11.8 1.3 10.7 1.3 9.3C1.3 8.0 2.3 6.9 3.6 6.8C4.1 5.0 5.7 3.8 7.6 3.8C9.8 3.8 11.6 5.4 11.8 7.5C13.4 7.7 14.7 8.9 14.7 10.4C14.7 11.2 13.9 11.8 11.6 11.8Z"
          fill="#F38020"
        />
        <path d="M12.4 8.2L14.4 6.6L13.6 9.2L12.4 8.2Z" fill="#FAAD3F" />
      </svg>
    );
  }

  // Supabase / PostgreSQL
  if (key.includes("supabase") || key.includes("postgresql")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          d="M9.1 14.3C8.7 14.8 7.9 14.5 7.9 13.8V8.9H12.9C13.7 8.9 14.1 9.8 13.6 10.4L9.1 14.3Z"
          fill="#3ECF8E"
        />
        <path
          d="M6.9 1.7C7.3 1.2 8.1 1.5 8.1 2.2V7.1H3.1C2.3 7.1 1.9 6.2 2.4 5.6L6.9 1.7Z"
          fill="#249361"
        />
      </svg>
    );
  }

  // SwiftUI
  if (key.includes("swiftui")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="14" height="14" rx="3.2" fill="#007AFF" />
        <rect x="3.5" y="4" width="6.5" height="5.5" rx="1.2" fill="#FFFFFF" fillOpacity="0.45" />
        <rect x="6" y="6.5" width="6.5" height="5.5" rx="1.2" fill="#FFFFFF" />
      </svg>
    );
  }

  // SwiftData
  if (key.includes("swiftdata")) {
    return <Database className="h-3.5 w-3.5 shrink-0 text-inkSecondary" aria-hidden="true" />;
  }

  // Swift / Swift Testing / iOS & iPadOS
  if (key.includes("swift") || key.includes("ios & ipados")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="14" height="14" rx="3.2" fill="#F05138" />
        <path
          d="M11.9 10.2C12.3 9.0 12.1 7.4 11.2 5.9C10.4 4.5 9.4 3.7 9.4 3.7C10.1 5.0 10.2 6.5 9.8 7.7C8.2 6.5 6.4 5.0 5.0 3.7C5.9 5.2 7.2 6.8 8.3 7.9C6.8 7.3 5.1 6.1 3.9 4.8C4.8 6.4 6.2 7.9 7.8 9.0C6.2 9.4 4.6 9.1 3.3 8.2C4.5 9.9 6.7 11.1 8.8 10.9C9.7 10.8 10.4 10.5 11.0 10.1C11.7 10.6 12.4 11.3 12.7 11.9C12.9 11.3 12.5 10.7 11.9 10.2Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // C# / .NET / ASP.NET / ADO.NET / WinForms
  if (
    key.includes("c#") ||
    key.includes(".net") ||
    key.includes("ado.net") ||
    key.includes("winforms")
  ) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="14" height="14" rx="3" fill="#6D28D9" />
        <circle cx="4.3" cy="10.8" r="0.95" fill="#FFFFFF" />
        <path
          d="M6.4 11.4V4.8L11.3 11.4V4.8"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // C++
  if (key === "c++") {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <polygon points="8,1 14,4.5 14,11.5 8,15 2,11.5 2,4.5" fill="#00599C" />
        <path
          d="M7.8 5.9A2.4 2.4 0 1 0 7.8 10.1"
          stroke="#FFFFFF"
          strokeWidth="1.45"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M9.6 7.1V8.9M8.7 8H10.5M12.2 7.1V8.9M11.3 8H13.1"
          stroke="#FFFFFF"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Python
  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          d="M7.9 1.5C5.6 1.5 5.8 2.5 5.8 2.5V4H8.1V4.6H4.1C4.1 4.6 2 4.3 2 6.9C2 9.5 3.8 9.4 3.8 9.4H5V7.9C5 7.9 4.9 6.4 6.5 6.4H9.3C9.3 6.4 10.6 6.4 10.6 5.1V2.9C10.6 2.9 10.8 1.5 7.9 1.5ZM6.4 2.4C6.7 2.4 6.9 2.6 6.9 2.9C6.9 3.2 6.7 3.4 6.4 3.4C6.1 3.4 5.9 3.2 5.9 2.9C5.9 2.6 6.1 2.4 6.4 2.4Z"
          fill="#3776AB"
        />
        <path
          d="M8.1 14.5C10.4 14.5 10.2 13.5 10.2 13.5V12H7.9V11.4H11.9C11.9 11.4 14 11.7 14 9.1C14 6.5 12.2 6.6 12.2 6.6H11V8.1C11 8.1 11.1 9.6 9.5 9.6H6.7C6.7 9.6 5.4 9.6 5.4 10.9V13.1C5.4 13.1 5.2 14.5 8.1 14.5ZM9.6 13.6C9.3 13.6 9.1 13.4 9.1 13.1C9.1 12.8 9.3 12.6 9.6 12.6C9.9 12.6 10.1 12.8 10.1 13.1C10.1 13.4 9.9 13.6 9.6 13.6Z"
          fill="#EAB308"
        />
      </svg>
    );
  }

  // Debian Linux
  if (key.includes("debian")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" fill="#D70A53" />
        <path
          d="M8.4 11.5C6.4 11.6 4.8 10.1 4.9 8.1C5 6.3 6.5 5 8.3 5.1C9.8 5.2 10.9 6.4 10.8 7.9C10.7 9 9.8 9.8 8.7 9.7C7.8 9.6 7.2 8.9 7.3 8C7.4 7.4 7.9 7 8.5 7.1"
          stroke="#FFFFFF"
          strokeWidth="1.25"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  // NGINX
  if (key.includes("nginx")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <polygon points="8,1 14,4.5 14,11.5 8,15 2,11.5 2,4.5" fill="#009639" />
        <path
          d="M5.4 11V5L10.6 11V5"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Vitest
  if (key.includes("vitest")) {
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path d="M9.5 1.5L3.5 9H7.7L6.5 14.5L12.5 7H8.3L9.5 1.5Z" fill="#65A30D" />
      </svg>
    );
  }

  // Unified neutral signifiers for static non-clickable tech badges
  const iconClass = "h-3.5 w-3.5 shrink-0 text-inkSecondary";

  if (key.includes("app attest") || key.includes("ci guardrails")) {
    return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("private cloud compute")) {
    return <Lock className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("foundation models") || key === "afm") {
    return <Sparkles className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("apple vision") || key.includes("yolo")) {
    return <Eye className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("cloudkit") || key.includes("ubiquitous")) {
    return <Cloud className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("core ml")) {
    return <Cpu className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("sql server")) {
    return <Database className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("github") || key.startsWith("git")) {
    return <GitBranch className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("claude")) {
    return <Bot className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("pi-hole")) {
    return <Shield className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("immich")) {
    return <Camera className={iconClass} aria-hidden="true" />;
  }
  if (key === "n8n") {
    return <Workflow className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("sse") || key.includes("rest")) {
    return <Radio className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("openapi")) {
    return <FileCode2 className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("xctest") || key.includes("property") || key.includes("unit test")) {
    return <FlaskConical className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("bola") || key.includes("jwt") || key.includes("threat")) {
    return <ShieldAlert className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("http") || key.includes("black-box")) {
    return <Search className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("dns")) {
    return <Network className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("provenance") || key.includes("data structures")) {
    return <Layers className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("ssh")) {
    return <Terminal className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("typed") || key.includes("modular")) {
    return <Code2 className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("auth")) {
    return <KeyRound className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("mobile") || key.includes("ios")) {
    return <Smartphone className={iconClass} aria-hidden="true" />;
  }
  if (key.includes("server")) {
    return <Server className={iconClass} aria-hidden="true" />;
  }

  return <Activity className={iconClass} aria-hidden="true" />;
}

export function TechBadge({
  label,
  size = "sm",
  variant = "spec",
}: TechBadgeProps) {
  if (variant === "pill") {
    const sizeClass =
      size === "md" ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[11px]";
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-md border border-borderSubtle/80 bg-elevatedSoft/60 font-mono text-inkSecondary ${sizeClass}`}
      >
        {getSignifier(label)}
        <span>{label}</span>
      </span>
    );
  }

  const textClass = size === "md" ? "text-[13px]" : "text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-inkPrimary ${textClass}`}
    >
      {getSignifier(label)}
      <span>{label}</span>
    </span>
  );
}
