import type { CSSProperties } from "react";
import { Download } from "akar-icons";
import { cvPath } from "../lib/site";
import Portrait from "./Portrait";
import Adaptability from "./icon/Adaptability";
import Collaboration from "./icon/Collaboration";
import Leadership from "./icon/Leadership";
import Negotiation from "./icon/Negotiation";
import ProblemSolving from "./icon/ProblemSolving";
import ClientCare from "./icon/ClientCare";

const skills = [
  { icon: Adaptability, percent: 100, title: "Adaptability" },
  { icon: Collaboration, percent: 90, title: "Collaboration" },
  { icon: Leadership, percent: 90, title: "Leadership" },
  { icon: Negotiation, percent: 100, title: "Negotiation" },
  { icon: ProblemSolving, percent: 90, title: "Problem-solving" },
  { icon: ClientCare, percent: 90, title: "Client Care" },
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="flex w-full flex-col items-center bg-primary pb-4">
      <div data-reveal className="px-6 pt-20 text-center">
        <h2 id="about-heading" className="py-4 text-2xl font-bold text-white">About Me</h2>
        <p className="font-semibold text-gray-400">Experienced Financial Adviser</p>
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 pb-8 md:flex-row md:gap-10 md:pt-5 lg:gap-16">
        <Portrait className="w-full max-w-95 md:w-94.5 md:shrink-0" />

        <div data-reveal className="flex flex-col gap-y-4 pt-8 font-semibold text-gray-400 md:pt-0">
          <p>
            Misagh Khateri is a finance and banking professional based in San Francisco. Currently an Associate Banker at JPMorgan Chase, he specializes in personalized financial solutions, customer service, and digital banking tools.
          </p>
          <p>
            Previously, Misagh managed sales for AT&amp;T and co-founded HighPeak Academy in Iran, where he led market analysis courses and strategic growth initiatives. With a background in accounting and certifications in financial analysis, he brings expertise in market strategy, budgeting, and client management.
          </p>
          <a
            href={cvPath}
            download
            className="mt-3 inline-flex items-center gap-2 self-center rounded-lg border-2 border-gray-400 px-5 py-2 text-sm transition duration-300 motion-safe:hover:scale-105 hover:border-gray-300 hover:text-gray-300 md:self-start"
          >
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
        </div>
      </div>

      <ul className="mx-auto grid w-full max-w-5xl grid-cols-2 justify-items-center gap-4 px-4 py-6 text-center sm:w-auto sm:gap-8 md:grid-cols-4 md:px-6 md:py-12 lg:grid-cols-5 lg:py-6">
        {skills.map(({ icon: Icon, percent, title }) => (
          <li key={title} data-reveal className="flex min-w-0 flex-col items-center gap-4">
            <div
              className="skill-ring grid size-28 max-w-full place-items-center rounded-full p-3 text-gray-300 min-[360px]:size-32.5"
              style={{ "--skill-percent": `${percent}%` } as CSSProperties}
              aria-hidden="true"
            >
              <div className="grid size-full place-items-center rounded-full bg-primary"><Icon /></div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold text-white md:text-2xl">{percent}%</p>
              <p className="text-lg font-semibold text-gray-400 md:text-xl">{title}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
