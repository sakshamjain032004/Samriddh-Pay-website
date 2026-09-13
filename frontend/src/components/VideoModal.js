import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Play, X, MonitorPlay } from "lucide-react";
import { DEMO_VIDEO_URL } from "@/config";

// Returns { type: 'mp4' | 'embed', url } or null.
function resolveVideo(raw) {
  if (!raw) return null;
  const url = raw.trim();
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { type: "embed", url: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { type: "embed", url: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
  return { type: "mp4", url };
}

// Demo-video modal. Reads DEMO_VIDEO_URL from config unless a `src` prop is passed.
// Falls back to a polished placeholder when no URL is configured.
export function VideoModal({ open, onOpenChange, src }) {
  const [playing, setPlaying] = useState(false);
  const video = resolveVideo(src || DEMO_VIDEO_URL);

  return (
    <Dialog open={open} onOpenChange={(v) => { setPlaying(false); onOpenChange(v); }}>
      <DialogContent
        className="max-w-3xl overflow-hidden border-0 bg-slate-950 p-0 sm:rounded-2xl"
        data-testid="video-modal"
      >
        <DialogTitle className="sr-only">Samriddh Pay Product Demo</DialogTitle>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <MonitorPlay className="h-4 w-4 text-indigo-400" /> Samriddh Pay — Product Demo
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            data-testid="video-modal-close"
            aria-label="Close demo video"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full">
          {video && playing ? (
            video.type === "embed" ? (
              <iframe
                src={video.url}
                title="Samriddh Pay Product Demo"
                className="h-full w-full bg-black"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={video.url} controls autoPlay className="h-full w-full bg-black" />
            )
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.35),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(22,163,74,0.25),transparent_50%)]">
              <button
                onClick={() => setPlaying(true)}
                className="group flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-2xl transition-transform hover:scale-105"
                data-testid="video-play-button"
                aria-label="Play product demo"
              >
                <Play className="ml-1 h-8 w-8 fill-indigo-600 text-indigo-600" />
              </button>
              <p className="mt-6 max-w-md px-6 text-center text-sm text-slate-300">
                A guided walkthrough of the Samriddh Pay farmer and merchant experience.
              </p>
              {!video && (
                <span className="mt-3 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                  Demo video placeholder — final footage coming soon
                </span>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
