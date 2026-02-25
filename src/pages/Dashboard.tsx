import React, { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import AuctionCard from "@/components/auction/AuctionCard";
import { mockAuctions, MOCK_WALLET } from "@/data/mockAuctions";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, TrendingUp, Gavel, Star } from "lucide-react";

const tabs = ["Active Auctions", "My Bids", "Created Auctions"];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  const filteredAuctions = (() => {
    switch (activeTab) {
      case 0: return mockAuctions.filter((a) => a.status !== "finalized");
      case 1: return mockAuctions.slice(0, 2);
      case 2: return mockAuctions.filter((a) => a.creator === MOCK_WALLET);
      default: return mockAuctions;
    }
  })();

  const stats = [
    { label: "Active Auctions", value: "3", icon: Gavel, trend: "+2 today" },
    { label: "Total Volume", value: "124.5 STRK", icon: TrendingUp, trend: "+18.4%" },
    { label: "My Bids", value: "7", icon: Star, trend: "2 pending" },
  ];

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Welcome + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="font-body text-sm text-muted-foreground mb-1">Welcome back,</p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              {MOCK_WALLET} <span className="gradient-text-gold">👋</span>
            </h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/create")}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-gold rounded-xl font-heading font-semibold text-accent-foreground gold-glow hover:opacity-90 transition-opacity self-start sm:self-auto"
          >
            <Plus size={18} />
            Create Auction
          </motion.button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="grid grid-cols-3 gap-3"
        >
          {stats.map(({ label, value, icon: Icon, trend }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + i * 0.06 }}
              className="card-glass p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-accent/10">
                  <Icon size={14} className="text-gold" />
                </div>
                <span className="text-xs text-muted-foreground font-body truncate">{label}</span>
              </div>
              <p className="font-heading font-bold text-lg text-foreground leading-tight">{value}</p>
              <p className="text-xs text-muted-foreground font-body mt-0.5">{trend}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex gap-1 p-1 bg-muted rounded-xl w-fit"
        >
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2 rounded-lg text-sm font-heading font-medium transition-all duration-200 ${
                activeTab === i
                  ? "bg-card text-foreground shadow-card border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Auction Grid */}
        {filteredAuctions.length > 0 ? (
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filteredAuctions.map((auction, i) => (
              <AuctionCard key={auction.id} auction={auction} index={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-glass p-12 text-center"
          >
            <Gavel size={40} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-heading font-semibold text-foreground mb-1">No auctions found</p>
            <p className="font-body text-sm text-muted-foreground">
              {activeTab === 2 ? "You haven't created any auctions yet." : "Nothing here yet."}
            </p>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
};

export default Dashboard;
