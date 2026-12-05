
import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaGithub,
} from "react-icons/fa";
import {
  ArrowUpRight,
  Heart,
  MoveUpRight,
  Leaf,
  Mail,
} from "lucide-react";

const quickLinks = [
  { name: "Home", link: "#home" },
  { name: "About Us", link: "#about" },
  { name: "How It Works", link: "#how-it-works" },
  { name: "Our Impact", link: "#impact" },
  { name: "Contact", link: "#contact" },
];

const partnerLinks = [
  { name: "Food Partner Login", link: "#login" },
  { name: "Upload Food", link: "#upload-food" },
  { name: "Partner Resources", link: "#resources" },
];

const ngoLinks = [
  { name: "NGO Login", link: "#ngo-login" },
  { name: "Request Food", link: "#request-food" },
  { name: "NGO Resources", link: "#ngo-resources" },
];

const socials = [
  { icon: <FaFacebookF />, link: "#facebook", label: "Facebook" },
  { icon: <FaInstagram />, link: "#instagram", label: "Instagram" },
  { icon: <FaLinkedinIn />, link: "#linkedin", label: "LinkedIn" },
  { icon: <FaYoutube />, link: "#youtube", label: "YouTube" },
  { icon: <FaGithub />, link: "#github", label: "GitHub" },
];

const LinkColumn = ({ title, links }) => (
  <div>
    <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#B4C7AE]">
      {title}
    </h3>

    <ul className="space-y-4">
      {links.map((item) => (
        <li key={item.name}>
          <a
            href={item.link}
            className="group inline-flex items-center gap-2 text-sm text-[#fffff]/75 transition-all duration-300 hover:translate-x-1 hover:text-white"
          >
            <span>{item.name}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100" />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#193D30] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#A3A878]/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">


       

        {/* MAIN FOOTER */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* BRAND */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block">
              <h2 className="text-3xl font-extrabold tracking-tight">
                Share<span className="text-[#B4C7AE]">A</span>Plate
                <span className="ml-1 text-[#B4C7AE]">.</span>
              </h2>
            </a>

            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4C7AE]">
              Share More. Waste Less.
            </p>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#D5E0D1]/70">
              Connecting surplus food with communities in need.
              Every shared meal brings us closer to a sustainable future.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-8 flex flex-wrap gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.link}
                  aria-label={social.label}
                  whileHover={{ y: -5, scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-[#D5E0D1] transition-colors duration-300 hover:border-[#B4C7AE] hover:bg-[#B4C7AE] hover:text-[#193D30]"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* LINKS */}
          <div className="lg:col-span-2 lg:col-start-6">
            <LinkColumn title="Explore" links={quickLinks} />
          </div>

          <div className="lg:col-span-2">
            <LinkColumn title="Partners" links={partnerLinks} />
          </div>

          <div className="lg:col-span-2">
            <LinkColumn title="NGO Network" links={ngoLinks} />
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 text-xs text-[#D5E0D1]/60 md:flex-row md:items-center md:justify-between">

          <p>
            © 2026 ShareAPlate. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            Made with
            <Heart size={13} className="fill-[#B4C7AE] text-[#B4C7AE]" />
            for a better world.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Back to top
            <MoveUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
