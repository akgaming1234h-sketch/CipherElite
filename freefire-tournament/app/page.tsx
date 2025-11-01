import Link from "next/link";

export default function Home() {
  const upcomingTournaments = [
    {
      id: 1,
      name: "Free Fire Championship 2025",
      date: "November 15, 2025",
      prizePool: "$50,000",
      slots: "64/100",
      status: "Open",
    },
    {
      id: 2,
      name: "Squad Showdown",
      date: "November 22, 2025",
      prizePool: "$25,000",
      slots: "48/64",
      status: "Open",
    },
    {
      id: 3,
      name: "Solo Masters Cup",
      date: "December 1, 2025",
      prizePool: "$30,000",
      slots: "0/128",
      status: "Coming Soon",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
              Free Fire
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                Tournament Arena
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join the ultimate battle royale competition. Compete with the best players, win amazing prizes, and become a legend.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/tournaments"
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Browse Tournaments
              </Link>
              <Link
                href="/tournaments/register"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/20 transition-all border border-white/20"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            Why Join Our Tournaments?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-orange-500 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg mb-6 flex items-center justify-center text-3xl font-bold text-white">
                $
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Big Prize Pools</h3>
              <p className="text-gray-400">
                Compete for substantial cash prizes and exclusive in-game rewards. Every tournament offers exciting prizes for top performers.
              </p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-orange-500 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg mb-6 flex items-center justify-center text-3xl font-bold text-white">
                ⚡
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Fair Competition</h3>
              <p className="text-gray-400">
                Advanced anti-cheat systems and professional moderation ensure a level playing field for all participants.
              </p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-orange-500 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg mb-6 flex items-center justify-center text-3xl font-bold text-white">
                🏆
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Professional Setup</h3>
              <p className="text-gray-400">
                Experience tournament-grade organization with live brackets, real-time updates, and professional streaming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-white">Upcoming Tournaments</h2>
            <Link
              href="/tournaments"
              className="text-orange-500 hover:text-orange-400 font-semibold transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingTournaments.map((tournament) => (
              <div
                key={tournament.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-orange-500 transition-all transform hover:scale-105"
              >
                <div className="h-48 bg-gradient-to-br from-orange-600/30 to-red-600/30 flex items-center justify-center">
                  <div className="text-6xl">🔥</div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white">{tournament.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        tournament.status === "Open"
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                      }`}
                    >
                      {tournament.status}
                    </span>
                  </div>
                  <div className="space-y-2 mb-6">
                    <p className="text-gray-400">
                      <span className="text-gray-500">Date:</span> {tournament.date}
                    </p>
                    <p className="text-gray-400">
                      <span className="text-gray-500">Prize Pool:</span>{" "}
                      <span className="text-orange-500 font-semibold">{tournament.prizePool}</span>
                    </p>
                    <p className="text-gray-400">
                      <span className="text-gray-500">Slots:</span> {tournament.slots}
                    </p>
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600/20 to-red-600/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Compete?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of players in the most exciting Free Fire tournaments. Register now and start your journey to victory!
          </p>
          <Link
            href="/tournaments/register"
            className="inline-block px-10 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg text-lg"
          >
            Register for Tournament
          </Link>
        </div>
      </section>
    </div>
  );
}
