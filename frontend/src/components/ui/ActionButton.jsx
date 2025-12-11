import React from "react";

export default function ActionButton({
  label,
  children,
  onClick,
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center font-semibold transition-colors duration-200 ${className}`}
      {...props}
    >
      {children || label}
    </button>
  );
}

