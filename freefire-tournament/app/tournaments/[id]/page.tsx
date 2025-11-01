"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

interface Prize {
  place: string;
  amount: string;
  color: string;
}

interface Tournament {
  name: string;
  type: string;
  mode: string;
  players: string;
  prizePool: string;
  entryFee: string;
  status: string;
  statusColor: string;
  gradient: string;
  date: string;
  time: string;
  description: string;
  rules: string[];
  prizes: Prize[];
}

const tournamentData: Record<string, Tournament> = {
  "1": {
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
    time: "6:00 PM EST",
    description: "Join the ultimate weekend showdown! Battle against 100 players in an intense Battle Royale match. Free entry with amazing prizes for top performers.",
    rules: [
      "No teaming in solo mode",
      "No use of hacks or cheats",
      "Must stream gameplay if requested",
      "Follow all in-game rules and regulations"
    ],
    prizes: [
      { place: "1st Place", amount: "$2,500", color: "text-yellow-400" },
      { place: "2nd Place", amount: "$1,500", color: "text-gray-300" },
      { place: "3rd Place", amount: "$1,000", color: "text-orange-400" }
    ]
  },
  "2": {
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
    time: "8:00 PM EST",
    description: "Assemble your squad and compete for glory! 16 elite teams battle it out in intense 4v4 matches. Strategic gameplay and teamwork are key to victory.",
    rules: [
      "Teams must have 4 registered players",
      "All team members must be present at match time",
      "No substitutions after registration closes",
      "Fair play and sportsmanship required"
    ],
    prizes: [
      { place: "1st Place", amount: "$5,000", color: "text-yellow-400" },
      { place: "2nd Place", amount: "$3,000", color: "text-gray-300" },
      { place: "3rd Place", amount: "$2,000", color: "text-orange-400" }
    ]
  },
  "3": {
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
    time: "7:00 PM EST",
    description: "Partner up and dominate! 32 duo teams compete in ranked matches. Perfect coordination with your partner is essential for success.",
    rules: [
      "Teams must consist of exactly 2 players",
      "Both players must register separately",
      "Communication tools allowed",
      "Must maintain good standing in ranked mode"
    ],
    prizes: [
      { place: "1st Place", amount: "$3,500", color: "text-yellow-400" },
      { place: "2nd Place", amount: "$2,500", color: "text-gray-300" },
      { place: "3rd Place", amount: "$1,500", color: "text-orange-400" }
    ]
  }
};

export default function TournamentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const tournament = tournamentData[id] || tournamentData["1"];

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${tournament.gradient} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <span className={`bg-${tournament.statusColor}-500/20 text-${tournament.statusColor}-400 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm`}>
              {tournament.status}
            </span>
            <span className="text-white/80 text-sm font-semibold">{tournament.type}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {tournament.name}
          </h1>
          <p className="text-xl text-white/90 mb-6">
            {tournament.mode} • {tournament.players}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/register"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 text-center"
            >
              Register Now
            </Link>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all border border-white/30">
              Share Tournament
            </button>
          </div>
        </div>
      </section>

      {/* Tournament Info */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="text-sm text-gray-400 mb-2">Prize Pool</div>
              <div className="text-3xl font-bold text-orange-500">{tournament.prizePool}</div>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="text-sm text-gray-400 mb-2">Entry Fee</div>
              <div className="text-3xl font-bold text-white">{tournament.entryFee}</div>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="text-sm text-gray-400 mb-2">Date</div>
              <div className="text-xl font-bold text-white">{tournament.date}</div>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="text-sm text-gray-400 mb-2">Time</div>
              <div className="text-xl font-bold text-white">{tournament.time}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-4">About Tournament</h2>
                <p className="text-gray-400 leading-relaxed">
                  {tournament.description}
                </p>
              </div>

              {/* Rules */}
              <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-4">Tournament Rules</h2>
                <ul className="space-y-3">
                  {tournament.rules.map((rule: string, index: number) => (
                    <li key={index} className="flex items-start text-gray-400">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bracket */}
              <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Tournament Bracket</h2>
                <div className="space-y-4">
                  {/* Round 1 */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-300 mb-3">Round 1 - Quarterfinals</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Team Alpha</span>
                          <span className="text-green-400 font-bold">WIN</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-400">
                          <span>Team Beta</span>
                          <span>LOSS</span>
                        </div>
                      </div>
                      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Team Gamma</span>
                          <span className="text-green-400 font-bold">WIN</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-400">
                          <span>Team Delta</span>
                          <span>LOSS</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Round 2 */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-300 mb-3">Round 2 - Semifinals</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Team Alpha</span>
                          <span className="text-yellow-400 font-bold">LIVE</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-400">
                          <span>Team Gamma</span>
                          <span className="text-yellow-400 font-bold">LIVE</span>
                        </div>
                      </div>
                      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 opacity-50">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-400">TBD</span>
                          <span className="text-gray-500">-</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-400">
                          <span>TBD</span>
                          <span className="text-gray-500">-</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Finals */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-300 mb-3">Finals</h3>
                    <div className="bg-gray-800 p-6 rounded-lg border border-orange-500/50">
                      <div className="text-center text-gray-400">
                        Finals match will be announced soon
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Prize Distribution */}
              <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Prize Distribution</h2>
                <div className="space-y-4">
                  {tournament.prizes.map((prize: Prize, index: number) => (
                    <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                      <div className="text-sm text-gray-400 mb-1">{prize.place}</div>
                      <div className={`text-2xl font-bold ${prize.color}`}>{prize.amount}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  <Link
                    href="/register"
                    className="block w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-center py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all"
                  >
                    Register Now
                  </Link>
                  <button className="block w-full bg-gray-800 text-white text-center py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700">
                    View Rules
                  </button>
                  <button className="block w-full bg-gray-800 text-white text-center py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700">
                    Contact Support
                  </button>
                </div>
              </div>

              {/* Tournament Info */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-400 mb-3">Need Help?</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Have questions about this tournament? Our support team is here to help!
                </p>
                <button className="text-blue-400 font-semibold text-sm hover:text-blue-300 transition-colors">
                  Contact Support →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
