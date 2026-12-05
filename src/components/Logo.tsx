import Link from "next/link";

type LogoProps = {
  href?: string;
  className?: string;
  markOnly?: boolean;
  size?: "sm" | "md";
  tone?: "dark" | "light";
};

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="64" height="64" rx="18" fill="#10382F" />
      <path
        d="M20 27a12 12 0 0 1 24 0"
        fill="none"
        stroke="#B96A3D"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M16 36l16-12 16 12"
        fill="none"
        stroke="#FBF7F0"
        strokeWidth="3.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M21.5 36v15h21V36"
        fill="none"
        stroke="#FBF7F0"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 51v-9"
        fill="none"
        stroke="#B96A3D"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({
  href = "/",
  className = "",
  markOnly = false,
  size = "md",
  tone = "dark",
}: LogoProps) {
  const markSize = size === "sm" ? "h-9 w-9" : "h-10 w-10";

  const content = (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markSize} />
      {!markOnly && (
        <span
          className={`font-display text-[1.3rem] font-extrabold leading-none tracking-[-0.035em] ${
            tone === "light" ? "text-cream" : "text-ink"
          }`}
        >
          Huurbaken
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="Huurbaken" className="inline-flex rounded-lg">
      {content}
    </Link>
  );
}
