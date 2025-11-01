"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    tournamentId: "",
    teamName: "",
    playerName: "",
    playerId: "",
    email: "",
    discord: "",
    teamType: "squad",
    region: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">✓</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Registration Successful!</h2>
          <p className="text-gray-300 mb-8">
            Thank you for registering! We've sent a confirmation email to <strong>{formData.email}</strong>.
            Please check your inbox for further instructions.
          </p>
          <div className="bg-gray-800/50 rounded-lg p-6 mb-8 text-left">
            <h3 className="text-white font-semibold mb-4">Next Steps:</h3>
            <ol className="space-y-2 text-gray-300">
              <li>1. Check your email for tournament details and room ID</li>
              <li>2. Join our Discord server for updates</li>
              <li>3. Be online 15 minutes before the tournament starts</li>
              <li>4. Follow all tournament rules and guidelines</li>
            </ol>
          </div>
          <button
            onClick={() => setSubmitted(false)}
            className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all"
          >
            Register Another Team
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600/20 to-red-600/20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-5xl font-bold text-white mb-4">Tournament Registration</h1>
          <p className="text-xl text-gray-300">
            Fill out the form below to register for a tournament
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700">
          {/* Tournament Selection */}
          <div className="mb-6">
            <label htmlFor="tournamentId" className="block text-white font-semibold mb-2">
              Select Tournament *
            </label>
            <select
              id="tournamentId"
              name="tournamentId"
              required
              value={formData.tournamentId}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500 transition-colors"
            >
              <option value="">Choose a tournament...</option>
              <option value="1">Free Fire Championship 2025 - $50,000</option>
              <option value="2">Squad Showdown - $25,000</option>
              <option value="4">Duo Legends Tournament - $20,000</option>
            </select>
          </div>

          {/* Team Type */}
          <div className="mb-6">
            <label htmlFor="teamType" className="block text-white font-semibold mb-2">
              Team Type *
            </label>
            <select
              id="teamType"
              name="teamType"
              required
              value={formData.teamType}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500 transition-colors"
            >
              <option value="solo">Solo</option>
              <option value="duo">Duo</option>
              <option value="squad">Squad (4 Players)</option>
            </select>
          </div>

          {/* Team Name */}
          <div className="mb-6">
            <label htmlFor="teamName" className="block text-white font-semibold mb-2">
              Team Name *
            </label>
            <input
              type="text"
              id="teamName"
              name="teamName"
              required
              value={formData.teamName}
              onChange={handleChange}
              placeholder="Enter your team name"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Player Name */}
          <div className="mb-6">
            <label htmlFor="playerName" className="block text-white font-semibold mb-2">
              Team Leader In-Game Name *
            </label>
            <input
              type="text"
              id="playerName"
              name="playerName"
              required
              value={formData.playerName}
              onChange={handleChange}
              placeholder="Enter your in-game name"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Player ID */}
          <div className="mb-6">
            <label htmlFor="playerId" className="block text-white font-semibold mb-2">
              Team Leader Player ID *
            </label>
            <input
              type="text"
              id="playerId"
              name="playerId"
              required
              value={formData.playerId}
              onChange={handleChange}
              placeholder="Enter your Free Fire player ID"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-white font-semibold mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Discord */}
          <div className="mb-6">
            <label htmlFor="discord" className="block text-white font-semibold mb-2">
              Discord Username *
            </label>
            <input
              type="text"
              id="discord"
              name="discord"
              required
              value={formData.discord}
              onChange={handleChange}
              placeholder="username#1234"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Region */}
          <div className="mb-8">
            <label htmlFor="region" className="block text-white font-semibold mb-2">
              Region *
            </label>
            <select
              id="region"
              name="region"
              required
              value={formData.region}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500 transition-colors"
            >
              <option value="">Select your region...</option>
              <option value="asia">Asia</option>
              <option value="europe">Europe</option>
              <option value="americas">Americas</option>
              <option value="mena">MENA</option>
              <option value="oceania">Oceania</option>
            </select>
          </div>

          {/* Terms */}
          <div className="mb-8">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                required
                className="mt-1 w-5 h-5 bg-gray-900 border border-gray-700 rounded focus:ring-orange-500"
              />
              <span className="text-gray-300 text-sm">
                I agree to the tournament rules and regulations. I understand that any violation may result in disqualification.
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-lg hover:from-orange-700 hover:to-red-700 transition-all transform hover:scale-105 text-lg"
          >
            Complete Registration
          </button>
        </form>

        {/* Info Box */}
        <div className="mt-8 bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
          <h3 className="text-blue-400 font-semibold mb-2">Important Information</h3>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>• Registration closes 24 hours before the tournament starts</li>
            <li>• All team members must be available at the scheduled time</li>
            <li>• Make sure your Free Fire ID is correct and active</li>
            <li>• Join our Discord server for tournament updates and support</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
