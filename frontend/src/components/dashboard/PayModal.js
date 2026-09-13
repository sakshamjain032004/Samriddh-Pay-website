import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Loader2, QrCode } from "lucide-react";
import { inr } from "@/lib/api";

// Payment / collection modal. Simulates a payment (mock) and returns the created txn.
export function PayModal({ open, onOpenChange, role, onComplete }) {
  const isFarmer = role === "farmer";
  const [party, setParty] = useState("");
  const [amount, setAmount] = useState("");
  const [stage, setStage] = useState("form"); // form | processing | done
  const accent = isFarmer ? "green" : "indigo";

  const reset = () => { setParty(""); setAmount(""); setStage("form"); };
  const close = (v) => { if (!v) reset(); onOpenChange(v); };

  const submit = async (e) => {
    e.preventDefault();
    setStage("processing");
    // simulate processing then callback (which performs the real mock API call)
    setTimeout(async () => {
      const ok = await onComplete({ party, amount: parseFloat(amount) });
      setStage(ok ? "done" : "form");
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-md" data-testid="pay-modal">
        <DialogHeader>
          <DialogTitle className="font-display">{isFarmer ? "Make a Payment" : "Collect Payment"}</DialogTitle>
        </DialogHeader>

        {stage === "form" && (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label htmlFor="pay-party">{isFarmer ? "Pay to (Merchant)" : "Collect from (Customer)"}</Label>
              <Input id="pay-party" required value={party} onChange={(e) => setParty(e.target.value)} className="mt-1.5" placeholder={isFarmer ? "Merchant name" : "Customer name"} data-testid="pay-party" />
            </div>
            <div>
              <Label htmlFor="pay-amount">Amount (₹)</Label>
              <Input id="pay-amount" type="number" min="1" required value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1.5" placeholder="0" data-testid="pay-amount" />
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
              <QrCode className="h-4 w-4" /> Payments are simulated in this demo build — no real money moves.
            </div>
            <Button type="submit" className={`w-full text-white ${isFarmer ? "bg-green-600 hover:bg-green-700" : "bg-indigo-600 hover:bg-indigo-700"}`} data-testid="pay-submit">
              {isFarmer ? "Pay Now" : "Request Collection"}
            </Button>
          </form>
        )}

        {stage === "processing" && (
          <div className="flex flex-col items-center py-8">
            <Loader2 className={`h-10 w-10 animate-spin ${isFarmer ? "text-green-600" : "text-indigo-600"}`} />
            <p className="mt-4 text-sm text-slate-500">Processing {inr(amount)}…</p>
          </div>
        )}

        {stage === "done" && (
          <div className="flex flex-col items-center py-6 text-center" data-testid="pay-success">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100"><CheckCircle2 className="h-9 w-9 text-green-600" /></span>
            <p className="mt-4 text-sm font-medium text-slate-500">{isFarmer ? "Payment Successful" : "Collection Recorded"}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">{inr(amount)}</p>
            <p className="mt-1 text-xs text-slate-400">{isFarmer ? "Paid to" : "From"} {party}</p>
            <Button onClick={() => close(false)} className="mt-5 w-full bg-slate-900 text-white hover:bg-slate-800" data-testid="pay-done">Done</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
