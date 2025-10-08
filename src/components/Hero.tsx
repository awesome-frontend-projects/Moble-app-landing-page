import {
  RiAppleFill,
  RiGooglePlayFill,
  RiShieldLine,
  RiStarFill,
  RiTeamLine,
} from "@remixicon/react";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Hero = () => {
  return (
    <section
      className="bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-900 pt-28 pb-14 lg:py-40 relative"
      id="top"
    >
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-14 z-10 lg:grid-cols-2 lg:items-center"
      >
        {/* Content */}
        <div className="text-white text-center max-w-xl mx-auto lg:max-w-none lg:text-left lg:mx-0 space-y-4">
          <motion.p
            variants={variants.fadeInUp}
            className="text-sm text-zinc-50"
          >
            Trusted by 100,000+ businesses worldwide
          </motion.p>
          <motion.h1 variants={variants.fadeInUp}>
            Best app for your Bussiness
          </motion.h1>
          <motion.p variants={variants.fadeInUp} className="text-zinc-200">
            Automate expense tracking, predict cash flow, and make data-driven
            decisions. The complete financial management platform that grows
            with your business.
          </motion.p>

          {/* Btns */}
          <motion.div
            variants={variants.fadeIn}
            className="flex items-center gap-5 justify-center lg:justify-start flex-wrap"
          >
            <button className="flex gap-3 px-6 py-4 rounded-xl bg-gray-50 text-gray-900 border-white hover:bg-gray-200 transition-all font-medium">
              <span>
                <RiAppleFill />
              </span>
              App Store
            </button>
            <button className="border flex items-center gap-3 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition font-medium text-white shadow-md">
              <span>
                <RiGooglePlayFill />
              </span>
              Google Play
            </button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={variants.fadeIn}
            className="mt-8 space-y-4 grid gap-2 justify-center lg:justify-start"
          >
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              {/* Stars */}
              <div className="flex items-center text-yellow-400">
                <RiStarFill size={16} />
                <RiStarFill size={16} />
                <RiStarFill size={16} />
                <RiStarFill size={16} />
                <RiStarFill size={16} />
              </div>
              <p className="font-semibold text-white">4.9</p>
              <p className="text-gray-300">(12,000+ reviews)</p>
            </div>
            <div className="flex items-center flex-wrap gap-4 text-sm text-gray-300 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <span>
                  <RiShieldLine />
                </span>
                <p className="text-zinc-100">Bank-level security</p>
              </div>
              <div className="flex items-center gap-2">
                <RiTeamLine />
                <p className="text-zinc-100">2,500+ businesses</p>
              </div>
            </div>
          </motion.div>
        </div>
        {/* Image */}
        <motion.div
          variants={variants.fadeIn}
          className="max-w-max mx-auto z-10"
        >
          <img
            src="/images/hero-img.png"
            alt="hero image"
            width={500}
            height={720}
          />
        </motion.div>
      </motion.div>

      {/* background shape */}
      <div className="custom-shape-divider-bottom-1756352250">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="shape-fill"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
