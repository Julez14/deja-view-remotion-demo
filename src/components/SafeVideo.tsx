import React from "react";
import { OffthreadVideo, staticFile } from "remotion";
import { VideoPlaceholder } from "./VideoPlaceholder";

export const SafeVideo: React.FC<SafeVideoProps> = ({ 
  src, 
  placeholderWidth,
  placeholderHeight,
  ...props 
}) => {
  const filename = src.split("/").pop() || src;
  const url = staticFile(src);

  return (
    <VideoErrorBoundary
      fallback={
        <VideoPlaceholder
          filename={filename}
          width={placeholderWidth}
          height={placeholderHeight}
        />
      }
    >
      {/* OffthreadVideo avoids HTML5 playback stutter/flicker and is frame-perfect. */}
      <OffthreadVideo {...props} src={url} />
    </VideoErrorBoundary>
  );
};

type SafeVideoProps = Omit<React.ComponentProps<typeof OffthreadVideo>, "src"> & {
  /** Path under `public/`, e.g. `assets/pinterest.mp4` */
  src: string;
  placeholderWidth?: number | string;
  placeholderHeight?: number | string;
};

class VideoErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Intentionally swallow to show fallback.
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
