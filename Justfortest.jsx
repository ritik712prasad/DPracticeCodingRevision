

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Code, Building, Package, Zap, Cloud } from "lucide-react";

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 0,
      title: "Software Consulting Services",
      icon: Users,
      description:
        "Our custom software consulting services help businesses identify their specific needs and challenges. We analyze existing workflows and recommend tailored custom software development solutions that enhance operational efficiency and drive innovation.",
    },
    {
      id: 1,
      title: "Custom Software Development Services",
      icon: Code,
      description:
        "Our custom software development agency creates applications specifically designed to address the unique requirements of a business. By opting for custom solutions, businesses can eliminate unnecessary features found in off-the-shelf software.",
    },
    {
      id: 2,
      title: "API Integration and Development",
      icon: Building,
      description:
        "Our API integration and development services enable businesses to connect disparate systems, allowing for seamless data exchange and improved functionality. This service is essential for organizations looking to enhance their existing software infrastructure without overhauling their entire system.",
    },
    {
      id: 3,
      title: "Software Product Development",
      icon: Package,
      description:
        "Our software product development services focus on creating market-ready solutions that can be distributed to end users. We handle the entire lifecycle from concept to deployment, ensuring scalable and maintainable products.",
    },
    {
      id: 4,
      title: "Software Integration",
      icon: Zap,
      description:
        "Our custom software development company offers integration services that are crucial for businesses looking to enhance their existing tech stack. This service is particularly important for organizations that rely on multiple platforms to manage their operations.",
    },
    {
      id: 5,
      title: "API Development Services",
      icon: Cloud,
      description:
        "Our custom API development allows businesses to extend the functionality of their existing systems without starting from scratch. This service can significantly accelerate development timelines and reduce costs by reusing existing codebases.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto pb-10">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden cs border border-black">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Side - Services List (hidden on mobile) */}
          <div className="hidden lg:block bg-gradient-to-br from-blue-600 to-blue-700 p-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2"
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className={`relative cursor-pointer transition-all duration-300 ease-out rounded-xl p-4 ${
                    activeService === index ? "bg-blue-800" : "hover:bg-blue-700"
                  }`}
                  onMouseEnter={() => setActiveService(index)}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl font-bold text-white text-opacity-70">
                      {index + 1}.
                    </span>
                    <span
                      className={`text-lg font-medium transition-all duration-300 ${
                        activeService === index
                          ? "text-white font-semibold"
                          : "text-gray-300 text-opacity-80"
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Service Details */}
          <div className="bg-white p-8 lg:p-12 flex flex-col justify-center">
            {/* Desktop/tablet: show active service only */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6 hidden lg:block"
              >
                <motion.div
                  className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {React.createElement(services[activeService].icon, {
                    className: "w-8 h-8 text-white",
                  })}
                </motion.div>

                <motion.h2
                  className="text-3xl font-bold text-gray-900 leading-tight"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {services[activeService].title}
                </motion.h2>

                <motion.p
                  className="text-gray-600 text-lg leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {services[activeService].description}
                </motion.p>

                <motion.button
                  className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </motion.div>
            </AnimatePresence>

            {/* Mobile: show all services stacked vertically with enhanced card style */}
            <div className="lg:hidden space-y-10">
              {services.map((service) => (
                <motion.div
                  key={service.id}
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-5 p-5 rounded-3xl shadow-2xl bg-gradient-to-br from-violet-50 via-white to-blue-50 border-2 border-blue-200 relative transition-shadow duration-300 hover:shadow-blue-400"
                >
                  {/* Glow/gradient icon box */}
                  <div className="w-16 h-16 bg-gradient-to-tr from-blue-800 via-blue-700 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg mb-2 animate-pulse">
                    {React.createElement(service.icon, {
                      className: "w-9 h-9 text-white drop-shadow-lg",
                    })}
                  </div>

                  {/* Fancy heading */}
                  <h2 className="text-2xl font-extrabold text-blue-900 mb-1 tracking-tight">
                    {service.title}
                  </h2>

                  {/* Description with subtle background */}
                  <p className="text-base text-gray-700 leading-relaxed bg-white/60 px-3 py-2 rounded-xl shadow-inner">
                    {service.description}
                  </p>

                  {/* CTA Button refined */}
                  <button
                    className="w-full mt-4 bg-gradient-to-r from-blue-700 to-blue-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-300"
                  >
                    Learn More
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
