import React from "react";

export default function Container({
  as: Component = "div",
  children,
  className = "",
  size = "default",
  ...rest
}) {
  const sizeClass = size === "wide" ? "site-container site-container--wide" : "site-container";
  const composedClassName = `${sizeClass}${className ? ` ${className}` : ""}`;

  return (
    <Component className={composedClassName} {...rest}>
      {children}
    </Component>
  );
}
