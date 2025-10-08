import Title from "./Title";
import { howItWorksItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const HowItWorks = () => {
  return (
    <section className="section bg-zinc-50 pb-20 lg:pb-32">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* Title */}
        <Title
          subtitle="How It Works"
          title="Get Started in 3 Easy Steps"
          text="Join thousands of businesses that transformed their financial management. No complex setup, no hidden fees, no long contracts required."
          classes="space-y-4"
        />

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-14 relative mt-16">
          {howItWorksItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="group text-center relative md:flex md:items-center md:text-left md:gap-9 lg:block lg:text-center z-10"
            >
              <span className="w-20 h-20 flex items-center justify-center bg-emerald-500 group-nth-[2]:bg-blue-500 group-nth-[3]:bg-purple-500 rounded-2xl text-white mx-auto mb-5 md:shrink-0">
                <item.icon size={25} />
              </span>

              {/* content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.div>
          ))}

          {/* indecater */}
          <motion.div
            variants={variants.fadeIn}
            className="absolute md:left-9 lg:top-10 lg:left-32 md:w-0.5 md:h-3/4 z-0 border-dashed md:border-s-4 lg:border-t-4 border-zinc-500 lg:w-3/4 lg:h-0.5"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;
