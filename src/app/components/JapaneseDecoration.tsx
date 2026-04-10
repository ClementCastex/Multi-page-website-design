import { motion } from "motion/react";

export function JapaneseCircle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="100"
        cy="100"
        r="90"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.3"
      />
      <circle
        cx="100"
        cy="100"
        r="70"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.2"
      />
    </svg>
  );
}

export function WavePattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0,60 Q150,20 300,60 T600,60 T900,60 T1200,60"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
        fill="none"
      />
      <path
        d="M0,80 Q150,40 300,80 T600,80 T900,80 T1200,80"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.15"
        fill="none"
      />
    </svg>
  );
}

export function KanjiDecoration({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <div
      className={`text-[#EDEDED]/10 select-none pointer-events-none ${className}`}
      style={{ writingMode: "vertical-rl" }}
    >
      {children}
    </div>
  );
}

export function BambooSeparator() {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center justify-center gap-3 my-16"
    >
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#62A36F]/70 to-transparent" />
      <div className="flex gap-2">
        <div className="w-1 h-1 rounded-full bg-[#62A36F]/80" />
        <div className="w-1 h-1 rounded-full bg-[#62A36F]/80" />
        <div className="w-1 h-1 rounded-full bg-[#62A36F]/80" />
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#62A36F]/70 to-transparent" />
    </motion.div>
  );
}
