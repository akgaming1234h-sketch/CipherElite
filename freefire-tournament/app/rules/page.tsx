export default function RulesPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-900 to-orange-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tournament Rules
          </h1>
          <p className="text-xl text-gray-300">
            Please read and understand all rules before participating
          </p>
        </div>
      </section>

      {/* Rules Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {/* General Rules */}
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3 text-xl">
                  📋
                </span>
                General Rules
              </h2>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">1.</span>
                  <span>All participants must be registered with valid Free Fire Game IDs before the tournament starts.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">2.</span>
                  <span>Players must join the tournament lobby 15 minutes before the scheduled start time.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">3.</span>
                  <span>Late entries will not be accepted once the tournament has begun.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">4.</span>
                  <span>All participants must maintain respectful behavior towards other players and organizers.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">5.</span>
                  <span>Tournament organizers reserve the right to disqualify any player for rule violations.</span>
                </li>
              </ul>
            </div>

            {/* Fair Play */}
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3 text-xl">
                  ⚖️
                </span>
                Fair Play Policy
              </h2>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">1.</span>
                  <span>Use of hacks, cheats, or any third-party software is strictly prohibited and will result in immediate disqualification and ban.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">2.</span>
                  <span>Teaming in solo tournaments is not allowed. Players caught teaming will be disqualified.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">3.</span>
                  <span>Stream sniping or ghosting is prohibited and may result in disqualification.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">4.</span>
                  <span>Players may be required to stream their gameplay or provide recordings if requested by organizers.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">5.</span>
                  <span>Any suspicious activity will be investigated, and appropriate action will be taken.</span>
                </li>
              </ul>
            </div>

            {/* Team Rules */}
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3 text-xl">
                  👥
                </span>
                Team Tournament Rules
              </h2>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">1.</span>
                  <span>All team members must be registered before the registration deadline.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">2.</span>
                  <span>Teams must have the exact number of players required for the tournament format (Duo: 2, Squad: 4).</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">3.</span>
                  <span>Substitutions are not allowed after registration closes unless approved by organizers.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">4.</span>
                  <span>All team members must be present at the start of each match.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">5.</span>
                  <span>Team names must be appropriate and not contain offensive language.</span>
                </li>
              </ul>
            </div>

            {/* Prize Distribution */}
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3 text-xl">
                  💰
                </span>
                Prize Distribution
              </h2>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">1.</span>
                  <span>Prizes will be distributed within 7 business days after tournament completion.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">2.</span>
                  <span>Winners must provide valid payment information for prize transfer.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">3.</span>
                  <span>For team tournaments, prizes will be distributed equally among team members unless specified otherwise.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">4.</span>
                  <span>Winners may be required to provide identification for verification purposes.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">5.</span>
                  <span>Taxes and fees are the responsibility of the prize recipients.</span>
                </li>
              </ul>
            </div>

            {/* Technical Requirements */}
            <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-3 text-xl">
                  🔧
                </span>
                Technical Requirements
              </h2>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">1.</span>
                  <span>Players are responsible for their own internet connection and device performance.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">2.</span>
                  <span>Disconnections due to technical issues are the player&apos;s responsibility and will not result in match restarts.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">3.</span>
                  <span>Players must have the latest version of Free Fire installed.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1 font-bold">4.</span>
                  <span>Recommended minimum: Stable internet connection with at least 5 Mbps speed.</span>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 rounded-xl">
              <h2 className="text-2xl font-bold text-white mb-4">Questions About Rules?</h2>
              <p className="text-white/90 mb-6">
                If you have any questions or need clarification about tournament rules, 
                please contact our support team.
              </p>
              <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
