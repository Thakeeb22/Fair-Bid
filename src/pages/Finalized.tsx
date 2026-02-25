import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { mockAuctions, fullAuctionHistory } from "@/data/mockAuctions";
import { ArrowLeft, Trophy, Crown, Users, Clock, Play, Flag } from "lucide-react";

const phases = ["Product", "Commit", "Reveal", "Finalized"];

const Finalized: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const auction = mockAuctions.find((a) => a.id === id) ?? mockAuctions[2];

  const isOwner = auction.creator === "0x04aB3...f8e2";

  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 animate-fade-in space-y-6">
        {/* Back */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-sm transition-colors"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </button>

        {/* Phase Tracker */}
        <div className="card-glass p-4">
          <div className="flex items-center justify-between">
            {phases.map((phase, i) => (
              <React.Fragment key={phase}>
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-bold ${i <= 3 ? "phase-done" : "phase-upcoming"}`}>
                    ✓
                  </div>
                  <span className={`text-[10px] font-body ${i === 3 ? "text-gold font-semibold" : "text-muted-foreground"}`}>
                    {phase}
                  </span>
                </div>
                {i < phases.length - 1 && (
                  <div className="flex-1 h-px mx-2 bg-accent-muted" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Winner Card */}
        <div className="relative overflow-hidden card-glass p-6 sm:p-8 border-accent-muted">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row gap-6 items-center">
            {/* NFT thumb */}
            <div className="relative shrink-0">
              <img
                src={auction.image}
                alt={auction.title}
                className="w-28 h-28 rounded-2xl object-cover border-2 border-accent-muted"
              />
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-gold rounded-full flex items-center justify-center gold-glow">
                <Crown size={16} className="text-accent-foreground" />
              </div>
            </div>

            {/* Winner info */}
            <div className="flex-1 text-center sm:text-left space-y-2">
              <p className="font-body text-sm text-muted-foreground uppercase tracking-widest font-semibold">
                🏆 Auction Winner
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">{auction.title}</h2>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <div className="w-6 h-6 rounded-full bg-gradient-gold flex items-center justify-center">
                  <span className="text-[9px] font-heading font-black text-accent-foreground">W</span>
                </div>
                <p className="font-body text-sm text-foreground">{auction.winner}</p>
              </div>
            </div>

            {/* Winning amount */}
            <div className="text-center sm:text-right">
              <p className="font-body text-xs text-muted-foreground mb-1">Winning Bid</p>
              <p className="font-heading font-black text-4xl sm:text-5xl gradient-text-gold">
                {auction.winningBid}
              </p>
              <p className="font-heading font-semibold text-gold text-lg">STRK</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="card-glass p-4 text-center">
            <Clock size={20} className="text-gold mx-auto mb-2" />
            <p className="font-heading font-bold text-foreground">48h 12m</p>
            <p className="font-body text-xs text-muted-foreground">Time Taken</p>
          </div>
          <div className="card-glass p-4 text-center">
            <Users size={20} className="text-gold mx-auto mb-2" />
            <p className="font-heading font-bold text-foreground">{auction.participants}</p>
            <p className="font-body text-xs text-muted-foreground">Participants</p>
          </div>
          <div className="card-glass p-4 text-center">
            <Trophy size={20} className="text-gold mx-auto mb-2" />
            <p className="font-heading font-bold text-foreground">{auction.reveals}</p>
            <p className="font-body text-xs text-muted-foreground">Reveals</p>
          </div>
        </div>

        {/* Full History Table */}
        <div className="card-glass overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="font-heading font-bold text-foreground">Full Auction History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Rank", "Address", "Bid (STRK)", "Status"].map((col) => (
                    <th key={col} className="px-4 py-3 text-left font-heading text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fullAuctionHistory.map((row) => (
                  <tr key={row.rank} className={`border-b border-border/50 transition-colors hover:bg-muted/20 ${row.rank === 1 ? "bg-accent/5" : ""}`}>
                    <td className="px-4 py-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-heading font-bold ${row.rank === 1 ? "bg-gradient-gold text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
                        {row.rank === 1 ? "👑" : row.rank}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-body text-sm text-foreground">{row.address}</td>
                    <td className="px-4 py-3 font-heading font-semibold text-foreground">{row.bid}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-heading font-semibold ${row.status === "Winner" ? "bg-accent/15 text-gold border border-accent-muted" : "bg-muted text-muted-foreground border border-border"}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Admin Controls */}
        <div className={`card-glass p-5 space-y-4 ${!isOwner ? "opacity-50" : ""}`}>
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-foreground">Admin Controls</h2>
            {!isOwner && (
              <span className="text-xs font-body text-muted-foreground bg-muted px-2 py-1 rounded-lg">Not Owner</span>
            )}
          </div>
          <p className="font-body text-xs text-muted-foreground">
            Only the auction creator can trigger phase transitions.
          </p>
          <div className="flex gap-3 flex-wrap">
            <button
              disabled={!isOwner}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold text-gold font-heading text-sm font-semibold hover:bg-accent/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Play size={14} />
              Start Reveal Phase
            </button>
            <button
              disabled={!isOwner}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-gold text-accent-foreground font-heading text-sm font-semibold gold-glow hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Flag size={14} />
              Finalize Auction
            </button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Finalized;
