import { cvPath } from "../lib/site";
import Portrait from "./Portrait";
import SocialLinks from "./SocialLinks";

const experience = [
  { label: "Trading", years: "10+ Years" },
  { label: "Sell", years: "8+ Years" },
  { label: "Accounting", years: "5+ Years" },
];

const actionClass =
  "rounded-lg border-2 border-gray-400 px-4 py-2 text-sm font-semibold text-gray-300 transition duration-300 motion-safe:hover:scale-105 hover:border-white hover:text-white sm:px-6 md:py-1.5";

export default function HomePart() {
  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="home-heading"
      className="flex w-full flex-col items-center justify-center bg-linear-to-b/srgb from-primary via-gray-600 to-primary px-3 pt-40 pb-40 md:flex-row md:pt-36 md:pb-10 lg:pt-32"
    >
      <div className="flex min-w-0 max-w-full flex-col items-center text-center md:items-start md:text-left">
        <p className="pt-4 pb-3 text-sm font-semibold text-gray-400 lg:text-xl">
          Hi I am
        </p>
        <h1 id="home-heading" className="pb-5 font-bold">
          <span className="block pb-7 font-signature text-3xl font-normal text-gray-400 lg:text-4xl">Misagh Khateri</span>{" "}
          <span className="block text-4xl text-white lg:text-6xl">Financial Adviser</span>
        </h1>

        <div className="py-3 md:pb-7.5">
          <SocialLinks />
        </div>

        <div className="flex flex-wrap justify-center gap-2 pt-5 pb-12 md:justify-start">
          <a href="#contact" className={`${actionClass} capitalize`}>contact me</a>
          <a href={cvPath} download className={actionClass}>Download CV</a>
        </div>

        <ul className="flex min-h-24 w-full max-w-90 items-center justify-center rounded-lg bg-neutral-700 px-1 text-center sm:px-3 md:h-25 md:w-90">
          {experience.map(({ label, years }) => (
            <li key={label} className="flex flex-1 flex-col gap-y-1 px-1 [&+li]:border-l-2 [&+li]:border-gray-300">
              <span className="text-lg font-bold whitespace-nowrap text-white sm:text-xl">{years}</span>
              <span className="text-sm font-semibold text-gray-300 md:text-lg">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <Portrait className="hidden w-94.5 shrink-0 md:block lg:pl-5" desktopOnly />
    </section>
  );
}
