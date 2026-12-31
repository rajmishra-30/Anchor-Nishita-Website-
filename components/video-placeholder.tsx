import Image from "next/image";
import { Play } from "lucide-react";

export function VideoPlaceholder({ title, image, videoUrl = "" }: { title: string; image: string; videoUrl?: string }) {
  if (videoUrl) {
    return (
      <div className="video-placeholder">
        <video controls preload="none" poster={image} aria-label={title}>
          <source src={videoUrl} />
          Your browser does not support the video element.
        </video>
        <span className="video-label">{title}</span>
      </div>
    );
  }

  return (
    <div className="video-placeholder" role="img" aria-label={`${title} video placeholder`}>
      <Image src={image} alt="" fill sizes="(max-width: 760px) 88vw, 55vw" />
      <span className="play-circle" aria-hidden="true"><Play size={17} fill="currentColor" /></span>
      <span className="video-label">{title} · Video placeholder</span>
    </div>
  );
}
