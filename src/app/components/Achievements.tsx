import { motion } from "motion/react";
import {
  Award,
  Trophy,
  Star,
  Zap,
  Flame,
  Droplet,
  Leaf,
  Recycle,
  Heart,
  Sun,
  Moon,
  Lock,
} from "lucide-react";
import { BottomNav } from "./BottomNav";

const badges = [
  {
    id: 1,
    name: "First Step",
    description: "Complete your first challenge",
    icon: Award,
    color: "from-blue-400 to-cyan-500",
    earned: true,
    earnedDate: "March 10, 2026",
  },
  {
    id: 2,
    name: "Water Warrior",
    description: "Use reusable bottle for 7 days",
    icon: Droplet,
    color: "from-blue-500 to-indigo-600",
    earned: true,
    earnedDate: "March 12, 2026",
  },
  {
    id: 3,
    name: "Green Guardian",
    description: "Plant and care for 5 plants",
    icon: Leaf,
    color: "from-green-500 to-emerald-600",
    earned: true,
    earnedDate: "March 14, 2026",
  },
  {
    id: 4,
    name: "Streak Master",
    description: "Maintain a 7-day streak",
    icon: Flame,
    color: "from-orange-400 to-red-500",
    earned: true,
    earnedDate: "March 16, 2026",
  },
  {
    id: 5,
    name: "Recycling Pro",
    description: "Recycle correctly 20 times",
    icon: Recycle,
    color: "from-teal-400 to-cyan-500",
    earned: false,
    progress: 15,
    total: 20,
  },
  {
    id: 6,
    name: "Energy Saver",
    description: "Save energy for 30 days",
    icon: Zap,
    color: "from-yellow-400 to-orange-500",
    earned: false,
    progress: 12,
    total: 30,
  },
  {
    id: 7,
    name: "Rising Star",
    description: "Reach Level 10",
    icon: Star,
    color: "from-purple-400 to-pink-500",
    earned: false,
    progress: 8,
    total: 10,
  },
  {
    id: 8,
    name: "Eco Champion",
    description: "Complete 100 challenges",
    icon: Trophy,
    color: "from-yellow-500 to-amber-600",
    earned: false,
    progress: 45,
    total: 100,
  },
  {
    id: 9,
    name: "Planet Lover",
    description: "Reduce carbon footprint by 50%",
    icon: Heart,
    color: "from-pink-400 to-rose-500",
    earned: false,
    locked: true,
  },
  {
    id: 10,
    name: "Solar Hero",
    description: "Use renewable energy for 30 days",
    icon: Sun,
    color: "from-yellow-300 to-orange-400",
    earned: false,
    locked: true,
  },
  {
    id: 11,
    name: "Night Owl",
    description: "Complete challenges for 30 consecutive nights",
    icon: Moon,
    color: "from-indigo-400 to-purple-500",
    earned: false,
    locked: true,
  },
];

export function Achievements() {
  const earnedBadges = badges.filter((b) => b.earned);
  const inProgressBadges = badges.filter((b) => !b.earned && !b.locked);
  const lockedBadges = badges.filter((b) => b.locked);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pb-24">
      <div className="max-w-md mx-auto px-5 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Achievements 🏅
          </h1>
          <p className="text-gray-600">Collect badges and unlock rewards</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-5 mb-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm mb-1">Badges Earned</p>
              <p className="text-white text-4xl font-bold">
                {earnedBadges.length}/{badges.length}
              </p>
            </div>
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
              <Trophy className="w-10 h-10 text-white" />
            </div>
          </div>
          <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${(earnedBadges.length / badges.length) * 100}%`,
              }}
              transition={{ delay: 0.3, duration: 1 }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </motion.div>

        {/* Earned Badges */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Earned Badges ✨
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {earnedBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  className="bg-white rounded-2xl p-4 shadow-md"
                >
                  <div
                    className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-center text-sm mb-1">
                    {badge.name}
                  </h3>
                  <p className="text-xs text-gray-600 text-center mb-2">
                    {badge.description}
                  </p>
                  <div className="text-center">
                    <span className="text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full font-medium">
                      {badge.earnedDate}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* In Progress Badges */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            In Progress 🎯
          </h2>
          <div className="space-y-3">
            {inProgressBadges.map((badge, index) => {
              const Icon = badge.icon;
              const progress = badge.progress || 0;
              const total = badge.total || 100;
              const percentage = (progress / total) * 100;

              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="bg-white rounded-2xl p-4 shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center opacity-60 flex-shrink-0`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {badge.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {badge.description}
                      </p>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <span>
                            {progress} / {total}
                          </span>
                          <span className="font-semibold">{Math.round(percentage)}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${badge.color} rounded-full transition-all`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Locked Badges */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Locked Badges 🔒
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {lockedBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="bg-gray-100 rounded-2xl p-4 opacity-60"
                >
                  <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gray-300 flex items-center justify-center relative">
                    <Icon className="w-8 h-8 text-gray-500" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-2xl">
                      <Lock className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-600 text-center text-sm mb-1">
                    {badge.name}
                  </h3>
                  <p className="text-xs text-gray-500 text-center">
                    {badge.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-4"
        >
          <p className="text-sm text-gray-700">
            <span className="font-semibold">💡 Pro Tip:</span> Complete challenges
            consistently to unlock exclusive badges and climb the leaderboard!
          </p>
        </motion.div>
      </div>

      <BottomNav currentPath="/achievements" />
    </div>
  );
}
