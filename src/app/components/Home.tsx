import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  Flame,
  Trophy,
  TrendingUp,
  Droplet,
  Recycle,
  Bike,
  ChevronRight,
  Award,
  Users,
  Target,
} from "lucide-react";
import { BottomNav } from "./BottomNav";

const todayChallenges = [
  {
    id: 1,
    title: "Use Reusable Bottle",
    icon: Droplet,
    difficulty: "Easy",
    points: 50,
    color: "from-blue-400 to-cyan-500",
  },
  {
    id: 2,
    title: "Avoid Plastic Bag",
    icon: Recycle,
    difficulty: "Easy",
    points: 50,
    color: "from-green-400 to-emerald-500",
  },
  {
    id: 3,
    title: "Walk Instead of Driving",
    icon: Bike,
    difficulty: "Medium",
    points: 100,
    color: "from-orange-400 to-amber-500",
  },
];

const quotes = [
  "Every small action creates a ripple of positive change!",
  "You're making a difference, one habit at a time.",
  "Together, we're building a sustainable future.",
  "Your daily choices are changing the world!",
];

export function Home() {
  const navigate = useNavigate();
  const dailyQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pb-24">
      <div className="max-w-md mx-auto px-5 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Hello, Alex! 👋
              </h1>
              <p className="text-gray-600 text-sm">Ready to save the planet today?</p>
            </div>
            <button
              onClick={() => navigate("/profile")}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold text-lg shadow-lg"
            >
              A
            </button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-white">1,250</p>
            <p className="text-xs text-emerald-100">Points</p>
          </div>

          <div className="bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-white">14</p>
            <p className="text-xs text-orange-100">Day Streak</p>
          </div>

          <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-white">Lv. 8</p>
            <p className="text-xs text-purple-100">Eco Warrior</p>
          </div>
        </motion.div>

        {/* Weekly Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-5 shadow-md mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">Weekly Progress</h2>
            <span className="text-sm text-emerald-600 font-semibold">78%</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "78%" }}
              transition={{ delay: 0.4, duration: 1 }}
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
            />
          </div>
          <p className="text-sm text-gray-600">11 of 14 challenges completed this week!</p>
        </motion.div>

        {/* Motivational Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-5 shadow-lg mb-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16" />
          <div className="relative">
            <p className="text-white text-sm mb-2 italic">💡 Daily Inspiration</p>
            <p className="text-white font-medium leading-relaxed">"{dailyQuote}"</p>
          </div>
        </motion.div>

        {/* Today's Challenges */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Today's Challenges</h2>
            <button
              onClick={() => navigate("/challenges")}
              className="text-emerald-600 font-semibold text-sm flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {todayChallenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  onClick={() => navigate("/challenges")}
                  className="bg-white rounded-2xl p-4 shadow-md flex items-center gap-4 cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${challenge.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">
                      {challenge.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full font-medium">
                        {challenge.difficulty}
                      </span>
                      <span className="text-xs text-gray-500">
                        +{challenge.points} pts
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-3 gap-3"
        >
          <button
            onClick={() => navigate("/achievements")}
            className="bg-white rounded-2xl p-4 shadow-md flex flex-col items-center gap-2 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700">Badges</span>
          </button>

          <button
            onClick={() => navigate("/leaderboard")}
            className="bg-white rounded-2xl p-4 shadow-md flex flex-col items-center gap-2 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700">Ranks</span>
          </button>

          <button
            onClick={() => navigate("/challenges")}
            className="bg-white rounded-2xl p-4 shadow-md flex flex-col items-center gap-2 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700">Goals</span>
          </button>
        </motion.div>
      </div>

      <BottomNav currentPath="/home" />
    </div>
  );
}
