import React from "react";
import { FaQuestion } from "react-icons/fa";

function Card({ card, isFlipped, isMatched, onFlip }) {

  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  const cardClass = `
    w-20 h-20 flex items-center justify-center text-3xl rounded-2xl cursor-pointer select-none
    transition-all duration-300 transform

    ${
      isOpen
        ? "bg-white text-black scale-110 shadow-[0_0_20px_rgba(255,255,255,0.8)]"
        : "bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 text-white hover:scale-110 hover:rotate-3 hover:shadow-[0_0_25px_rgba(168,85,247,0.8)]"
    }

    ${isMatched ? "ring-4 ring-green-400 animate-pulse" : ""}
  `;

  return (
    <div onClick={handleClick} className={cardClass}>
      {isOpen ? (
        <IconComponent style={{ color: card.color }} />
      ) : (
        <FaQuestion className="text-white/60 text-xl" />
      )}
    </div>
  );
}

export default Card;