import {
  contactInfoItems,
  footerListItems,
  socailProfiles,
} from "../constant/data";

import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-100 pt-20">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container space-y-6 divide-y divide-zinc-600"
      >
        {/* Footer top */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1fr_0.5fr_0.5fr_0.5fr] gap-10 pb-14 lg:pb-20">
          {/* wrapper */}
          <motion.div variants={variants.fadeIn} className="space-y-5">
            <p className="text-zinc-50! font-semibold text-2xl">Kinglo</p>
            <p className="text-zinc-300">
              Empowering businesses to make smarter financial decisions through
              intelligent automation and real-time insights.
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfoItems.map((item) => (
                <div className="flex items-center gap-2.5" key={item.id}>
                  <span>
                    <item.icon />
                  </span>
                  <a href="#" className="hover:underline">
                    {item.label}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>

          {/* list */}
          {footerListItems.map((item) => (
            <div key={item.id}>
              <p className="font-semibold text-white mb-4">{item.title}</p>
              <ul className="space-y-3">
                {item.list.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Footer bottom */}
        <motion.div
          variants={variants.fadeIn}
          className="flex items-center  justify-between flex-wrap gap-3 pb-8"
        >
          <p className="text-white">
            &copy; {new Date().getFullYear()} Kinglo. All rights reserved. Built
            with keencoding.
          </p>

          {/* social Links */}
          <div className="flex items-center gap-1.5">
            {socailProfiles.map((item) => (
              <a
                href="#"
                className="hover:text-purple-500 transition-colors"
                key={item.id}
              >
                <item.icon />
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
