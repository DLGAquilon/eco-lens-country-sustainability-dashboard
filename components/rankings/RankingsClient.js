"use client";

import { motion } from "framer-motion";

export default function RankingsClient({ ranked }) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20 transition-colors duration-500">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-black text-foreground tracking-tight">
          Global Eco-Rankings
        </h1>
        <p className="text-foreground/60">
          The world&apos;s top performing nations based on current environmental
          data.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-[2.5rem] border border-border-eco overflow-hidden shadow-sm backdrop-blur-md"
      >
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-foreground/5 text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-black">
                <th className="px-8 py-5">Rank</th>
                <th className="px-8 py-5">Country</th>
                <th className="px-8 py-5">Region</th>
                <th className="px-8 py-5 text-right">Eco-Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-eco">
              {ranked.slice(0, 20).map((country, index) => {
                const flagUrl =
                  typeof country.flag === "string" && country.flag.trim()
                    ? country.flag.trim()
                    : null;

                return (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    key={country.name}
                    className="hover:bg-nature-500/5 transition-colors group"
                  >
                    <td className="px-8 py-5 font-bold text-foreground/30">
                      #{index + 1}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        {flagUrl ? (
                          <img
                            src={flagUrl}
                            alt=""
                            className="w-8 h-5 object-cover rounded shadow-sm border border-border-eco"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="w-8 h-5 rounded bg-slate-100"
                          />
                        )}
                        <span className="font-bold text-foreground">
                          {country.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-foreground/60 text-sm whitespace-nowrap">
                      {country.region}
                    </td>
                    <td className="px-8 py-5 text-right">
                      <span className="px-3 py-1 bg-nature-500/10 text-nature-500 rounded-lg font-black text-sm">
                        {Math.round(country.score)}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
