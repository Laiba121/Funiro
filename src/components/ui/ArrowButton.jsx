import React from "react";

export default function ArrowButton({
  onClick,
  icon: Icon,
  size = "xl",
  bg = "bg-yellow-600",
  color = "text-white",
  hover = "hover:bg-yellow-700",
  className = "",
}) {
  return (
    <button
      onClick={onClick}
      className={`
        ${bg} ${color} p-3 shadow transition
         ${hover} ${className}
      `}
    >
      <Icon className={`text-${size}`} />
    </button>
  );
}
