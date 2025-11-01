export default function LeaderboardPage() {
  const players = [
    { rank: 1, name: "ProGamer_X", wins: 45, kills: 1250, points: 8500, badge: "🏆" },
    { rank: 2, name: "ShadowNinja", wins: 42, kills: 1180, points: 8200, badge: "🥈" },
    { rank: 3, name: "FireStorm", wins: 40, kills: 1150, points: 8000, badge: "🥉" },
    { rank: 4, name: "ThunderBolt", wins: 38, kills: 1100, points: 7800, badge: "" },
    { rank: 5, name: "IceQueen", wins: 36, kills: 1050, points: 7600, badge: "" },
    { rank: 6, name: "DragonSlayer", wins: 34, kills: 1000, points: 7400, badge: "" },
    { rank: 7, name: "PhoenixRise", wins: 32, kills: 980, points: 7200, badge: "" },
    { rank: 8, name: "VenomStrike", wins: 30, kills: 950, points: 7000, badge: "" },
    { rank: 9, name: "BladeRunner", wins: 28, kills: 920, points: 6800, badge: "" },
    { rank: 10, name: "NightHawk", wins: 26, kills: 900, points: 6600, badge: "" },
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-900 to-orange-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Global Leaderboard
          </h1>
          <p className="text-xl text-gray-300">
            Top players competing for glory and prizes
          </p>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
              <div className="text-2xl font-bold text-orange-500">10,234</div>
              <div className="text-sm text-gray-400">Total Players</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
              <div className="text-2xl font-bold text-orange-500">1,456</div>
              <div className="text-sm text-gray-400">Active Today</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
              <div className="text-2xl font-bold text-orange-500">$125K</div>
              <div className="text-sm text-gray-400">Total Prizes</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
              <div className="text-2xl font-bold text-orange-500">89</div>
              <div className="text-sm text-gray-400">Tournaments</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leaderboard Table */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
            {/* Table Header */}
            <div className="bg-gray-800 px-6 py-4 border-b border-gray-700">
              <div className="grid grid-cols-12 gap-4 text-sm font-semibold text-gray-400">
                <div className="col-span-1">Rank</div>
                <div className="col-span-4">Player</div>
                <div className="col-span-2 text-center">Wins</div>
                <div className="col-span-2 text-center">Kills</div>
                <div className="col-span-3 text-right">Points</div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-800">
              {players.map((player) => (
                <div
                  key={player.rank}
                  className={`px-6 py-4 hover:bg-gray-800/50 transition-colors ${
                    player.rank <= 3 ? "bg-gray-800/30" : ""
                  }`}
                >
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-1">
                      <div className="flex items-center">
                        {player.badge && (
                          <span className="text-2xl mr-2">{player.badge}</span>
                        )}
                        <span
                          className={`text-lg font-bold ${
                            player.rank === 1
                              ? "text-yellow-400"
                              : player.rank === 2
                              ? "text-gray-300"
                              : player.rank === 3
                              ? "text-orange-400"
                              : "text-gray-400"
                          }`}
                        >
                          #{player.rank}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                          {player.name.charAt(0)}
                        </div>
                        <span className="text-white font-semibold">{player.name}</span>
                      </div>
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="text-green-400 font-semibold">{player.wins}</span>
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="text-red-400 font-semibold">{player.kills}</span>
                    </div>
                    <div className="col-span-3 text-right">
                      <span className="text-orange-500 font-bold text-lg">{player.points.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="mt-8 flex justify-center gap-2">
            <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700">
              Previous
            </button>
            <button className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-lg font-semibold">
              1
            </button>
            <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700">
              2
            </button>
            <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700">
              3
            </button>
            <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700">
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
