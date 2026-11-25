import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import QRCodeSVG from "@/components/common/QRCodeSVG";
import {
  Smartphone,
  QrCode,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Layers,
  HelpCircle,
} from "lucide-react";
import { toast } from "sonner";
import { getAbsoluteAssetUrl } from "@/lib/arCapabilities";

export default function ARScannerModal({
  isOpen,
  onClose,
  model,
  arPageUrl,
}) {
  const [copied, setCopied] = useState(false);

  const fullUrl = arPageUrl ? getAbsoluteAssetUrl(arPageUrl) : (typeof window !== "undefined" ? window.location.href : "");

  const handleCopyLink = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      toast.success("AR link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose?.()}>
      <DialogContent className="max-w-md p-6 bg-card border-border/80 shadow-2xl rounded-2xl">
        <DialogHeader className="text-center sm:text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center mb-1">
            <QrCode className="w-6 h-6" />
          </div>
          <DialogTitle className="text-xl font-bold tracking-tight text-foreground">
            Scan to View in Tabletop AR
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Point your mobile phone or tablet camera at the QR code below to project{" "}
            <span className="font-semibold text-foreground">{model?.name || "this 3D model"}</span> directly onto your desk.
          </DialogDescription>
        </DialogHeader>

        {/* QR Code Container */}
        <div className="flex flex-col items-center justify-center p-5 my-2 bg-slate-950/5 dark:bg-white/5 rounded-2xl border border-border/60">
          <div className="p-3 bg-white rounded-xl shadow-md border border-slate-200">
            <QRCodeSVG value={fullUrl} size={190} />
          </div>
        </div>

        {/* Action Link */}
        <div className="flex items-center gap-2 pt-1">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            className="flex-1 text-xs gap-1.5 h-9"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied Link" : "Copy Mobile Link"}
          </Button>

          <Button
            size="sm"
            onClick={() => {
              window.open(fullUrl, "_blank");
            }}
            className="flex-1 text-xs gap-1.5 h-9"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Test Link Here
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

