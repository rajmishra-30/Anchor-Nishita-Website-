import { Mic2 } from "lucide-react";

export function IntroLoader() {
  return (
    <div className="intro-loader" role="status" aria-label="Welcome to Nishita's website">
      <div className="intro-loader-mark"><Mic2 size={27} strokeWidth={1.2} /></div>
      <div className="intro-loader-name">Nishita</div>
      <div className="intro-loader-line"><span /></div>
      <div className="intro-loader-caption">THE ART OF HOSTING</div>
    </div>
  );
}