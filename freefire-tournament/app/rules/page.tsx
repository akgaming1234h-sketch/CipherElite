export default function RulesPage() {
  const sections = [
    {
      title: "General Rules",
      rules: [
        "All participants must be 13 years or older",
        "Players must have a valid Free Fire account",
        "Account level must be 30 or above",
        "One player can only register for one team per tournament",
        "Teams must check in 15 minutes before tournament start time",
        "Late arrivals may result in disqualification",
      ],
    },
    {
      title: "Team Requirements",
      rules: [
        "Squad tournaments require 4 players per team",
        "Duo tournaments require 2 players per team",
        "Solo tournaments are individual entries",
        "All team members must be registered before the deadline",
        "Team rosters cannot be changed after registration closes",
        "Substitute players are not allowed unless approved by admins",
      ],
    },
    {
      title: "Gameplay Rules",
      rules: [
        "Use of hacks, cheats, or exploits is strictly prohibited",
        "Teaming in solo tournaments is not allowed",
        "Players must follow room ID and password instructions",
        "Recording gameplay is recommended for dispute resolution",
        "Intentional team killing will result in disqualification",
        "Players must use their registered in-game names",
      ],
    },
    {
      title: "Fair Play",
      rules: [
        "Respect all players, moderators, and organizers",
        "Toxic behavior or harassment will not be tolerated",
        "Stream sniping is prohibited",
        "Ghosting or sharing opponent information is not allowed",
        "Follow all instructions from tournament moderators",
        "Disputes must be reported immediately to moderators",
      ],
    },
    {
      title: "Technical Requirements",
      rules: [
        "Stable internet connection is required",
        "Players are responsible for their own technical issues",
        "Disconnections may result in match forfeiture",
        "Use of VPN or proxy servers is not allowed",
        "Device specifications must meet Free Fire minimum requirements",
        "Players must join the official tournament Discord server",
      ],
    },
    {
      title: "Prize Distribution",
      rules: [
        "Winners will be contacted via registered email",
        "Prize money will be distributed within 30 days",
        "Valid identification may be required for prize claims",
        "Taxes and fees are the responsibility of winners",
        "In-game rewards will be credited to registered accounts",
        "Unclaimed prizes after 90 days will be forfeited",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600/20 to-red-600/20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-5xl font-bold text-white mb-4">Tournament Rules</h1>
          <p className="text-xl text-gray-300">
            Please read and understand all rules before participating in any tournament
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Important Notice */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-8">
          <h2 className="text-red-400 font-bold text-xl mb-2">⚠️ Important Notice</h2>
          <p className="text-gray-300">
            Violation of any tournament rules may result in immediate disqualification, prize forfeiture, and permanent ban from future tournaments. By registering, you agree to abide by all rules and decisions made by tournament organizers.
          </p>
        </div>

        {/* Rules Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-sm font-bold mr-3">
                  {index + 1}
                </span>
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.rules.map((rule, ruleIndex) => (
                  <li key={ruleIndex} className="flex items-start text-gray-300">
                    <span className="text-orange-500 mr-3 mt-1 font-bold">•</span>
                    <span className="flex-1">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Anti-Cheat Policy */}
        <div className="mt-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4">Anti-Cheat Policy</h2>
          <p className="text-gray-300 mb-4">
            We take fair play very seriously. Our tournament uses advanced anti-cheat measures including:
          </p>
          <ul className="space-y-2 text-gray-300 mb-6">
            <li className="flex items-start">
              <span className="text-orange-500 mr-3">•</span>
              <span>Real-time monitoring of all matches</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-3">•</span>
              <span>Manual review of suspicious gameplay</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-3">•</span>
              <span>Collaboration with Free Fire's official anti-cheat system</span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-3">•</span>
              <span>Community reporting system</span>
            </li>
          </ul>
          <p className="text-gray-400 text-sm">
            If you suspect cheating, please report it immediately to tournament moderators with evidence (screenshots, recordings, etc.).
          </p>
        </div>

        {/* Contact */}
        <div className="mt-8 bg-gradient-to-r from-orange-600/10 to-red-600/10 rounded-xl p-8 border border-orange-500/30 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Questions About Rules?</h2>
          <p className="text-gray-300 mb-6">
            If you have any questions or need clarification about tournament rules, please contact our support team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all"
            >
              Join Discord
            </a>
            <a
              href="#"
              className="px-8 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
