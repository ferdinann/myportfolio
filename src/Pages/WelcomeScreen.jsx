import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Github, Globe, User } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const TypewriterEffect = ({ text }) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= text.length) {
        setDisplayText(text.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 110);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <span className="inline-block">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

TypewriterEffect.propTypes = {
  text: PropTypes.string.isRequired,
};

const BackgroundEffect = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl" />
    <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#C27D38]/20 rounded-full blur-3xl" />
  </div>
);

const IconButton = ({ Icon }) => (
  <div className="relative group transition-transform duration-200 hover:-translate-y-0.5">
    <div className="p-3 bg-[#0C1424]/90 backdrop-blur-sm rounded-full border border-white/10 group-hover:border-[#60A5FA]/40">
      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#93C5FD]" />
    </div>
  </div>
);

IconButton.propTypes = {
  Icon: PropTypes.elementType.isRequired,
};

const WelcomeScreen = ({ onLoadingComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
    });

    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        onLoadingComplete?.();
      }, 600);
    }, 2400);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  const containerVariants = {
    exit: {
      opacity: 0,
      scale: 1.04,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#060B16]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit="exit"
          variants={containerVariants}
        >
          <BackgroundEffect />

          <div className="relative min-h-screen flex items-center justify-center px-5">
            <div className="w-full max-w-3xl mx-auto text-center">
              <div className="flex justify-center gap-4 sm:gap-6 mb-8">
                {[Code2, User, Github].map((Icon, index) => (
                  <IconButton key={index} Icon={Icon} />
                ))}
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight space-y-2 mb-8">
                <span className="block text-slate-100">Welcome To My</span>
                <span className="block bg-gradient-to-r from-[#60A5FA] to-[#D49553] bg-clip-text text-transparent">
                  Portfolio Website
                </span>
              </h1>

              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#0C1424]/90 border border-white/10 text-base sm:text-xl">
                <Globe className="w-5 h-5 text-[#60A5FA]" />
                <span className="bg-gradient-to-r from-[#60A5FA] to-[#D49553] bg-clip-text text-transparent font-medium">
                  <TypewriterEffect text="www.ferdinan.my.id" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

WelcomeScreen.propTypes = {
  onLoadingComplete: PropTypes.func,
};

export default WelcomeScreen;