interface titleProps {
  subtitle?: string;
  title: string;
  text: string;
  classes?: string;
}

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Title = ({ subtitle, title, text, classes }: titleProps) => {
  return (
    <div className={`text-center max-w-lg mx-auto space-y-1.5 ${classes}`}>
      <motion.p variants={variants.fadeInUp} className="subtitle">
        {subtitle}
      </motion.p>
      <motion.h2 variants={variants.fadeInUp}>{title}</motion.h2>
      <motion.p variants={variants.fadeInUp}>{text}</motion.p>
    </div>
  );
};

export default Title;
