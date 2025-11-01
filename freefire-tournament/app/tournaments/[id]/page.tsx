"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function TournamentDetailPage() {
  const params = useParams();
  const tournamentId = params.id;

  // Mock tournament data
  const tournament = {
    id: tournamentId,
    name: "Free Fire Championship 2025",
    date: "November 15, 2025",
    time: "18:00 UTC",
    prizePool: "$50,000",
    slots: "64/100",
    status: "Open",
    type: "Squad",
    region: "Global",
    description:
      "Join the most prestigious Free Fire tournament of the year! Compete against the best teams from around the world for a massive prize pool and exclusive rewards.",
    rules: [
      "Teams must consist of 4 players",
      "All players must be level 30 or above",
      "No hacking or cheating allowed - violators will be permanently banned",
      "Teams must join the room 15 minutes before start time",
      "Follow all in-game rules and moderator instructions",
    ],
    prizes: [
      { place: "1st Place", amount: "$20,000", reward: "Champion Trophy + Exclusive Skin Bundle" },
      { place: "2nd Place", amount: "$12,000", reward: "Runner-up Trophy + Premium Skins" },
      { place: "3rd Place", amount: "$8,000", reward: "Bronze Trophy + Weapon Skins" },
      { place: "4th-10th", amount: "$1,500 each", reward: "In-game Currency" },
    ],
    schedule: [
      { round: "Registration", time: "Now - Nov 14, 18:00 UTC", status: "Open" },
      { round: "Check-in", time: "Nov 15, 17:00 UTC", status: "Upcoming" },
      { round: "Round 1", time: "Nov 15, 18:00 UTC", status: "Upcoming" },
      { round: "Round 2", time: "Nov 15, 19:00 UTC", status: "Upcoming" },
      { round: "Semi Finals", time: "Nov 15, 20:00 UTC", status: "Upcoming" },
      { round: "Grand Finals", time: "Nov 15, 21:00 UTC", status: "Upcoming" },
    ],
  };

  const brackets = [
    { team1: "Team Phoenix", team2: "Team Dragon", score: "TBD", round: "Quarter Finals" },
    { team1: "Team Thunder", team2: "Team Storm", score: "TBD", round: "Quarter Finals" },
    { team1: "Team Blaze", team2: "Team Frost", score: "TBD", round: "Quarter Finals" },
    { team1: "Team Shadow", team2: "Team Light", score: "TBD", round: "Quarter Finals" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-600/20 to-red-600/20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`px-4 py-1 rounded-full text-sm font-semibold ${
                    tournament.status === "Open"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  }`}
                >
                  {tournament.status}
                </span>
                <span className="px-4 py-1 rounded-full text-sm font-semibold bg-gray-700 text-gray-300">
                  {tournament.type}
                </span>
                <span className="px-4 py-1 rounded-full text-sm font-semibold bg-gray-700 text-gray-300">
                  {tournament.region}
                </span>
              </div>
              <h1 className="text-5xl font-bold text-white mb-4">{tournament.name}</h1>
              <div className="flex flex-wrap gap-6 text-gray-300">
                <div>
                  <span className="text-gray-500">Date:</span> {tournament.date}
                </div>
                <div>
                  <span className="text-gray-500">Time:</span> {tournament.time}
                </div>
                <div>
                  <span className="text-gray-500">Slots:</span> {tournament.slots}
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600 mb-2">
                {tournament.prizePool}
              </div>
              <div className="text-gray-400">Total Prize Pool</div>
              <Link
                href="/tournaments/register"
                className="mt-4 inline-block px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all transform hover:scale-105"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-4">About Tournament</h2>
              <p className="text-gray-300 leading-relaxed">{tournament.description}</p>
            </div>

            {/* Rules */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-4">Tournament Rules</h2>
              <ul className="space-y-3">
                {tournament.rules.map((rule, index) => (
                  <li key={index} className="flex items-start text-gray-300">
                    <span className="text-orange-500 mr-3 mt-1">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prize Distribution */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Prize Distribution</h2>
              <div className="space-y-4">
                {tournament.prizes.map((prize, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-800/50 rounded-lg border border-gray-700"
                  >
                    <div>
                      <div className="text-white font-semibold text-lg">{prize.place}</div>
                      <div className="text-gray-400 text-sm">{prize.reward}</div>
                    </div>
                    <div className="text-orange-500 font-bold text-xl mt-2 sm:mt-0">{prize.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Brackets */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Tournament Bracket</h2>
              <div className="space-y-4">
                {brackets.map((match, index) => (
                  <div key={index} className="bg-gray-800/50 rounded-lg border border-gray-700 p-4">
                    <div className="text-gray-400 text-sm mb-3">{match.round}</div>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-white font-semibold mb-2">{match.team1}</div>
                        <div className="text-white font-semibold">{match.team2}</div>
                      </div>
                      <div className="text-2xl font-bold text-gray-500 px-6">{match.score}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center text-gray-400 text-sm">
                Brackets will be updated as teams register and matches are played
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Schedule */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 sticky top-20">
              <h3 className="text-xl font-bold text-white mb-4">Schedule</h3>
              <div className="space-y-3">
                {tournament.schedule.map((item, index) => (
                  <div key={index} className="pb-3 border-b border-gray-700 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-white font-semibold text-sm">{item.round}</div>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          item.status === "Open"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-gray-700 text-gray-400"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <div className="text-gray-400 text-xs">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-gradient-to-br from-orange-600/10 to-red-600/10 rounded-xl p-6 border border-orange-500/30">
              <h3 className="text-white font-semibold mb-3">Need Help?</h3>
              <p className="text-gray-300 text-sm mb-4">
                Join our Discord server for support, updates, and to connect with other players.
              </p>
              <a
                href="#"
                className="block w-full py-2 bg-gray-800 text-white text-center font-semibold rounded-lg hover:bg-gray-700 transition-all text-sm"
              >
                Join Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
