import { Mic2 } from "lucide-react";

export function IntroLoader() {
  return (
    <div className="intro-loader" role="status" aria-label="Welcome to Nitisha's website">
      <div className="intro-loader-mark"><Mic2 size={27} strokeWidth={1.2} /></div>
      <div className="intro-loader-name">NITISHA</div>
      <div className="intro-loader-line"><span /></div>
      <div className="intro-loader-caption">THE ART OF HOSTING</div>
    </div>
  );
}