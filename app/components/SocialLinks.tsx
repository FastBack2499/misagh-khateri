import { LinkedinBoxFill } from "akar-icons";
import { profiles } from "../lib/site";
import TradingView from "./icon/TradingView";

const linkClass =
  "flex size-10 items-center justify-center rounded-full border-2 border-gray-400 text-gray-400 transition duration-300 motion-safe:hover:scale-105 hover:border-gray-300 hover:text-gray-300";

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-x-3">
      <a href={profiles.linkedIn} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={linkClass}>
        <LinkedinBoxFill size={20} aria-hidden="true" />
      </a>
      <a href={profiles.tradingView} target="_blank" rel="noreferrer" aria-label="TradingView" className={linkClass}>
        <span aria-hidden="true"><TradingView /></span>
      </a>
    </div>
  );
}
