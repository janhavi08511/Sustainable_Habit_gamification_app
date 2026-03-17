import { motion } from "motion/react";
import {
  Settings,
  LogOut,
  Trophy,
  Flame,
  Target,
  Award,
  TrendingUp,
  Share2,
  ChevronRight,
  Leaf,
  Calendar,
  Star,
} from "lucide-react";
import { BottomNav } from "./BottomNav";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stats = [
  {
    label: "Total Points",
    value: "1,250",
    icon: Trophy,
    color: "from-emerald-500 to-teal-500",
  },
  {
    label: "Current Streak",
    value: "14 Days",
    icon: Flame,
    color: "from-orange-400 to-red-500",
  },
  {
    label: "Challenges Done",
    value: "45",
    icon: Target,
    color: "from-blue-400 to-cyan-500",
  },
  {
    label: "Badges Earned",
    value: "4 / 11",
    icon: Award,
    color: "from-purple-400 to-pink-500",
  },
];

const achievements = [
  {
    title: "Eco Warrior",
    description: "Level 8",
    icon: Leaf,
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "Total Impact",
    description: "62 kg CO₂ saved",
    icon: TrendingUp,
    color: "from-teal-400 to-cyan-500",
  },
  {
    title: "Member Since",
    description: "March 3, 2026",
    icon: Calendar,
    color: "from-indigo-400 to-purple-500",
  },
];

const recentActivity = [
  {
    title: "Completed 'Use Reusable Bottle'",
    points: 50,
    time: "2 hours ago",
  },
  {
    title: "Unlocked 'Streak Master' badge",
    points: 100,
    time: "Yesterday",
  },
  {
    title: "Completed 'Walk Instead of Driving'",
    points: 100,
    time: "2 days ago",
  },
];

export function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white pb-24">
      <div className="max-w-md mx-auto">
        {/* Header with Background */}
        <div className="relative h-48 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-b-[3rem] overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1614022837662-e74b0b53dcf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjB0cmVlcyUyMG5hdHVyZXxlbnwxfHx8fDE3NzM2MzQxNzh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full -ml-20 -mb-20" />

          <div className="relative px-5 py-6 flex items-start justify-between">
            <h1 className="text-xl font-bold text-white">Profile</h1>
            <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Profile Info */}
        <div className="px-5 -mt-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-6 shadow-xl mb-6"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                A
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-1">
                  Alex Martinez
                </h2>
                <p className="text-gray-600 mb-2">alex.martinez@email.com</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 px-3 py-1 bg-emerald-100 rounded-full">
                    <Star className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                    <span className="text-sm font-semibold text-emerald-700">
                      Level 8
                    </span>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-orange-100 rounded-full">
                    <Flame className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-semibold text-orange-700">
                      14 Day Streak
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-shadow">
              <Share2 className="w-5 h-5" />
              Share Your Progress
            </button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 gap-3 mb-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 shadow-md"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              );
            })}
          </motion.div>

          {/* Sustainability Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-5 shadow-md mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Sustainability Score</h3>
              <span className="text-2xl font-bold text-emerald-600">85/100</span>
            </div>
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                transition={{ delay: 0.4, duration: 1 }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
              />
            </div>
            <p className="text-sm text-gray-600">
              You're in the top 15% of eco-warriors! Keep it up! 🌱
            </p>
          </motion.div>

          {/* Impact Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-5 shadow-md mb-6"
          >
            <h3 className="font-bold text-gray-800 mb-4">Your Impact</h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">
                        {achievement.title}
                      </p>
                      <p className="text-sm text-gray-600">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl p-5 shadow-md mb-6"
          >
            <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 pb-3 border-b border-gray-100 last:border-0"
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                  <span className="text-sm font-semibold text-emerald-600">
                    +{activity.points}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Settings Menu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl shadow-md mb-6 overflow-hidden"
          >
            <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-800">Settings</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <div className="h-px bg-gray-100" />
            <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5 text-red-600" />
                <span className="font-medium text-red-600">Log Out</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </motion.div>
        </div>
      </div>

      <BottomNav currentPath="/profile" />
    </div>
  );
}
