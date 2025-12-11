import React from "react";

const Message = ({ username, text, currentUser }) => {
  const isMine = username === currentUser;

  return (
    <div className={`mb-3 ${isMine ? "text-right" : "text-left"}`}>
      <div
        className={`inline-block px-4 py-2 rounded-xl max-w-[70%] ${
          isMine
            ? "bg-green-100 text-right self-end"
            : "bg-gray-100 text-left"
        }`}
      >
        {!isMine && <strong className="font-semibold">{username}: </strong>}
        <span>{text}</span>
      </div>
    </div>
  );
};

export default Message;
