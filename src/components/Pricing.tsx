import Title from "./Title";
import { pricingItems } from "../constant/data";
import { RiArrowRightLongLine, RiCheckFill } from "@remixicon/react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Pricing = () => {
  return (
    <section className="section pb-20 lg:pb-28">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container mx-auto px-6 relative"
      >
        {/* Title */}
        <Title
          subtitle="Simple & Transparent Pricing"
          title="Choose Your Growth Plan"
          text="Start with our 14-day free trial. No setup fees, no hidden costs, cancel anytime. Scale as your business grows."
        />

        {/* Card wrapper */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 lg:mt-20">
          {pricingItems.map((item) => (
            // Card
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="bg-white border border-gray-100 p-8 h-full relative shadow-lg rounded-2xl nth-[2]:border-purple-600 space-y-5 group flex flex-col"
            >
              {/* Icon */}
              <span className="w-16 h-16 flex bg-gray-100 items-center justify-center rounded-2xl text-gray-600 mx-auto group-nth-[2]:bg-purple-800 group-nth-[2]:text-zinc-50">
                <item.icon />
              </span>

              {/* content */}
              <div className="text-center">
                <h3 className="text-xl">{item.title}</h3>
                <p>{item.text}</p>
              </div>

              {/* Pricing */}
              <div className="text-center space-y-2">
                <h2>
                  ${item.price}{" "}
                  <span className="text-base text-gray-400">/month</span>
                </h2>
                <p>{item.highlight}</p>
              </div>

              {/* List */}
              <ul className="space-y-2.5">
                {item.list.map((item, index) => (
                  <li key={index} className="flex items-center gap-2.5">
                    <span className="bg-gray-100 w-5 h-5 flex items-center justify-center rounded-full group-nth-[2]:bg-purple-100">
                      <RiCheckFill size={12} />
                    </span>
                    <p>{item.label}</p>
                  </li>
                ))}
              </ul>

              <button className="w-full bg-zinc-900 hover:bg-zinc-800 transition-colors text-zinc-50 py-3 rounded-lg group-nth-[2]:bg-purple-900 group-nth-[2]:hover:bg-purple-800 mt-auto flex items-center gap-3 justify-center">
                {item.btn}
                <span>
                  <RiArrowRightLongLine size={15} />
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Pricing;
