import type { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
  size?: "xs" | "sm" | "md";
  className?: string;
  screenClassName?: string;
}

const FRAME_STYLES = {
  xs: {
    outer:
      "rounded-[1.05rem] border border-zinc-800/90 bg-[#161618] p-[2px] shadow-md dark:border-zinc-600/70",
    screen: "overflow-hidden rounded-[0.9rem] bg-black",
  },
  sm: {
    outer:
      "rounded-[2.05rem] border border-zinc-800/90 bg-[#161618] p-[3.5px] shadow-device ring-1 ring-inset ring-white/10 dark:border-zinc-600/70",
    screen: "overflow-hidden rounded-[1.78rem] bg-black",
  },
  md: {
    outer:
      "rounded-[2.35rem] border border-zinc-800/90 bg-[#161618] p-[4px] shadow-device ring-1 ring-inset ring-white/10 dark:border-zinc-600/70",
    screen: "overflow-hidden rounded-[2.05rem] bg-black",
  },
} as const;

/**
 * Slim modern Apple-style iPhone bezel with concentric inner screen radius.
 */
export function PhoneFrame({
  children,
  size = "sm",
  className = "",
  screenClassName = "",
}: PhoneFrameProps) {
  const styles = FRAME_STYLES[size];
  return (
    <div className={`${styles.outer} ${className}`.trim()}>
      <div className={`${styles.screen} ${screenClassName}`.trim()}>{children}</div>
    </div>
  );
}
