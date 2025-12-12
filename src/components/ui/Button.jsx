import React from "react";

const variantClasses = {
  primary:
    "bg-gradient-primary text-white shadow-glow-primary hover:shadow-glow-strong hover:scale-[1.02]",
  secondary:
    "bg-secondary text-black shadow-glow-secondary hover:bg-secondary/90 hover:scale-[1.02]",
  ghost:
    "bg-transparent text-text hover:bg-glass-hover hover:text-text",
  outline:
    "bg-transparent text-text border border-glass-border hover:bg-glass-hover hover:border-primary/50",
};

const sizeClasses = {
  sm: "px-4 py-2 text-sm rounded-xl",
  md: "px-6 py-3 text-base rounded-2xl",
  lg: "px-8 py-4 text-lg rounded-[2.5rem]",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  icon = null,
  iconPosition = "left",
  children,
  ...rest
}) {
  const baseClass =
    "inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed";

  const composedClass = [baseClass, variantClasses[variant] ?? variantClasses.primary, sizeClasses[size] ?? sizeClasses.md, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={composedClass} aria-busy={loading} {...rest}>
      {loading && <span className="h-4 w-4 rounded-full border-2 border-text-muted/40 border-t-text animate-spin" aria-hidden="true" />}
      {!loading && icon && iconPosition === "left" ? <span className="inline-flex" aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
      {!loading && icon && iconPosition === "right" ? <span className="inline-flex" aria-hidden="true">{icon}</span> : null}
    </Component>
  );
}
