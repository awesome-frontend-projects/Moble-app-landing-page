import Title from "./Title";
import { featuresItems } from "../constant/data";
import { RiArrowRightLongLine } from "@remixicon/react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Features = () => {
  return (
    <section className="pt-16 pb-28">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* Title */}
        <Title
          subtitle="Powerful Features"
          title="Everything You Need to Scale Your Business"
          text="From startups to enterprises, our comprehensive financial management platform grows with your business and adapts to your unique needs."
        />

        {/* Wrapper */}
        <div className="mt-14 lg:mt-18 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuresItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="bg-white rounded-2xl p-8 border-b-4 border-purple-700 shadow hover:shadow-lg hover:shadow-purple-200 transition-shadow"
            >
              {/* Icon */}
              <span className="text-purple-500 w-16 h-16 flex items-center bg-purple-100/75 justify-center rounded-full mx-auto">
                <item.icon />
              </span>

              {/* Content */}
              <div className="space-y-2.5 text-center mt-8">
                <h3 className="text-xl">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Btn */}
        <motion.button
          variants={variants.fadeIn}
          className="mt-16 flex items-center justify-center mx-auto btn bg-purple-700 text-white hover:bg-purple-900 gap-2"
        >
          Explore All Features
          <span>
            <RiArrowRightLongLine />
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Features;
