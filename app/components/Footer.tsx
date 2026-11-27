import { Envelope, Location, Phone } from "akar-icons";
import SocialLinks from "./SocialLinks";

const linkClass = "inline-flex min-h-9 max-w-full items-center gap-x-2 break-all text-[#959595] transition-colors duration-300 hover:text-[#ccc]";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center bg-[#242424] px-4">
      <p data-reveal className="py-8 font-signature text-2xl text-white md:text-3xl">
        <a href="#home">Misagh Khateri</a>
      </p>

      <SocialLinks />

      <div className="flex w-full flex-col flex-wrap items-center justify-center gap-5 pt-10 pb-7 sm:flex-row sm:gap-y-2">
        <a href="mailto:Misaghkhateri@gmail.com" className={linkClass}>
          <Envelope strokeWidth={2} size={20} className="shrink-0" aria-hidden="true" />
          <span className="font-semibold">Misaghkhateri@gmail.com</span>
        </a>
        <a href="tel:+16289467479" className={linkClass}>
          <Phone size={20} className="shrink-0" aria-hidden="true" />
          <span className="font-semibold">+1 628-946-7479</span>
        </a>
        <a href="https://maps.app.goo.gl/SFfS2v7e2HvpHVTaA" target="_blank" rel="noreferrer" className={linkClass}>
          <Location size={20} className="shrink-0" aria-hidden="true" />
          <span className="font-semibold">San Francisco, CA</span>
        </a>
      </div>

      <p className="w-full max-w-75 border-t-2 border-[#5b5b5b] py-3.5 text-center text-sm text-[#959595] md:max-w-125">
        Designed and Developed by{" "}
        <a href="https://github.com/FastBack2499" target="_blank" rel="noreferrer" className="font-bold transition-colors duration-300 hover:text-[#ccc]">
          Roham Esmaeili
        </a>
      </p>
    </footer>
  );
}
