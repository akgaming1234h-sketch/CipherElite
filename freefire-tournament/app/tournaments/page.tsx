"use client";

import Link from "next/link";
import { useState } from "react";

export default function TournamentsPage() {
  const [filter, setFilter] = useState("all");

  const tournaments = [
    {
      id: 1,
      name: "Free Fire Championship 2025",
      date: "November 15, 2025",
      time: "18:00 UTC",
      prizePool: "$50,000",
      slots: "64/100",
      status: "Open",
      type: "Squad",
      region: "Global",
    },
    {
      id: 2,
      name: "Squad Showdown",
      date: "November 22, 2025",
      time: "16:00 UTC",
      prizePool: "$25,000",
      slots: "48/64",
      status: "Open",
      type: "Squad",
      region: "Asia",
    },
    {
      id: 3,
      name: "Solo Masters Cup",
      date: "December 1, 2025",
      time: "20:00 UTC",
      prizePool: "$30,000",
      slots: "0/128",
      status: "Coming Soon",
      type: "Solo",
      region: "Global",
    },
    {
      id: 4,
      name: "Duo Legends Tournament",
      date: "December 8, 2025",
      time: "17:00 UTC",
      prizePool: "$20,000",
      slots: "32/80",
      status: "Open",
      type: "Duo",
      region: "Europe",
    },
    {
      id: 5,
      name: "Weekend Warriors",
      date: "November 10, 2025",
      time: "14:00 UTC",
      prizePool: "$15,000",
      slots: "100/100",
      status: "Full",
      type: "Squad",
      region: "Americas",
    },
    {
      id: 6,
      name: "Clash Royale Pro League",
      date: "December 15, 2025",
      time: "19:00 UTC",
      prizePool: "$40,000",
      slots: "0/96",
      status: "Coming Soon",
      type: "Squad",
      region: "Global",
    },
  ];

  const filteredTournaments = tournaments.filter((tournament) => {
    if (filter === "all") return true;
    if (filter === "open") return tournament.status === "Open";
    if (filter === "upcoming") return tournament.status === "Coming Soon";
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600/20 to-red-600/20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-5xl font-bold text-white mb-4">All Tournaments</h1>
          <p className="text-xl text-gray-300">
            Browse and join exciting Free Fire tournaments from around the world
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              filter === "all"
                ? "bg-gradient-to-r from-orange-600 to-red-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            All Tournaments
          </button>
          <button
            onClick={() => setFilter("open")}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              filter === "open"
                ? "bg-gradient-to-r from-orange-600 to-red-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Open Registration
          </button>
          <button
            onClick={() => setFilter("upcoming")}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              filter === "upcoming"
                ? "bg-gradient-to-r from-orange-600 to-red-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Coming Soon
          </button>
        </div>

        {/* Tournament Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-orange-500 transition-all transform hover:scale-105"
            >
              <div className="h-40 bg-gradient-to-br from-orange-600/30 to-red-600/30 flex items-center justify-center relative">
                <div className="text-5xl">🔥</div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      tournament.status === "Open"
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : tournament.status === "Full"
                        ? "bg-red-500/20 text-red-400 border border-red-500/30"
                        : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    }`}
                  >
                    {tournament.status}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-4">{tournament.name}</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Type:</span>
                    <span className="text-gray-300">{tournament.type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Region:</span>
                    <span className="text-gray-300">{tournament.region}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Date:</span>
                    <span className="text-gray-300">{tournament.date}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Time:</span>
                    <span className="text-gray-300">{tournament.time}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Prize Pool:</span>
                    <span className="text-orange-500 font-semibold">{tournament.prizePool}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Slots:</span>
                    <span className="text-gray-300">{tournament.slots}</span>
                  </div>
                </div>
                <Link
                  href={`/tournaments/${tournament.id}`}
                  className="block w-full py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white text-center font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredTournaments.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No tournaments found matching your filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
