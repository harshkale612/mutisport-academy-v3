import React from "react";

const CardContext = React.createContext({ density: "default" });

export function Card({ as: Component = "div", className = "", density = "default", surface = "glass", children, ...rest }) {
  const baseClass =
    "relative overflow-hidden border rounded-3xl transition-all duration-300";
  const densityClass = density === "compact" ? "p-4" : density === "cozy" ? "p-6" : "p-8";
  const surfaceClass = surface === "glass" ? "bg-glass-bg border-glass-border backdrop-blur-xl shadow-glass-card" : "bg-card-bg border-card-border";

  return (
    <CardContext.Provider value={{ density }}>
      <Component className={[baseClass, densityClass, surfaceClass, className].filter(Boolean).join(" ")} {...rest}>
        {children}
      </Component>
    </CardContext.Provider>
  );
}

export function CardMedia({ children, className = "", ...rest }) {
  return (
    <div className={["relative overflow-hidden rounded-[2rem]", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  const { density } = React.useContext(CardContext);
  const paddingClass = density === "compact" ? "mt-4" : "mt-6";
  return <div className={["space-y-3", paddingClass, className].filter(Boolean).join(" ")}>{children}</div>;
}

export function CardEyebrow({ children, className = "" }) {
  return <p className={["text-xs uppercase tracking-[0.3em] text-text-muted", className].filter(Boolean).join(" ")}>{children}</p>;
}

export function CardTitle({ as: Component = "h3", children, className = "" }) {
  return <Component className={["font-display text-2xl font-bold text-text", className].filter(Boolean).join(" ")}>{children}</Component>;
}

export function CardDescription({ children, className = "" }) {
  return <p className={["text-sm text-text-muted", className].filter(Boolean).join(" ")}>{children}</p>;
}

export function CardFooter({ children, className = "" }) {
  return <div className={["pt-4 mt-4 border-t border-glass-border flex items-center justify-between", className].filter(Boolean).join(" ")}>{children}</div>;
}
