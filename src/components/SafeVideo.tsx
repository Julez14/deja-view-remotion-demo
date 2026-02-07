import React, { useEffect, useState } from "react";
import { Video, type VideoProps } from "@remotion/media";
import { continueRender, delayRender, staticFile } from "remotion";
import { VideoPlaceholder } from "./VideoPlaceholder";

export const SafeVideo: React.FC<SafeVideoProps> = ({ 
  src, 
  placeholderWidth,
  placeholderHeight,
  ...props 
}) => {
  const [status, setStatus] = useState<"checking" | "ok" | "missing" | "error">(
    "checking",
  );

  const [handle] = useState(() => delayRender(`Checking video ${src}`));

  const filename = src.split("/").pop() || src;
  const url = staticFile(src);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        // Prefer HEAD (fast). If not supported, fall back to a tiny GET.
        let res = await fetch(url, { method: "HEAD" });
        if (res.status === 405 || res.status === 501) {
          res = await fetch(url, {
            method: "GET",
            headers: { Range: "bytes=0-0" },
          });
        }

        if (cancelled) return;
        setStatus(res.ok ? "ok" : "missing");
      } catch {
        if (cancelled) return;
        setStatus("missing");
      } finally {
        if (!cancelled) {
          continueRender(handle);
        }
      }
    };

    run();

    return () => {
      cancelled = true;
      continueRender(handle);
    };
  }, [handle, url]);

  if (status !== "ok") {
    return (
      <VideoPlaceholder
        filename={filename}
        width={placeholderWidth}
        height={placeholderHeight}
      />
    );
  }

  return (
    <Video
      {...props}
      src={url}
      onError={() => {
        // Prevent Remotion from throwing a fatal playback error.
        // We re-render a placeholder on the next tick.
        setStatus("error");
        return "fallback";
      }}
    />
  );
};

type SafeVideoProps = Omit<VideoProps, "src"> & {
  /** Path under `public/`, e.g. `assets/pinterest.mp4` */
  src: string;
  placeholderWidth?: number | string;
  placeholderHeight?: number | string;
};
