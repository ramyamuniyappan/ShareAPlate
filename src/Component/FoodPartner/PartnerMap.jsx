import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import foodPartnersData from "../../data/foodPartnersData";

// Custom green location marker
const partnerIcon = new L.DivIcon({
  className: "custom-partner-marker",
  html: `
    <div style="
      width: 38px;
      height: 38px;
      background: #174E37;
      border: 3px solid white;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 12px rgba(0,0,0,0.25);
    ">
      <span style="
        color: white;
        font-size: 17px;
        transform: rotate(45deg);
      ">●</span>
    </div>
  `,
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  popupAnchor: [0, -38],
});

const PartnerMap = () => {
  const approvedPartners = foodPartnersData.filter(
    (partner) => partner.verificationStatus === "Approved"
  );

  return (
    <section className="w-full">

      {/* Map Heading */}
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">

        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#718C68]">
            Our Network
          </p>

          <h2 className="text-3xl font-bold text-[#174E37] md:text-4xl">
            Food Partners Near You
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Explore food partners supporting our food rescue network.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-[#E8F0E9] px-4 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#405B43]" />

          <span className="text-sm font-semibold text-[#174E37]">
            {approvedPartners.length} Verified Partners
          </span>
        </div>

      </div>

      {/* Interactive Map */}
      <div className="overflow-hidden rounded-3xl border border-[#DCE7DD] shadow-lg">

        <MapContainer
          center={[13.0475, 80.2090]}
          zoom={11}
          scrollWheelZoom={true}
          zoomControl={false}
          className="h-[400px] w-full md:h-[500px]"
        >

          {/* OpenStreetMap */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ZoomControl position="bottomright" />

          {/* Partner Location Markers */}
          {approvedPartners.map((partner) => (

            <Marker
              key={partner.id}
              position={[
                partner.latitude,
                partner.longitude,
              ]}
              icon={partnerIcon}
            >

              <Popup>
                <div className="min-w-[180px]">

                  <h3 className="mb-1 text-base font-bold text-[#174E37]">
                    {partner.businessName}
                  </h3>

                  <p className="mb-2 text-xs text-gray-600">
                    {partner.businessType}
                  </p>

                  <p className="text-xs text-gray-500">
                    {partner.address}
                  </p>

                  <span className="mt-3 inline-block rounded-full bg-[#E8F0E9] px-3 py-1 text-xs font-semibold text-[#174E37]">
                    Verified Partner
                  </span>

                </div>
              </Popup>

            </Marker>

          ))}

        </MapContainer>

      </div>

      {/* Map Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="h-3 w-3 rounded-full bg-[#174E37]" />
          Registered Food Partner
        </div>

        <p className="text-xs text-gray-400">
          Map data © OpenStreetMap contributors
        </p>

      </div>

    </section>
  );
};

export default PartnerMap;
