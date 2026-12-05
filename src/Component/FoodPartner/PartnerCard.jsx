
import React from "react";
import { motion } from "framer-motion";

import {
  MapPin,
  Phone,
  ArrowUpRight,
  BadgeCheck,
  Store,
} from "lucide-react";

const PartnerCard = ({ partner }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group overflow-hidden rounded-3xl border border-[#DCE7DD] bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >

      {/* Business Image */}
      <div className="relative h-52 overflow-hidden">

        <img
          src={partner.image}
          alt={partner.businessName}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800";
          }}
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Verified Badge */}
        {partner.verificationStatus === "Approved" && (
          <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur">
            <BadgeCheck size={16} className="text-[#405B43]" />
            <span className="text-xs font-semibold text-[#174E37]">
              Verified
            </span>
          </div>
        )}

        {/* Business Type */}
        <div className="absolute bottom-4 left-4">
          <span className="rounded-full bg-[#E8F0E9] px-3 py-1.5 text-xs font-semibold text-[#174E37]">
            {partner.businessType}
          </span>
        </div>

      </div>

      {/* Card Content */}
      <div className="p-5">

        {/* Business Name */}
        <div className="mb-3 flex items-start justify-between gap-3">

          <h3 className="text-xl font-bold leading-snug text-[#174E37] transition-colors group-hover:text-[#718C68]">
            {partner.businessName}
          </h3>

          <Store
            size={21}
            className="mt-1 shrink-0 text-[#718C68]"
          />

        </div>

        {/* Description */}
        <p className="mb-4 min-h-[48px] text-sm leading-6 text-gray-500">
          {partner.description}
        </p>

        {/* Location */}
        <div className="mb-3 flex items-start gap-2">

          <MapPin
            size={17}
            className="mt-0.5 shrink-0 text-[#718C68]"
          />

          <p className="text-sm text-gray-600">
            {partner.address}
          </p>

        </div>

        {/* Contact */}
        <div className="mb-5 flex items-center gap-2">

          <Phone
            size={16}
            className="shrink-0 text-[#718C68]"
          />

          <p className="text-sm text-gray-600">
            {partner.phone}
          </p>

        </div>

        {/* View Details */}
        <div className="border-t border-[#E8F0E9] pt-4">

          <a
            href={`tel:${partner.phone}`}
            className="flex w-full items-center justify-between rounded-xl bg-[#174E37] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#405B43]"
          >
            Contact Partner

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </a>

        </div>

      </div>

    </motion.div>
  );
};

export default PartnerCard;
