import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Trophy, Users, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const slides = [
  {
    icon: Leaf,
    title: "Build Sustainable Habits",
    description: "Join thousands of eco-warriors making a positive impact on our planet, one habit at a time.",
    image: "https://images.unsplash.com/photo-1682879398507-ea8d66d216f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFudCUyMHNlZWRsaW5nJTIwZ3Jvd2luZ3xlbnwxfHx8fDE3NzM3NTI3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-emerald-400 to-teal-500",
  },
  {
    icon: Trophy,
    title: "Earn Points & Badges",
    description: "Complete daily challenges, unlock achievements, and climb the leaderboard while saving the planet.",
    image: "https://images.unsplash.com/photo-1771172195097-d61aa2103b67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjBlY28lMjBmcmllbmRseXxlbnwxfHx8fDE3NzM2NzM5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: Users,
    title: "Join a Global Movement",
    description: "Connect with like-minded individuals and make sustainability fun, rewarding, and impactful.",
    image: "https://images.unsplash.com/photo-1689606646730-312a90287c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGVhcnRoJTIwc3VzdGFpbmFiaWxpdHklMjBuYXR1cmV8ZW58MXx8fHwxNzczNzUyNzMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-teal-400 to-cyan-500",
  },
];

export function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex flex-col items-center justify-center px-6 py-8 max-w-md mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="w-full flex flex-col items-center"
        >
          {/* Image Container */}
          <div className="relative w-full aspect-square mb-8 rounded-3xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${slide.color} opacity-20`} />
          </div>

          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className={`w-16 h-16 rounded-full bg-gradient-to-br ${slide.color} flex items-center justify-center mb-6 shadow-lg`}
          >
            <Icon className="w-8 h-8 text-white" />
          </motion.div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-4">
            {slide.title}
          </h1>

          {/* Description */}
          <p className="text-gray-600 text-center mb-12 leading-relaxed">
            {slide.description}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Dots Indicator */}
      <div className="flex gap-2 mb-8">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "w-8 bg-emerald-500"
                : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
      >
        {currentSlide < slides.length - 1 ? "Next" : "Get Started"}
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Skip Button */}
      {currentSlide < slides.length - 1 && (
        <button
          onClick={() => navigate("/login")}
          className="text-gray-500 mt-4 font-medium"
        >
          Skip
        </button>
      )}
    </div>
  );
}
