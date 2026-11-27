import { LinkOut } from "akar-icons"
import JPIcon from "../assets/jpmorgan-chase.webp"
import JPIcon2x from "../assets/jpmorgan-chase-2x.webp"
import ATTIcon from "../assets/att.webp"
import ATTIcon2x from "../assets/att-2x.webp"

function Portfolio() {

  const works = [
    {
      id: 1,
      image: { standard: JPIcon, retina: JPIcon2x, alt: "JPMorgan Chase logo", className: "w-24 sm:w-42.5" },
      title: 'Associate Banker',
      location: 'J.P. Morgan Chase, San Francisco, CA',
      year: 'September 2024 – PRESENT',
      description: "Provides tailored financial solutions by engaging clients in meaningful conversations about their banking needs. Supports branch operations by assisting with teller transactions, including deposits, withdrawals, and payments, ensuring accuracy and efficiency. Proactively educates customers on digital banking tools to enhance their banking experience and streamline account management.  Collaborates with the banking team to identify and refer opportunities for personal and business financial growth.  Ensures compliance with regulatory requirements and internal policies, maintaining a secure and professional environment. Delivers exceptional service by addressing customer inquiries and resolving issues promptly, fostering trust and satisfaction."
    },
    {
      id: 2,
      image: { standard: ATTIcon, retina: ATTIcon2x, alt: "AT&T logo", className: "w-7.5" },
      title: 'Territory Sales Manager',
      location: 'Envision Bay Consulting – AT&T, San Francisco, CA',
      year: 'July 2024 – September 2024',
      description: "Lead business-to-business sales pitching of AT&T products (phone lines, internet air and fiber, and Direct TV) for regional AT&T sales campaign Processing various orders using SARA+ order processing system Individualized calculation of plans and service costs for each customer including promo eligibility Building client relationships and establishing trust with customers using multiple sales methods and showcasing credibility of knowledge of the products Resolving customer questions and concerns efficiently."
    },
    {
      id: 3,
      title: 'Co-Founder, Financial and Investment Manager, Lecturer',
      location: 'HighPeak Academy, Isfahan, Iran',
      year: 'January 2020 – January 2024',
      description: "Led private and public technical and fundamental market analysis courses for over 60 students. Established and led a dynamic executive team, driving strategic growth initiatives.  Engineered online marketing campaigns and optimized company website, resulting in increased student enrollment. Oversaw a multifaceted team of six professionals, coordinating activities and ensuring seamless operations. Managed financial transactions, including AR, AP, and payroll processing using Parsian Accounting software. Achieved an average of 20% gain monthly in a brokerage account, crafting tailored investment portfolios for clients. Spearheaded strategic business planning and negotiations with the parent company, fostering sustainable partnerships and revenue growth.",
      site: 'https://highpeak.company/'
    },
  ]

  return (
    <section id="portfolio" tabIndex={-1} aria-labelledby="portfolio-heading" className="flex w-full flex-col items-center bg-primary pt-16 pb-6">
      <h2 id="portfolio-heading" data-reveal className="pt-5 pb-9 text-2xl font-bold text-white">
        Experience
      </h2>

      <div className="flex w-full flex-col items-center gap-4 px-4 py-2 md:px-6">
        {works.map(({ id, site, title, image, location, year, description }) => (
          <article key={id} data-reveal className="flex w-full max-w-5xl flex-col gap-2 rounded-lg bg-neutral-800 p-5 motion-safe:transition-transform motion-safe:duration-300 lg:motion-safe:hover:scale-[1.02]">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-2xl font-bold text-white">{title}</h3>
              {image && (
                <picture className="shrink-0">
                  <source srcSet={`${image.standard.src} 1x, ${image.retina.src} 2x`} />
                  <img
                    src={image.standard.src}
                    width={image.standard.width}
                    height={image.standard.height}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${image.className} h-auto`}
                  />
                </picture>
              )}
            </div>
            <p className="text-xl font-semibold text-gray-400">{location}</p>
            <p className="text-xl font-semibold text-gray-400">{year}</p>
            <p className="text-gray-400">{description}</p>

            {site && (
              <a
                href={site}
                target="_blank"
                rel="noreferrer"
                aria-label="HighPeak Academy website"
                className="inline-flex min-h-9 items-center gap-1 self-start rounded-full px-2 text-sm font-semibold text-gray-400 transition-colors hover:bg-neutral-700 hover:text-gray-300"
              >
                Website
                <LinkOut size={16} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Portfolio
