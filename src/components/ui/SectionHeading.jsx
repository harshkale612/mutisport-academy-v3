import React from "react";

const mergeClasses = (...classes) => classes.filter(Boolean).join(" ");

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  kicker = null,
  children,
  className = "",
}) {
  const alignmentClass = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  }[align] ?? "items-start text-left";

  return (
    <div className={mergeClasses("section-heading", alignmentClass, className)}>
      {eyebrow ? <p className="section-heading__eyebrow">{eyebrow}</p> : null}
      {title ? <h2 className="section-heading__title text-3xl md:text-5xl font-semibold">{title}</h2> : null}
      {description ? <p className="section-heading__description">{description}</p> : null}
      {children}
      {kicker}
    </div>
  );
}
