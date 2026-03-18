"use client";

import React, { useState, useEffect } from "react";

import GameBoard from "../components/GameBoard";
import ScoreBoard from "../components/ScoreBoard";

import { GiCardJoker } from "react-icons/gi";

import {FaAppleAlt, FaLemon, FaHeart, FaStar, FaMoon, FaSun, FaBell, FaCloud
} from "react-icons/fa";

const ICONS = [
  { icon: FaAppleAlt, color: "#ef4444" },
  { icon: FaLemon, color: "#eab308" },
  { icon: FaHeart, color: "#ec4899" },
  { icon: FaStar, color: "#f97316" },
  { icon: FaMoon, color: "#373ad1" },
  { icon: FaSun, color: "#facc15" },
  { icon: FaBell, color: "#22c55e" },
  { icon: FaCloud, color: "#38bdf8" }
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (difficulty) => {
  let pairCount = 4;
  if (difficulty === "medium") pairCount = 6;
  if (difficulty === "hard") pairCount = 8;

  const selectedIcons = ICONS.slice(0, pairCount);

  const paired = selectedIcons.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index }
  ]);

  return shuffleArray(paired);
};

export default function Home() {
  const [difficulty, setDifficulty] = useState("easy");

  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);

  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    setCards(createCards(difficulty));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
  }, [difficulty]);

  useEffect(() => {
  // stop kalau game selesai
    if (matchedCards.length === cards.length && cards.length > 0) return;

    const timer = setInterval(() => {
      setTime(prev => prev + 1);
  }, 1000);

  return () => clearInterval(timer);

}, [matchedCards, cards]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;

      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      setMoves(prev => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = () => {
    setCards(createCards(difficulty));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-indigo-950 to-purple-900 p-4">

    <h1 className="text-7xl font-extrabold flex items-center gap-4 text-white drop-shadow-lg">
      <GiCardJoker className="text-yellow-300 text-5xl" />
      <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
        Memory Card
      </span>
    </h1>

      {/* Difficulty */}
      <div className="flex gap-3 mt-4 mb-4">

      <button
      onClick={() => setDifficulty("easy")}
      className="px-5 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-green-400 to-emerald-600 hover:scale-110 hover:shadow-lg transition-all"
      >
      Easy (4)
      </button>

      <button
        onClick={() => setDifficulty("medium")}
        className="px-5 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-yellow-400 to-orange-500 hover:scale-110 hover:shadow-lg transition-all"
      >
        Medium (6)
      </button>

      <button
        onClick={() => setDifficulty("hard")}
        className="px-5 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 to-pink-600 hover:scale-110 hover:shadow-lg transition-all"
      >
        Hard (8)
      </button>

      </div>

      <ScoreBoard
        moves={moves}
        time={time}
        matchedCount={matchedCards.length / 2}
        totalPairs={cards.length / 2}
        onReset={resetGame}
      />

      <div className="bg-white/5 backdrop-blur-lg border border-white/20 shadow-[0_0_30px_rgba(168,85,247,0.4)] p-6 rounded-2xl">

        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />

      </div>

    </div>
  );
}