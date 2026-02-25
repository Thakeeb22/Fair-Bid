import React, { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import AuctionCard from "@/components/auction/AuctionCard";
import { mockAuctions } from "@/data/mockAuctions";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, TrendingUp, Clock, ChevronDown } from "lucide-react";

type StatusFilter = "all" | "active" | "reveal" | "finalized";
type SortKey = "time" | "price-asc" | "price-desc" | "participants";

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All Auctions" },
  { value: "active", label: "Active" },
  { value: "reveal", label: "Reveal Phase" },
  { value: "finalized", label: "Finalized" },
];

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "time", label: "Time Remaining" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "participants", label: "Most Participants" },
];

const Market: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("time");
  const [search, setSearch] = useState("");
  const [showSort, setShowSort] = useState(false);

  const filtered = mockAuctions
    .filter((a) => {
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (search && !a.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortKey) {
        case "time":
          return a.commitDeadline.getTime() - b.commitDeadline.getTime();
        case "price-asc":
          return a.floorPrice - b.floorPrice;
        case "price-desc":
          return b.floorPrice - a.floorPrice;
        case "participants":
          return b.participants - a.participants;
        default:
          return 0;
      }
    });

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

        {/* Filters row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search auctions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-muted border border-border rounded-xl pl-9 pr-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          {/* Status pills */}
          <div className="flex gap-1.5 flex-wrap">
            {statusOptions.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setStatusFilter(value)}
                className={`px-3.5 py-2 rounded-xl text-sm font-heading font-medium transition-all duration-200 ${
                  statusFilter === value
                    ? "bg-gradient-gold text-accent-foreground gold-glow"
                    : "bg-muted border border-border text-muted-foreground hover:text-foreground hover:border-gold/40"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="flex items-center gap-2 px-4 py-2.5 bg-muted border border-border rounded-xl font-heading text-sm font-medium text-muted-foreground hover:text-foreground hover:border-gold/40 transition-all"
            >
              <SlidersHorizontal size={14} />
              {sortOptions.find((o) => o.value === sortKey)?.label}
              <ChevronDown size={14} className={`transition-transform ${showSort ? "rotate-180" : ""}`} />
            </button>
            {showSort && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full mt-2 w-52 card-elevated rounded-xl border border-border shadow-elevated z-30 overflow-hidden"
              >
                {sortOptions.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => { setSortKey(value); setShowSort(false); }}
                    className={`w-full px-4 py-2.5 text-left font-body text-sm transition-colors ${
                      sortKey === value
                        ? "text-gold bg-accent/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Results count */}
        <div className="flex items-center justify-between">
          <p className="font-body text-sm text-muted-foreground">
            Showing <span className="text-foreground font-semibold">{filtered.length}</span> auction{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Auction Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((auction, i) => (
              <AuctionCard key={auction.id} auction={auction} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-glass p-16 text-center"
          >
            <Search size={40} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-heading font-semibold text-foreground mb-1">No auctions found</p>
            <p className="font-body text-sm text-muted-foreground">Try adjusting your filters.</p>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
};

export default Market;
