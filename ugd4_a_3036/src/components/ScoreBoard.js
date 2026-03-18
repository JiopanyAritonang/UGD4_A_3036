import React from "react";
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from "react-icons/fa";

function ScoreBoard({ moves, time, matchedCount, totalPairs, onReset }) {

  const isGameComplete = matchedCount === totalPairs;

  return (
    <div className="text-center mb-6">

      <div className="flex justify-center gap-8 mb-4">

        {/* WAKTU */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-2 rounded-lg shadow-lg">
          <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
            <FaClock /> Waktu
          </p>
          <p className="text-2xl font-bold text-white">{time}s</p>
        </div>

        {/* PERCOBAAN */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-2 rounded-lg shadow-lg">
          <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
            <FaMousePointer /> Percobaan
          </p>
          <p className="text-2xl font-bold text-white">{moves}</p>
        </div>

        {/* DITEMUKAN */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-2 rounded-lg shadow-lg">
          <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
            <FaCheck /> Ditemukan
          </p>
          <p className="text-2xl font-bold text-white">
            {matchedCount}/{totalPairs}
          </p>
        </div>

      </div>

      {isGameComplete && (
        <div className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold shadow-lg text-center">
          🎉 Selamat! Selesai dalam waktu {time}s dengan {moves} percobaan!
        </div>
      )}

      <button
        onClick={onReset}
        className="px-6 py-2 mt-3 bg-yellow-400 text-indigo-900 font-bold rounded-full hover:bg-yellow-300 transition shadow-lg flex items-center gap-2 mx-auto"
      >
        {isGameComplete ? <FaRedo /> : <FaSyncAlt />}
        {isGameComplete ? "Main Lagi" : "Acak Ulang"}
      </button>

    </div>
  );
}

export default ScoreBoard;