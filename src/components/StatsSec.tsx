import { statusItems } from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const StatsSec = () => {
  return (
    <section className="py-16">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {statusItems.map((item) => (
          <motion.div
            variants={variants.fadeInUp}
            key={item.id}
            className="text-center space-y-2"
          >
            <h2>{item.number}</h2>
            <p>{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default StatsSec;
