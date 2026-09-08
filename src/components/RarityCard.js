import React from "react";
import { Gem, TrendingUp, Quote } from "lucide-react";
import { Divider } from "@mui/material";
import { Sparklines, SparklinesLine, SparklinesSpots } from "react-sparklines";

const BottomInfoBar = ({ element }) => {
  return (
    <div className="detail-body">
      <div
        className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-[#08111f] p-3 shadow-[0_0_30px_rgba(140,69,255,0.15)]"
        style={{
          display: "flex",
          justifyContent: "space-between",
          margin: "0.5rem",
          borderRadius: 8,
          minHeight: "200px",
          alignItems: "center",
          gap: "1rem",
          padding: "1rem",
        }}
      >
        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-transparent pointer-events-none" />

        {/* Image */}
        <div
          className="w-40 h-40 margin-auto"
          style={{
            backgroundImage: `url(${element.icon})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "8px",
          }}
        />

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center gap-2 text-purple-400 text-sm font-semibold tracking-wide uppercase">
            <Quote size={16} />
            Fact
          </div>

          <h3 className="text-white text-2xl font-semibold mt-3 leading-snug">
            Platinum can survive extreme conditions.
          </h3>

          <p className="text-gray-400 text-sm mt-3 leading-relaxed max-w-xl">
            It resists corrosion even in aqua regia, a powerful mixture capable
            of dissolving most metals.
          </p>
        </div>
      </div>
      <Divider
        orientation="vertical"
        variant="middle"
        flexItem
        className="bg-purple-500/30"
      />
      <div>
        {/* <div className="flex items-center gap-2 text-cyan-400 text-sm font-semibold tracking-wide uppercase">
            <Gem size={16} />
            Rarity & Value
          </div> */}
        <div
          style={{ display: "none" }}
          className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#08111f] p-3 shadow-[0_0_30px_rgba(0,200,255,0.12)]"
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent pointer-events-none" />

          <div className="relative" style={{ display: "none" }}>
            {/* Header */}

            {/* Content */}
            <div
              className="mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
              style={{ display: "none" }}
            >
              {/* Left */}
              <div>
                {/* <p className="text-gray-400 text-sm">Rarity</p> */}

                {/* <h2 className="text-white text-3xl font-bold mt-1">
                    Very Rare
                  </h2> */}

                {/* Progress Bars */}
                {/* <div className="flex gap-1 mt-4">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <div
                        key={item}
                        className={`h-2 w-10 rounded-full ${
                          item <= 5
                            ? "bg-gradient-to-r from-yellow-400 to-green-400"
                            : "bg-gray-700"
                        }`}
                      />
                    ))}
                  </div> */}
              </div>

              {/* Divider */}
              {/* <div className="hidden lg:block w-px h-24 bg-white/10" /> */}

              {/* Right */}
              <div className="flex-1">
                {/* <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <TrendingUp size={15} />
                    Approx. Price (2024)
                  </div> */}

                {/* <h2 className="text-white text-3xl font-bold mt-2">
                    $32 – $38
                    <span className="text-lg text-gray-400 font-medium">
                      {" "}
                      / gram
                    </span>
                  </h2> */}

                {/* Fake Graph */}
                {/* <Sparklines
                    data={[5, 10, 5, 20, 8, 15]}
                    width={100}
                    height={30}
                  >
                    <SparklinesLine color="#56b45d" />
                    <SparklinesSpots style={{ fill: "#56b45d" }} />
                  </Sparklines> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomInfoBar;
