"use client";
import { motion } from "framer-motion";

type HeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  chips?: string[];
  align?: "left" | "right";
  className?: string;
};

export const Header = ({
  eyebrow,
  title,
  description,
  chips,
  align,
  className,
}: HeaderProps) => {
  const alignment =
    align === "left"
      ? "mx-0 max-w-3xl text-left"
      : "mx-auto max-w-4xl text-center";

  const chipJustify = align === "left" ? "justify-start" : "justify-center";
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`${alignment} ${className}`}
    >
      <p className="mb-3 text-xs uppercase tracking-[0.35em] text-cyan-200/80 sm:text-sm">
        {eyebrow}
      </p>
      <h1 className="text-3xl font-(family-name:--font-lato) uppercase tracking-widest text-white sm:text-5xl md:text-6xl">
        {title}
      </h1>

      {description && <p className="mt-4 text-white/70">{description}</p>}

      {chips && chips.length > 0 && (
        <div
          className={`mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.22em] text-white/45 ${chipJustify}`}
        >
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/10 px-3 py-1"
            >
              {chip}
            </span>
          ))}
        </div>
      )}
    </motion.header>
  );
};
