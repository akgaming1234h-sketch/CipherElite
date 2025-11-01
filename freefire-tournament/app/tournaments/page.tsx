"use client";

import Link from "next/link";
import { useState } from "react";

const tournaments = [
  {
    id: 1,
    name: "Weekend Warriors",
    type: "Solo",
    mode: "Battle Royale",
    players: "100 Players",
    prizePool: "$5,000",
    entryFee: "Free",
    status: "LIVE NOW",
    statusColor: "green",
    gradient: "from-orange-500 to-red-600",
    date: "Nov 1, 2025",
    time: "6:00 PM EST"
  },
  {
    id: 2,
    name: "Squad Showdown",
    type: "Squad",
    mode: "4v4 Team Battle",
    players: "16 Teams",
    prizePool: "$10,000",
    entryFee: "$50",
    status: "UPCOMING",
    statusColor: "blue",
    gradient: "from-purple-500 to-pink-600",
    date: "Nov 5, 2025",
    time: "8:00 PM EST"
  },
  {
    id: 3,
    name: "Duo Domination",
    type: "Duo",
    mode: "2v2 Ranked Match",
    players: "32 Teams",
    prizePool: "$7,500",
    entryFee: "$25",
    status: "REGISTRATION OPEN",
    statusColor: "yellow",
    gradient: "from-cyan-500 to-blue-600",
    date: "Nov 3, 2025",
    time: "7:00 PM EST"
  },
  {
    id: 4,
    name: "Pro League Finals",
    type: "Squad",
    mode: "Battle Royale",
    players: "20 Teams",
    prizePool: "$25,000",
    entryFee: "$100",
    status: "UPCOMING",
    statusColor: "blue",
    gradient: "from-yellow-500 to-orange-600",
    date: "Nov 10, 2025",
    time: "9:00 PM EST"
  },
  {
    id: 5,
    name: "Rookie Rush",
    type: "Solo",
    mode: "Battle Royale",
    players: "50 Players",
    prizePool: "$2,000",
    entryFee: "Free",
    status: "LIVE NOW",
    statusColor: "green",
    gradient: "from-green-500 to-teal-600",
    date: "Nov 1, 2025",
    time: "5:00 PM EST"
  },
  {
    id: 6,
    name: "Elite Championship",
    type: "Squad",
    mode: "5v5 Team Battle",
    players: "12 Teams",
    prizePool: "$15,000",
    entryFee: "$75",
    status: "REGISTRATION OPEN",
    statusColor: "yellow",
    gradient: "from-red-500 to-pink-600",
    date: "Nov 8, 2025",
    time: "8:30 PM EST"
  }
];

export default function TournamentsPage() {
  const [filter, setFilter] = useState("all");

  const filteredTournaments = tournaments.filter(tournament => {
    if (filter === "all") return true;
    if (filter === "live") return tournament.status === "LIVE NOW";
    if (filter === "upcoming") return tournament.status === "UPCOMING";
    if (filter === "open") return tournament.status === "REGISTRATION OPEN";
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-900 to-orange-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            All Tournaments
          </h1>
          <p className="text-xl text-gray-300">
            Browse and join the best Free Fire tournaments
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter("all")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === "all"
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              All Tournaments
            </button>
            <button
              onClick={() => setFilter("live")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === "live"
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              Live Now
            </button>
            <button
              onClick={() => setFilter("upcoming")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === "upcoming"
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setFilter("open")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === "open"
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              Registration Open
            </button>
          </div>
        </div>
      </section>

      {/* Tournament Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTournaments.map((tournament) => (
              <div
                key={tournament.id}
                className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-500 transition-all transform hover:scale-105"
              >
                <div className={`h-48 bg-gradient-to-br ${tournament.gradient} flex items-center justify-center`}>
                  <div className="text-white text-6xl font-bold">FF</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`bg-${tournament.statusColor}-500/20 text-${tournament.statusColor}-400 px-3 py-1 rounded-full text-sm font-semibold`}
                    >
                      {tournament.status}
                    </span>
                    <span className="text-gray-400 text-sm">{tournament.type}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{tournament.name}</h3>
                  <p className="text-gray-400 mb-2">{tournament.mode} - {tournament.players}</p>
                  <p className="text-gray-500 text-sm mb-4">{tournament.date} at {tournament.time}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm text-gray-400">Prize Pool</div>
                      <div className="text-xl font-bold text-orange-500">{tournament.prizePool}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Entry Fee</div>
                      <div className="text-xl font-bold text-white">{tournament.entryFee}</div>
                    </div>
                  </div>
                  <Link
                    href={`/tournaments/${tournament.id}`}
                    className="block w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-center py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
