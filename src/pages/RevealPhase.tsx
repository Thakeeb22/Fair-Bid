import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { mockAuctions, revealedBids } from "@/data/mockAuctions";
import CountdownTimer from "@/components/auction/CountdownTimer";
import { ArrowLeft, Eye, Trophy, Users, Clock } from "lucide-react";

const phases = ["Product", "Commit", "Reveal", "Finalized"];

const RevealPhase: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const auction = mockAuctions.find((a) => a.id === id) ?? mockAuctions[1];

  const [bidAmount, setBidAmount] = useState("");
  const [secret, setSecret] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [errors, setErrors] = useState<{ bid?: string; secret?: string }>({});
  const [bids, setBids] = useState(revealedBids);

  const isReveal = auction.status === "reveal";

  const handleReveal = () => {
    const errs: { bid?: string; secret?: string } = {};
    if (!bidAmount || parseFloat(bidAmount) <= 0) errs.bid = "Enter your original bid amount.";
    if (!secret) errs.secret = "Enter your original secret phrase.";
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setRevealed(true);
  };

  const highest = bids.reduce((max, b) => (b.amount > max ? b.amount : max), 0);

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 animate-fade-in space-y-6">
        {/* Back */}
        <button
          onClick={() => navigate(`/auction/${auction.id}`)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-sm transition-colors"
        >
          <ArrowLeft size={16} /> Back to Auction
        </button>

        {/* Phase Tracker */}
        <div className="card-glass p-4">
          <div className="flex items-center justify-between">
            {phases.map((phase, i) => (
              <React.Fragment key={phase}>
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-bold ${
                      i <= 1 ? "phase-done" : i === 2 ? "phase-active" : "phase-upcoming"
                    }`}
                  >
                    {i <= 1 ? "✓" : i + 1}
                  </div>
                  <span className={`text-[10px] font-body ${i === 2 ? "text-gold font-semibold" : "text-muted-foreground"}`}>
                    {phase}
                  </span>
                </div>
                {i < phases.length - 1 && (
                  <div className={`flex-1 h-px mx-2 ${i < 2 ? "bg-accent-muted" : "bg-border"}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Reveal Form */}
          <div className="space-y-4">
            <div className="card-glass p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-border">
                <img src={auction.image} alt={auction.title} className="w-10 h-10 rounded-lg object-cover" />
                <div>
                  <h2 className="font-heading font-bold text-foreground">{auction.title}</h2>
                  <p className="font-body text-xs text-muted-foreground">Reveal Phase</p>
                </div>
              </div>

              {revealed ? (
                <div className="text-center py-6 space-y-3 animate-fade-in">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-gold mx-auto flex items-center justify-center gold-glow">
                    <Eye size={24} className="text-accent-foreground" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground">Bid Revealed!</h3>
                  <p className="font-body text-sm text-muted-foreground">
                    Your bid of <span className="text-gold font-semibold">{bidAmount} STRK</span> has been revealed on-chain.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <label className="font-heading text-sm font-semibold text-foreground">Your Bid Amount (STRK)</label>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder="Enter your original bid..."
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        className={`w-full bg-muted border rounded-xl px-4 py-3 pr-16 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors ${errors.bid ? "border-destructive" : "border-border"}`}
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 font-heading text-sm font-semibold text-gold">STRK</span>
                    </div>
                    {errors.bid && <p className="text-xs text-destructive">{errors.bid}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-heading text-sm font-semibold text-foreground">Your Secret Phrase</label>
                    <input
                      type="text"
                      placeholder="Enter your original secret phrase..."
                      value={secret}
                      onChange={(e) => setSecret(e.target.value)}
                      className={`w-full bg-muted border rounded-xl px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors ${errors.secret ? "border-destructive" : "border-border"}`}
                    />
                    {errors.secret && <p className="text-xs text-destructive">{errors.secret}</p>}
                  </div>

                  <button
                    onClick={handleReveal}
                    disabled={!isReveal}
                    className="w-full py-3.5 bg-gradient-gold rounded-xl font-heading font-bold text-accent-foreground gold-glow hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Eye size={18} />
                    Reveal Bid
                  </button>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="card-glass p-3 text-center">
                <p className="font-heading font-bold text-foreground text-lg">{bids.length}</p>
                <p className="font-body text-xs text-muted-foreground">Reveals</p>
              </div>
              <div className="card-glass p-3 text-center">
                <CountdownTimer deadline={auction.revealDeadline} compact className="text-sm" />
                <p className="font-body text-xs text-muted-foreground mt-1">Time Left</p>
              </div>
              <div className="card-glass p-3 text-center">
                <p className="font-heading font-bold text-gold text-lg">{highest}</p>
                <p className="font-body text-xs text-muted-foreground">Highest (STRK)</p>
              </div>
            </div>
          </div>

          {/* Right: Live Revealed Bids */}
          <div className="card-glass p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-foreground">Live Revealed Bids</h2>
              <span className="flex items-center gap-1.5 text-xs font-body text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-status-active live-dot" />
                Live
              </span>
            </div>

            <div className="space-y-2">
              {bids.map((bid, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                    bid.isHighest
                      ? "border-accent-muted bg-accent/5"
                      : "border-border bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-heading font-bold ${bid.isHighest ? "bg-gradient-gold text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-body text-sm text-foreground">{bid.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`font-heading font-bold ${bid.isHighest ? "text-gold text-base" : "text-foreground text-sm"}`}>
                      {bid.amount} STRK
                    </span>
                    {bid.isHighest && (
                      <Trophy size={14} className="text-gold" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default RevealPhase;
