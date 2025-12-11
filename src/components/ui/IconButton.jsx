import React from "react";

export default function IconButton({ icon: Icon, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`text-xl text-gray-700 hover:cursor-pointer hover:text-yellow-600 transition ${className}`}
    >
      <Icon />
    </button>
  );
}
