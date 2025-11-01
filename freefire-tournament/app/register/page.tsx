"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    playerName: "",
    email: "",
    gameId: "",
    teamName: "",
    teamType: "solo",
    phone: "",
    discord: "",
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
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-gray-900 rounded-xl p-8 border border-gray-800 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">✓</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Registration Successful!</h2>
          <p className="text-gray-400 mb-6">
            Thank you for registering! We&apos;ve sent a confirmation email to <strong className="text-white">{formData.email}</strong>.
            Check your inbox for tournament details and next steps.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all w-full"
          >
            Register Another Player
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tournament Registration
          </h1>
          <p className="text-xl text-gray-400">
            Fill out the form below to register for upcoming tournaments
          </p>
        </div>

        {/* Registration Form */}
        <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Player Name */}
            <div>
              <label htmlFor="playerName" className="block text-sm font-semibold text-gray-300 mb-2">
                Player Name *
              </label>
              <input
                type="text"
                id="playerName"
                name="playerName"
                required
                value={formData.playerName}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="Enter your in-game name"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Game ID */}
            <div>
              <label htmlFor="gameId" className="block text-sm font-semibold text-gray-300 mb-2">
                Free Fire Game ID *
              </label>
              <input
                type="text"
                id="gameId"
                name="gameId"
                required
                value={formData.gameId}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="Enter your Free Fire ID"
              />
            </div>

            {/* Team Type */}
            <div>
              <label htmlFor="teamType" className="block text-sm font-semibold text-gray-300 mb-2">
                Team Type *
              </label>
              <select
                id="teamType"
                name="teamType"
                required
                value={formData.teamType}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
              >
                <option value="solo">Solo</option>
                <option value="duo">Duo</option>
                <option value="squad">Squad (4 Players)</option>
              </select>
            </div>

            {/* Team Name (conditional) */}
            {formData.teamType !== "solo" && (
              <div>
                <label htmlFor="teamName" className="block text-sm font-semibold text-gray-300 mb-2">
                  Team Name *
                </label>
                <input
                  type="text"
                  id="teamName"
                  name="teamName"
                  required={formData.teamType !== "solo"}
                  value={formData.teamName}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder="Enter your team name"
                />
              </div>
            )}

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            {/* Discord */}
            <div>
              <label htmlFor="discord" className="block text-sm font-semibold text-gray-300 mb-2">
                Discord Username
              </label>
              <input
                type="text"
                id="discord"
                name="discord"
                value={formData.discord}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="username#1234"
              />
            </div>

            {/* Terms */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 w-4 h-4 bg-gray-800 border-gray-700 rounded focus:ring-orange-500"
              />
              <label htmlFor="terms" className="ml-3 text-sm text-gray-400">
                I agree to the tournament rules and regulations, and confirm that all information provided is accurate.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 rounded-lg font-bold text-lg hover:from-orange-600 hover:to-red-700 transition-all transform hover:scale-105"
            >
              Complete Registration
            </button>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-2">Important Information</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>• Registration confirmation will be sent to your email within 24 hours</li>
            <li>• Make sure your Free Fire ID is correct and active</li>
            <li>• For team registrations, all team members must register individually</li>
            <li>• Entry fees (if applicable) must be paid before the tournament starts</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
