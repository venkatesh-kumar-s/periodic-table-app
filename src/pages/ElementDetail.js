import { useParams, Link } from "react-router-dom";
import { elements } from "../data/elements";
import { getElementImage } from "../data/elementImages";
import { useExtractColors } from "react-extract-colors";
import { useEffect } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  NoSymbolIcon,
} from "@heroicons/react/24/outline";
import { HomeIcon } from "@heroicons/react/24/solid";
import { WithPanels } from "../components/Tabs";
import { Paper } from "@mui/material";
import DidYouKnowCard from "../components/Facts";
import BottomInfoBar from "../components/RarityCard";

import { Gem, TrendingUp, Quote } from "lucide-react";
import { Divider } from "@mui/material";

const BottomInfoBarTemp = () => {
  return (
    <div className="w-full mt-6 ">
      {/* FACT CARD */}

      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-transparent pointer-events-none" />

      <div>
        <div className="flex items-center gap-2 text-cyan-400 text-sm font-semibold tracking-wide uppercase">
          <Gem size={16} />
          Rarity & Value
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#08111f] p-3 shadow-[0_0_30px_rgba(0,200,255,0.12)]">
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent pointer-events-none" />

          <div className="relative">
            {/* Header */}

            {/* Content */}
            <div className="mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Left */}
              <div>
                <p className="text-gray-400 text-sm">Rarity</p>

                <h2 className="text-white text-3xl font-bold mt-1">
                  Very Rare
                </h2>

                {/* Progress Bars */}
                <div className="flex gap-1 mt-4">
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
                </div>
              </div>

              {/* Divider */}
              <div className="hidden lg:block w-px h-24 bg-white/10" />

              {/* Right */}
              <div className="flex-1">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <TrendingUp size={15} />
                  Approx. Price (2024)
                </div>

                <h2 className="text-white text-3xl font-bold mt-2">
                  $32 – $38
                  <span className="text-lg text-gray-400 font-medium">
                    {" "}
                    / gram
                  </span>
                </h2>

                {/* Fake Graph */}
                <div className="mt-5 h-16 flex items-end gap-1">
                  {[20, 30, 28, 40, 35, 55, 48, 60, 58, 72].map(
                    (height, index) => (
                      <div
                        key={index}
                        style={{ height }}
                        className="flex-1 rounded-full bg-gradient-to-t from-cyan-500 to-cyan-300 opacity-80"
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function ElementDetail() {
  const { atomicNumber } = useParams();
  const element = elements.find(
    (item) => item.atomicNumber === Number(atomicNumber),
  );
  const imageUrl = getElementImage(element.symbol, element.name, 1600, 900);
  const { colors, dominantColor, darkerColor, lighterColor, loading, error } =
    useExtractColors(imageUrl);

  if (!element) {
    return (
      <main className="page">
        <section className="element-detail">
          <div
            className="detail-banner"
            style={{ background: "rgba(10, 18, 40, 0.9)" }}
          >
            <div className="detail-banner-overlay" />
            <div className="detail-banner-copy">
              <h2>Element not found</h2>
              <p>
                Choose an element from the periodic table to view its details.
              </p>
              <Link className="back-button" to="/">
                Back to table
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const detailStyle = {
    backgroundImage: `linear-gradient(45deg, ${dominantColor}, ${darkerColor}, ${lighterColor})`,
    height: "auto",
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [element]);

  return (
    <>
      <section
        className="element-detail"
        style={{
          width: "100%",
          marginBottom: "0.5rem",
          position: "relative",
          textAlign: "center",
          display: "inline-flex",
          ...detailStyle,
        }}
      >
        <Link
          className="nav-button font-normal"
          to={
            element.atomicNumber === 1
              ? "#"
              : `/element/${element.atomicNumber - 1}`
          }
          style={{
            width: "30%",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          {element.atomicNumber === 1 ? (
            <>
              <NoSymbolIcon className="w-5 h-5" />
              No Previous Element
            </>
          ) : (
            <>
              <ChevronLeftIcon className="w-5 h-5" /> Previous Element
            </>
          )}
        </Link>
        <Link
          className="nav-button font-normal"
          to="/"
          style={{
            width: "40%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <HomeIcon className="w-5 h-5" /> Back to Periodic Table
        </Link>
        <Link
          className="nav-button font-normal"
          to={
            element.atomicNumber === 118
              ? "#"
              : `/element/${element.atomicNumber + 1}`
          }
          style={{
            width: "30%",
            justifyContent: "flex-end",
            alignItems: "flex-end",
          }}
        >
          {element.atomicNumber === 118 ? (
            <>
              <NoSymbolIcon className="w-5 h-5" />
              No Next Element
            </>
          ) : (
            <>
              Next Element
              <ChevronRightIcon className="w-5 h-5" />
            </>
          )}
        </Link>
      </section>
      <main className="page element-detail-page">
        <section
          className="element-detail"
          style={{ ...detailStyle, height: "auto" }}
        >
          <div className="detail-banner">
            <img src={imageUrl} alt={element.name} draggable={false} />
          </div>
          <WithPanels element={element} />

          <div className="">
            <BottomInfoBar element={element} />
          </div>
        </section>
        <section
          className="element-detail element-sidebar flex flex-col gap-6 justify-between"
          style={{
            ...detailStyle,
          }}
        >
          <DidYouKnowCard />
          <BottomInfoBarTemp />
        </section>
      </main>
    </>
  );
}

export default ElementDetail;
