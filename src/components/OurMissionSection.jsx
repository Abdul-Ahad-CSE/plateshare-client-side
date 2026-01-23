import React from "react";
import { motion } from "framer-motion";

const OurMissionSection = () => {
  // Replace this URL with your actual image from one of the resource sites provided
  const missionImageUrl =
"https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
        
        {/* Text Content - Slides in from left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-6"
        >
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Our Mission: Sharing Plates, Reducing Waste
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            At PlateShare, we believe that good food should never go to waste
            while members of our community go hungry. Our platform was built to
            bridge the gap between surplus and scarcity.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            By empowering individuals to easily donate their extra food, we are
            building a stronger, more sustainable neighborhood where resources
            are valued and connections are made over shared meals.
          </p>
          <div className="pt-4">
             {/* This button style should match your main Hero button as per requirements */}
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300">
              Join Our Community
            </button>
          </div>
        </motion.div>

        {/* Image Content - Slides in from right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }} // Slight delay after text
          className="flex-1 h-[400px] w-full relative"
        >
          <div className="absolute inset-0 bg-green-200 rounded-2xl transform rotate-3"></div>
          <img
            src={missionImageUrl}
            alt="Community members sharing food"
            className="rounded-2xl object-cover h-full w-full shadow-xl relative transform -rotate-3 hover:rotate-0 transition-transform duration-500"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default OurMissionSection;