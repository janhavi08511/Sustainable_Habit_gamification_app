import { motion } from "motion/react";
import { Trophy, Medal, TrendingUp, Crown } from "lucide-react";
import { BottomNav } from "./BottomNav";

const leaderboardData = [
  {
    rank: 1,
    name: "Sarah Chen",
    points: 2450,
    avatar: "SC",
    color: "from-yellow-400 to-orange-500",
    change: "+5",
  },
  {
    rank: 2,
    name: "Mike Johnson",
    points: 2280,
    avatar: "MJ",
    color: "from-gray-300 to-gray-400",
    change: "-1",
  },
  {
    rank: 3,
    name: "Emma Davis",
    points: 2150,
    avatar: "ED",
    color: "from-orange-400 to-amber-600",
    change: "+2",
  },
  {
    rank: 4,
    name: "James Wilson",
    points: 1980,
    avatar: "JW",
    color: "from-blue-400 to-cyan-500",
    change: "-2",
  },
  {
    rank: 5,
    name: "Lisa Brown",
    points: 1850,
    avatar: "LB",
    color: "from-purple-400 to-pink-500",
    change: "+1",
  },
  {
    rank: 6,
    name: "Alex Martinez",
    points: 1250,
    avatar: "A",
    color: "from-emerald-400 to-teal-500",
    change: "0",
    isCurrentUser: true,
  },
  {
    rank: 7,
    name: "Tom Anderson",
    points: 1180,
    avatar: "TA",
    color: "from-green-400 to-emerald-500",
    change: "+3",
  },
  {
    rank: 8,
    name: "Rachel Kim",
    points: 1050,
    avatar: "RK",
    color: "from-pink-400 to-rose-500",
    change: "-1",
  },
];

const getMedalIcon = (rank: number) => {
  if (rank === 1) return <Crown className="w-6 h-6 text-yellow-500" />;
  if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
  if (rank === 3) return <Medal className="w-6 h-6 text-orange-600" />;
  return null;
};

export function Leaderboard() {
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
            Leaderboard 🏆
          </h1>
          <p className="text-gray-600">See how you rank among eco-warriors</p>
        </motion.div>

        {/* Time Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-6 bg-white rounded-2xl p-1 shadow-md"
        >
          <button className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-2 rounded-xl font-medium text-sm">
            This Week
          </button>
          <button className="flex-1 text-gray-600 py-2 rounded-xl font-medium text-sm hover:bg-gray-50">
            This Month
          </button>
          <button className="flex-1 text-gray-600 py-2 rounded-xl font-medium text-sm hover:bg-gray-50">
            All Time
          </button>
        </motion.div>

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex items-end justify-center gap-2 mb-6">
            {/* 2nd Place */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex-1 text-center"
            >
              <div className="relative mb-2">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {leaderboardData[1].avatar}
                </div>
                <div className="absolute -top-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
                  <Medal className="w-5 h-5 text-gray-400" />
                </div>
              </div>
              <p className="font-semibold text-gray-800 text-sm mb-1">
                {leaderboardData[1].name.split(" ")[0]}
              </p>
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-2xl pt-6 pb-3 px-2">
                <p className="text-2xl font-bold text-gray-700">2</p>
                <p className="text-xs text-gray-600 font-medium">
                  {leaderboardData[1].points} pts
                </p>
              </div>
            </motion.div>

            {/* 1st Place */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex-1 text-center -mt-4"
            >
              <div className="relative mb-2">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-xl">
                  {leaderboardData[0].avatar}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Crown className="w-6 h-6 text-yellow-500" />
                </div>
              </div>
              <p className="font-semibold text-gray-800 mb-1">
                {leaderboardData[0].name.split(" ")[0]}
              </p>
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-t-2xl pt-8 pb-3 px-2">
                <p className="text-3xl font-bold text-yellow-700">1</p>
                <p className="text-xs text-yellow-700 font-medium">
                  {leaderboardData[0].points} pts
                </p>
              </div>
            </motion.div>

            {/* 3rd Place */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex-1 text-center"
            >
              <div className="relative mb-2">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {leaderboardData[2].avatar}
                </div>
                <div className="absolute -top-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
                  <Medal className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              <p className="font-semibold text-gray-800 text-sm mb-1">
                {leaderboardData[2].name.split(" ")[0]}
              </p>
              <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-t-2xl pt-5 pb-3 px-2">
                <p className="text-2xl font-bold text-orange-700">3</p>
                <p className="text-xs text-orange-700 font-medium">
                  {leaderboardData[2].points} pts
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Full Leaderboard */}
        <div className="space-y-2">
          {leaderboardData.map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              className={`rounded-2xl p-4 shadow-md flex items-center gap-4 ${
                user.isCurrentUser
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                  : "bg-white"
              }`}
            >
              {/* Rank */}
              <div className="w-10 text-center">
                {user.rank <= 3 ? (
                  getMedalIcon(user.rank)
                ) : (
                  <span
                    className={`text-xl font-bold ${
                      user.isCurrentUser ? "text-white" : "text-gray-700"
                    }`}
                  >
                    {user.rank}
                  </span>
                )}
              </div>

              {/* Avatar */}
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${user.color} flex items-center justify-center text-white font-semibold shadow-md`}
              >
                {user.avatar}
              </div>

              {/* Name and Points */}
              <div className="flex-1">
                <p
                  className={`font-semibold ${
                    user.isCurrentUser ? "text-white" : "text-gray-800"
                  }`}
                >
                  {user.name}
                  {user.isCurrentUser && " (You)"}
                </p>
                <p
                  className={`text-sm ${
                    user.isCurrentUser ? "text-emerald-100" : "text-gray-600"
                  }`}
                >
                  {user.points} points
                </p>
              </div>

              {/* Change */}
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  user.isCurrentUser
                    ? "bg-white/20 text-white"
                    : user.change.startsWith("+")
                    ? "bg-green-100 text-green-700"
                    : user.change.startsWith("-")
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {user.change !== "0" && (
                  <TrendingUp
                    className={`w-3 h-3 ${
                      user.change.startsWith("-") && "rotate-180"
                    }`}
                  />
                )}
                {user.change}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-6 bg-blue-50 rounded-2xl p-4"
        >
          <div className="flex items-start gap-3">
            <Trophy className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Keep going!</span> Complete more
                challenges to climb the leaderboard and earn exclusive badges.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <BottomNav currentPath="/leaderboard" />
    </div>
  );
}
