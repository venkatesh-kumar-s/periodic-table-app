import React from "react";
import {
  Home,
  Atom,
  FlaskConical,
  Activity,
  BarChart3,
  FileText,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    label: "Home",
    icon: Home,
    active: true,
  },
  {
    label: "Elements",
    icon: Atom,
  },
  {
    label: "Compounds",
    icon: FlaskConical,
  },
  {
    label: "Reactions",
    icon: Activity,
  },
  {
    label: "Trends",
    icon: BarChart3,
  },
  {
    label: "Lab Notes",
    icon: FileText,
  },
];

export default function ChemistrySidebar() {
  return (
    <div className="flex h-screen w-[92px] flex-col justify-between rounded-r-[32px] border-r border-white/5 bg-[rgba(7,12,24,0.88)] px-3 py-5 backdrop-blur-xl position-fixed">
      {/* TOP */}
      <div>
        {/* LOGO */}
        <div className="mb-8 flex items-center justify-center">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/15 bg-gradient-to-b from-[#101C35] to-[#09111F] shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
            {/* GLOW */}
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/10 blur-xl" />

            {/* ATOM */}
            <Atom
              size={28}
              className="relative z-10 text-cyan-300"
              strokeWidth={1.8}
            />
          </div>
        </div>

        {/* MENU */}
        <div className="flex flex-col gap-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                className={`
                  group
                  relative
                  flex
                  h-[74px]
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  overflow-hidden
                  rounded-2xl
                  border
                  transition-all
                  duration-300
                  ${
                    item.active
                      ? `
                        border-cyan-400/20
                        bg-gradient-to-b
                        from-[#14233E]
                        to-[#0B1424]
                        shadow-[0_0_30px_rgba(56,189,248,0.14)]
                      `
                      : `
                        border-white/5
                        bg-white/[0.025]
                        hover:border-cyan-400/10
                        hover:bg-white/[0.045]
                      `
                  }
                `}
              >
                {/* ACTIVE BAR */}
                {item.active && (
                  <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-cyan-300" />
                )}

                {/* HOVER LIGHT */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-cyan-300/10 blur-2xl" />
                </div>

                {/* ICON */}
                <Icon
                  size={24}
                  strokeWidth={1.9}
                  className={`
                    relative z-10 transition-all duration-300
                    ${
                      item.active
                        ? "text-cyan-300"
                        : "text-slate-300 group-hover:text-cyan-200"
                    }
                  `}
                />

                {/* LABEL */}
                <span
                  className={`
                    relative z-10 text-[11px] font-medium tracking-wide transition-colors duration-300
                    ${
                      item.active
                        ? "text-cyan-100"
                        : "text-slate-400 group-hover:text-slate-200"
                    }
                  `}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM */}
      <button
        className="
          group
          relative
          flex
          h-[74px]
          flex-col
          items-center
          justify-center
          gap-2
          rounded-2xl
          border
          border-white/5
          bg-white/[0.025]
          transition-all
          duration-300
          hover:border-cyan-400/10
          hover:bg-white/[0.045]
        "
      >
        {/* HOVER LIGHT */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-cyan-300/10 blur-2xl" />
        </div>

        <Settings
          size={24}
          strokeWidth={1.9}
          className="relative z-10 text-slate-300 transition-colors duration-300 group-hover:text-cyan-200"
        />

        <span className="relative z-10 text-[11px] font-medium tracking-wide text-slate-400 transition-colors duration-300 group-hover:text-slate-200">
          Settings
        </span>
      </button>
    </div>
  );
}
