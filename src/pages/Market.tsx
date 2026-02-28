import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import AuctionCard from "@/components/auction/AuctionCard";
import { mockAuctions } from "@/data/mockAuctions";
import { motion } from "framer-motion";
import { SlidersHorizontal, TrendingUp, Clock } from "lucide-react";

const Market: React.FC = () => {
  const activeCount = mockAuctions.filter((a) => a.status === "active").length;
  const revealCount = mockAuctions.filter((a) => a.status === "reveal").length;

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-1"
        >
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            Live <span className="gradient-text-gold">Market</span>
          </h1>
          <p className="font-body text-sm text-muted-foreground">
            Browse sealed-bid auctions on Starknet — bid privately, win fairly.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="flex flex-wrap gap-3"
        >
          {[
            { label: "Total Auctions", value: mockAuctions.length, icon: SlidersHorizontal },
            { label: "Active Now", value: activeCount, icon: TrendingUp },
            { label: "Reveal Phase", value: revealCount, icon: Clock },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="card-glass px-4 py-2.5 flex items-center gap-2.5">
              <Icon size={15} className="text-gold" />
              <span className="font-heading font-bold text-foreground">{value}</span>
              <span className="font-body text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Auction Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockAuctions.map((auction, i) => (
            <AuctionCard key={auction.id} auction={auction} index={i} />
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default Market;
