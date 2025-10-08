import { RiCheckboxCircleLine } from "@remixicon/react";
import { allInOneItems } from "../constant/data";
import Title from "./Title";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const AllInOne = () => {
  return (
    <section className="section pb-20 lg:pb-32">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center"
      >
        {/* Content */}
        <div className="space-y-8">
          {/* Title */}
          <Title
            subtitle="All in one"
            title="Your Business Command Center"
            text="Centralize all your financial operations in one intelligent
              platform. From expense tracking to cash flow forecasting, get the
              insights you need to drive growth and make confident business
              decisions."
            classes="lg:text-left lg:max-w-none mx-0"
          />
          {/* list */}
          <div className="space-y-4">
            <motion.h3
              variants={variants.fadeInUp}
              className="text-lg font-semibold"
            >
              Everything you need to succeed:
            </motion.h3>
            <motion.ul
              variants={variants.fadeInUp}
              className="space-y-3.5 grid sm:grid-cols-2 gap-x-2 mt-7"
            >
              {allInOneItems.map((item, index) => (
                <li className="flex items-center gap-2.5" key={index}>
                  <span className="text-purple-600 shrink-0">
                    <RiCheckboxCircleLine size={20} />
                  </span>
                  <span className="">{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
        {/* Image */}
        <motion.div variants={variants.fadeIn} className="relative pb-9">
          <img
            src="/images/section-img.png"
            alt="Mobile app image"
            className="mx-auto"
          />
          <div className="absolute bottom-0 left-0 bg-zinc-200 h-1/2 w-full rounded-b-2xl -z-10" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AllInOne;
