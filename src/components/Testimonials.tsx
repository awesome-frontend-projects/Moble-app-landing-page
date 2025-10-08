import { RiDoubleQuotesR, RiStarFill } from "@remixicon/react";
import { testimonialsItems } from "../constant/data";
import Title from "./Title";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Testimonials = () => {
  return (
    <section className="section border-t border-gray-200">
      <motion.div
        className="container"
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {/* Title */}
        <Title
          subtitle="Customer 
        Success Stories"
          title="Trusted by 2,500+ Growing Businesses"
          text="From early stage startups to established enterprises, see how
            businesses are transforming their financial operations and
            accelerating growth."
        />

        {/* Wrapper */}
        <div className="mt-12 lg:mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonialsItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="border border-zinc-300 p-7 rounded-lg space-y-5 bg-white"
            >
              <span className="block">
                <RiDoubleQuotesR size={40} />
              </span>

              {/* Stars */}
              <div className="flex items-center text-amber-600">
                <RiStarFill size={20} />
                <RiStarFill size={20} />
                <RiStarFill size={20} />
                <RiStarFill size={20} />
                <RiStarFill size={20} />
              </div>

              <p>{item.text}</p>

              {/* Author Info */}
              <div className="flex items-center gap-6 mt-10">
                {/* img */}
                <div className="shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover rounded-full"
                  />
                </div>
                {/* content */}
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.position}</p>
                  <p className="text-purple-700 text-sm">{item.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
