import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  Droplet,
  Recycle,
  Bike,
  ShoppingBag,
  LightbulbOff,
  Utensils,
  Leaf,
  Wind,
  ChevronRight,
  Zap,
  Award,
} from "lucide-react";
import { BottomNav } from "./BottomNav";

const challenges = [
  {
    id: 1,
    title: "Use Reusable Bottle",
    description: "Avoid single-use plastic bottles today",
    icon: Droplet,
    difficulty: "Easy",
    points: 50,
    color: "from-blue-400 to-cyan-500",
    completed: false,
  },
  {
    id: 2,
    title: "Avoid Plastic Bag",
    description: "Use reusable bags for shopping",
    icon: ShoppingBag,
    difficulty: "Easy",
    points: 50,
    color: "from-green-400 to-emerald-500",
    completed: false,
  },
  {
    id: 3,
    title: "Walk Instead of Driving",
    description: "Walk or bike for short distances",
    icon: Bike,
    difficulty: "Medium",
    points: 100,
    color: "from-orange-400 to-amber-500",
    completed: false,
  },
  {
    id: 4,
    title: "Save Energy",
    description: "Turn off lights when leaving room",
    icon: LightbulbOff,
    difficulty: "Easy",
    points: 50,
    color: "from-yellow-400 to-orange-400",
    completed: true,
  },
  {
    id: 5,
    title: "Zero Waste Meal",
    description: "Prepare a meal with no food waste",
    icon: Utensils,
    difficulty: "Hard",
    points: 150,
    color: "from-purple-400 to-pink-500",
    completed: false,
  },
  {
    id: 6,
    title: "Recycle Properly",
    description: "Sort and recycle your waste correctly",
    icon: Recycle,
    difficulty: "Easy",
    points: 50,
    color: "from-teal-400 to-cyan-500",
    completed: true,
  },
  {
    id: 7,
    title: "Plant Care",
    description: "Water and care for a plant",
    icon: Leaf,
    difficulty: "Easy",
    points: 50,
    color: "from-green-500 to-emerald-600",
    completed: false,
  },
  {
    id: 8,
    title: "Reduce Air Pollution",
    description: "Use public transport or carpool",
    icon: Wind,
    difficulty: "Medium",
    points: 100,
    color: "from-sky-400 to-blue-500",
    completed: false,
  },
];

const difficultyColors = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-orange-100 text-orange-700",
  Hard: "bg-red-100 text-red-700",
};

export function Challenges() {
  const navigate = useNavigate();

  const activeChallenges = challenges.filter((c) => !c.completed);
  const completedChallenges = challenges.filter((c) => c.completed);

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
            Daily Challenges
          </h1>
          <p className="text-gray-600">Complete challenges to earn points and badges</p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-5 mb-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm mb-1">Today's Progress</p>
              <p className="text-white text-3xl font-bold">
                {completedChallenges.length}/{challenges.length}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-1">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <p className="text-white text-xs">+{completedChallenges.reduce((sum, c) => sum + c.points, 0)} pts</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Active Challenges */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Available Challenges
          </h2>
          <div className="space-y-3">
            {activeChallenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${challenge.color} flex items-center justify-center flex-shrink-0 shadow-md`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {challenge.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {challenge.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium ${
                            difficultyColors[challenge.difficulty as keyof typeof difficultyColors]
                          }`}
                        >
                          {challenge.difficulty}
                        </span>
                        <span className="text-xs text-emerald-600 font-semibold">
                          +{challenge.points} pts
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/upload-proof/${challenge.id}`)}
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-md hover:shadow-lg transition-shadow flex items-center gap-1"
                    >
                      Start
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Completed Challenges */}
        {completedChallenges.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600" />
              Completed Today
            </h2>
            <div className="space-y-3">
              {completedChallenges.map((challenge) => {
                const Icon = challenge.icon;
                return (
                  <div
                    key={challenge.id}
                    className="bg-gray-50 rounded-2xl p-4 border-2 border-emerald-200 opacity-75"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${challenge.color} flex items-center justify-center flex-shrink-0 opacity-60`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1 line-through">
                          {challenge.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {challenge.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full font-medium">
                            ✓ Completed
                          </span>
                          <span className="text-xs text-gray-500">
                            +{challenge.points} pts earned
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <BottomNav currentPath="/challenges" />
    </div>
  );
}
