import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-orange-900/20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Free Fire
              <span className="block bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                Tournament Arena
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join the ultimate competitive gaming experience. Battle against the best players, 
              climb the leaderboard, and win incredible prizes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/register" 
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-red-700 transition-all transform hover:scale-105"
              >
                Register for Tournament
              </Link>
              <Link 
                href="/tournaments" 
                className="bg-gray-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-700 transition-all border border-gray-700"
              >
                View Tournaments
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">50+</div>
              <div className="text-gray-400">Active Tournaments</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">10K+</div>
              <div className="text-gray-400">Registered Players</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">$50K</div>
              <div className="text-gray-400">Total Prize Pool</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">24/7</div>
              <div className="text-gray-400">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tournaments */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Featured Tournaments</h2>
            <p className="text-gray-400 text-lg">Join the most exciting tournaments happening now</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tournament Card 1 */}
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-500 transition-all transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                <div className="text-white text-6xl font-bold">FF</div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                    LIVE NOW
                  </span>
                  <span className="text-gray-400 text-sm">Solo</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Weekend Warriors</h3>
                <p className="text-gray-400 mb-4">Battle Royale - 100 Players</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-gray-400">Prize Pool</div>
                    <div className="text-xl font-bold text-orange-500">$5,000</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Entry Fee</div>
                    <div className="text-xl font-bold text-white">Free</div>
                  </div>
                </div>
                <Link 
                  href="/tournaments/1" 
                  className="block w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-center py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all"
                >
                  Join Now
                </Link>
              </div>
            </div>

            {/* Tournament Card 2 */}
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-500 transition-all transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <div className="text-white text-6xl font-bold">FF</div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-semibold">
                    UPCOMING
                  </span>
                  <span className="text-gray-400 text-sm">Squad</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Squad Showdown</h3>
                <p className="text-gray-400 mb-4">4v4 Team Battle - 16 Teams</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-gray-400">Prize Pool</div>
                    <div className="text-xl font-bold text-orange-500">$10,000</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Entry Fee</div>
                    <div className="text-xl font-bold text-white">$50</div>
                  </div>
                </div>
                <Link 
                  href="/tournaments/2" 
                  className="block w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-center py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all"
                >
                  Register Team
                </Link>
              </div>
            </div>

            {/* Tournament Card 3 */}
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-500 transition-all transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <div className="text-white text-6xl font-bold">FF</div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-semibold">
                    REGISTRATION OPEN
                  </span>
                  <span className="text-gray-400 text-sm">Duo</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Duo Domination</h3>
                <p className="text-gray-400 mb-4">2v2 Ranked Match - 32 Teams</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-gray-400">Prize Pool</div>
                    <div className="text-xl font-bold text-orange-500">$7,500</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Entry Fee</div>
                    <div className="text-xl font-bold text-white">$25</div>
                  </div>
                </div>
                <Link 
                  href="/tournaments/3" 
                  className="block w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-center py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all"
                >
                  Register Duo
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/tournaments" 
              className="inline-block bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700"
            >
              View All Tournaments
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose Us</h2>
            <p className="text-gray-400 text-lg">The best platform for competitive Free Fire gaming</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Fair Competition</h3>
              <p className="text-gray-400">
                Advanced anti-cheat systems and fair matchmaking ensure every player has an equal chance to win.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Payouts</h3>
              <p className="text-gray-400">
                Win prizes and get paid instantly. Multiple payment methods supported for your convenience.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-3xl">🎮</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">24/7 Support</h3>
              <p className="text-gray-400">
                Our dedicated support team is always available to help you with any questions or issues.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Compete?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of players in the most exciting Free Fire tournaments. 
            Register now and start your journey to victory!
          </p>
          <Link 
            href="/register" 
            className="inline-block bg-white text-orange-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
