import { useEffect, useState } from "react";
import profilePic from "@/assets/profile-image.jpg";

const LoadingScreen = ({ onComplete }) => {
  const [showShimmer, setShowShimmer] = useState(true);
  const name = "Muhammad Hamza Rathore";

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowShimmer(false);
      onComplete(); // Notify parent after 9 seconds
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background overflow-hidden transition-opacity duration-700">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-pattern opacity-20 animate-pulse"></div>

      {/* Main Loading Container */}
      <div className="relative z-10 text-center px-4">
        {/* Logo / Profile */}
        <div className="mb-10">
          <div className="relative inline-block">
            <div className="absolute inset-0 w-28 h-28 md:w-32 md:h-32 rounded-full border-2 border-transparent bg-gradient-to-r from-primary via-secondary to-accent opacity-80 animate-spin">
              <div className="h-full w-full rounded-full bg-background m-0.5"></div>
            </div>

            <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-glow-cyan animate-pulse-glow p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-background/10 backdrop-blur-sm">
                <img
                  src={profilePic}
                  alt="Muhammad Hamza"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Loading Text (Letter-by-Letter Shimmer) */}
        <div className="mb-6 h-16 flex items-center justify-center">
          <h1 className="text-2xl md:text-4xl font-bold relative inline-block text-neon-primary">
            <span className="relative inline-block overflow-hidden">
              {name}
              {showShimmer && (
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent transform -translate-x-full animate-letter-shimmer"></span>
              )}
            </span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
