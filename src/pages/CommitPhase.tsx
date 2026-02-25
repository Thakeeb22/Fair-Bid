import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { mockAuctions } from "@/data/mockAuctions";
import { ArrowLeft, Hash, Lock, RefreshCw, ChevronRight, Shield, Info } from "lucide-react";

const phases = ["Product", "Commit", "Reveal", "Finalized"];

const CommitPhase: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const auction = mockAuctions.find((a) => a.id === id) ?? mockAuctions[0];

  const [bidAmount, setBidAmount] = useState("");
  const [secret, setSecret] = useState("");
  const [hash, setHash] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ bid?: string; secret?: string }>({});

  const isActive = auction.status === "active";

  const generateHash = () => {
    if (!bidAmount || !secret) return;
    const fakeHash =
      "0x" +
      Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    setHash(fakeHash);
  };

  const handleSubmit = () => {
    const errs: { bid?: string; secret?: string } = {};
    if (!bidAmount || parseFloat(bidAmount) <= 0) errs.bid = "Enter a valid bid amount.";
    if (!secret || secret.length < 4) errs.secret = "Secret phrase must be at least 4 characters.";
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (!hash) { generateHash(); return; }
    setSubmitted(true);
  };

  return (
    <PageLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 animate-fade-in space-y-6">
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
                      i === 0 ? "phase-done" : i === 1 ? "phase-active" : "phase-upcoming"
                    }`}
                  >
                    {i === 0 ? "✓" : i + 1}
                  </div>
                  <span className={`text-[10px] font-body ${i === 1 ? "text-gold font-semibold" : "text-muted-foreground"}`}>
                    {phase}
                  </span>
                </div>
                {i < phases.length - 1 && (
                  <div className={`flex-1 h-px mx-2 ${i < 1 ? "bg-accent-muted" : "bg-border"}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Auction info */}
        <div className="flex items-center gap-3 card-glass p-4">
          <img src={auction.image} alt={auction.title} className="w-12 h-12 rounded-lg object-cover" />
          <div>
            <p className="font-heading font-semibold text-foreground">{auction.title}</p>
            <p className="font-body text-xs text-muted-foreground">Floor: {auction.floorPrice} STRK</p>
          </div>
          <div className="ml-auto text-right">
            <p className="font-heading font-bold text-gold text-lg">{auction.commitments}</p>
            <p className="font-body text-xs text-muted-foreground">commitments</p>
          </div>
        </div>

        {submitted ? (
          <div className="card-glass p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-gold mx-auto flex items-center justify-center gold-glow">
              <Lock size={28} className="text-accent-foreground" />
            </div>
            <h2 className="font-heading text-xl font-bold text-foreground">Commitment Submitted!</h2>
            <p className="font-body text-sm text-muted-foreground">
              Your sealed bid has been committed on-chain. Remember your secret phrase to reveal later.
            </p>
            <div className="p-3 bg-muted rounded-xl border border-border text-left">
              <p className="font-body text-xs text-muted-foreground mb-1">Your commitment hash:</p>
              <p className="font-body text-xs text-gold break-all">{hash}</p>
            </div>
            <button
              onClick={() => navigate(`/auction/${auction.id}`)}
              className="w-full py-3 border border-border rounded-xl font-heading font-semibold text-foreground hover:border-gold/50 transition-colors"
            >
              Back to Auction
            </button>
          </div>
        ) : (
          <div className={`card-glass p-6 space-y-5 ${!isActive ? "opacity-60 pointer-events-none" : ""}`}>
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-foreground text-lg">Submit Commitment</h2>
              {!isActive && (
                <span className="text-xs font-body text-muted-foreground bg-muted px-2 py-1 rounded-lg">
                  Phase Closed
                </span>
              )}
            </div>

            {/* Bid Amount */}
            <div className="space-y-1.5">
              <label className="font-heading text-sm font-semibold text-foreground">Bid Amount (STRK)</label>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0.00"
                  value={bidAmount}
                  onChange={(e) => { setBidAmount(e.target.value); setHash(""); }}
                  className={`w-full bg-muted border rounded-xl px-4 py-3 pr-16 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors ${errors.bid ? "border-destructive" : "border-border"}`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-heading text-sm font-semibold text-gold">STRK</span>
              </div>
              {errors.bid && <p className="text-xs text-destructive font-body">{errors.bid}</p>}
            </div>

            {/* Secret Phrase */}
            <div className="space-y-1.5">
              <label className="font-heading text-sm font-semibold text-foreground flex items-center gap-2">
                Secret Phrase
                <Info size={13} className="text-muted-foreground" />
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter a memorable secret phrase..."
                  value={secret}
                  onChange={(e) => { setSecret(e.target.value); setHash(""); }}
                  className={`w-full bg-muted border rounded-xl px-4 py-3 pr-12 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors ${errors.secret ? "border-destructive" : "border-border"}`}
                />
                <Lock size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              </div>
              {errors.secret && <p className="text-xs text-destructive font-body">{errors.secret}</p>}
            </div>

            {/* Generate Hash */}
            <button
              onClick={generateHash}
              disabled={!bidAmount || !secret}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold text-gold font-heading text-sm font-semibold hover:bg-accent/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Hash size={15} />
              Generate Hash
              <RefreshCw size={13} className="ml-auto text-muted-foreground" />
            </button>

            {/* Hash Display */}
            {hash && (
              <div className="p-4 rounded-xl border border-accent-muted bg-accent/5 space-y-2 animate-fade-in">
                <p className="font-heading text-xs font-semibold text-gold uppercase tracking-wider">Commitment Hash</p>
                <p className="font-body text-xs text-foreground break-all leading-relaxed">{hash}</p>
              </div>
            )}

            {/* Helper badges */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Shield, label: "Privacy First" },
                { icon: Lock, label: "Funds Locked" },
                { icon: Hash, label: "History Sealed" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 p-3 bg-muted rounded-xl border border-border">
                  <Icon size={16} className="text-gold" />
                  <span className="font-body text-[10px] text-muted-foreground text-center">{label}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-4 bg-gradient-gold rounded-xl font-heading font-bold text-accent-foreground text-base gold-glow hover:opacity-90 transition-all duration-200 animate-gold-pulse"
            >
              Submit Commitment
            </button>
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default CommitPhase;
