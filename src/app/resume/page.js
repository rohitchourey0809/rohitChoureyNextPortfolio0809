"use client";

import Link from "next/link";
import { FaArrowLeft, FaPrint, FaExternalLinkAlt } from "react-icons/fa";

const DRIVE_LINK =
  "https://drive.google.com/drive/folders/1ZHSPndp_fxwurkL9sL87q8Qqop3lWUF6?usp=drive_link";

export default function ResumePage() {
  const handlePrint = () => {
    const prevTitle = document.title;
    document.title = "Rohit_Chourey_Resume";
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] pt-24 pb-16 px-4 print:bg-white print:p-0 print:min-h-0">
      {/* Top Action Bar (Hidden when printing/saving PDF) */}
      <div className="max-w-[210mm] mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-gray-200 hover:bg-white/10 transition text-sm font-medium"
        >
          <FaArrowLeft className="text-xs" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={DRIVE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition text-sm font-medium"
          >
            <FaExternalLinkAlt className="text-xs" />
            Google Drive
          </a>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl theme-gradient-btn font-bold text-sm hover:scale-105 transition cursor-pointer"
            style={{ boxShadow: "0 0 20px var(--accent-glow)" }}
          >
            <FaPrint />
            Download / Save as PDF
          </button>
        </div>
      </div>

      {/* Helper Tip */}
      <p className="max-w-[210mm] mx-auto mb-4 text-xs text-gray-400 text-center print:hidden">
        Tip: Click <strong className="text-white">Download / Save as PDF</strong>, choose{" "}
        <strong className="text-white">Save as PDF</strong> as destination, and uncheck{" "}
        <strong className="text-white">Headers and footers</strong> for a crisp 1-page ATS resume.
      </p>

      {/* A4 Resume Sheet */}
      <article
        id="resume-sheet"
        className="max-w-[210mm] mx-auto bg-white text-[#1a1a1a] shadow-2xl rounded-lg px-9 py-8 print:shadow-none print:rounded-none print:max-w-none print:px-0 print:py-0"
        style={{
          fontFamily:
            'var(--font-geist-sans), "Inter", "Segoe UI", Arial, Helvetica, sans-serif',
        }}
      >
        {/* Header */}
        <header className="text-center border-b border-gray-300 pb-3 mb-4">
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#0f172a] leading-tight">
            ROHIT CHOUREY
          </h1>
          <p className="text-[13.5px] font-semibold text-[#1d4ed8] mt-0.5 tracking-wide">
            Full Stack Web Developer
          </p>
          <p className="text-[10px] text-[#475569] mt-1.5 leading-relaxed">
            <a href="mailto:tech.rohitchourey@gmail.com" className="hover:underline">
              tech.rohitchourey@gmail.com
            </a>{" "}
            |{" "}
            <a
              href="https://rohit-personal-react-port-folio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              rohit-personal-react-port-folio.vercel.app
            </a>{" "}
            |{" "}
            <a
              href="https://www.linkedin.com/in/rohit-chourey"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              linkedin.com/in/rohit-chourey
            </a>{" "}
            |{" "}
            <a
              href="https://github.com/rohitchourey0809"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              github.com/rohitchourey0809
            </a>
            <br />
            Itarsi, Madhya Pradesh | +91 9074052483
          </p>
        </header>

        {/* Professional Summary */}
        <section className="resume-section mb-3.5 bg-white">
          <h2 className="text-[11px] font-bold text-[#1d4ed8] uppercase tracking-[0.08em] border-b border-gray-300 pb-0.5 mb-1.5">
            Professional Summary
          </h2>
          <p className="text-[10.5px] leading-[1.42] text-[#1f2937]">
            Results-driven Full Stack Web Developer with 4+ years of experience building scalable,
            responsive, and production-ready web applications across travel, insurance, and
            enterprise domains. Proficient in React.js, Next.js, TypeScript, JavaScript, Redux,
            Node.js, and ASP.NET Core API integration, backed by hands-on experience with MongoDB,
            MySQL, PostgreSQL, and SQL Server. Known for clean component architecture, performance
            optimization, and reliable delivery in cross-functional Agile teams.
          </p>
        </section>

        {/* Core Skills */}
        <section className="resume-section mb-3.5 bg-white">
          <h2 className="text-[11px] font-bold text-[#1d4ed8] uppercase tracking-[0.08em] border-b border-gray-300 pb-0.5 mb-1.5">
            Core Skills
          </h2>
          <p className="text-[10.5px] leading-[1.42] text-[#1f2937]">
            <strong>Frontend:</strong> React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5,
            CSS3, Tailwind CSS, Material UI, Angular &nbsp;|&nbsp; <strong>State:</strong> Redux,
            Redux Toolkit, Context API, RxJS
            <br />
            <strong>Backend &amp; Databases:</strong> Node.js, Express.js, ASP.NET Core, C#, REST
            APIs, MongoDB, MySQL, PostgreSQL, SQL Server, Strapi CMS &nbsp;|&nbsp;{" "}
            <strong>Tools &amp; Practices:</strong> Git, GitHub, Agile / Scrum, Code Reviews
          </p>
        </section>

        {/* Work Experience */}
        <section className="resume-section mb-3.5 bg-white">
          <h2 className="text-[11px] font-bold text-[#1d4ed8] uppercase tracking-[0.08em] border-b border-gray-300 pb-0.5 mb-2">
            Work Experience
          </h2>

          {/* Job 1 */}
          <div className="mb-2.5">
            <div className="flex justify-between items-baseline">
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                Software Engineer <span className="font-normal text-gray-500">|</span> Aizen Algo Pvt. Ltd.
              </h3>
              <span className="text-[10.5px] font-semibold text-[#334155]">
                Jun 2026 – Present | Hyderabad
              </span>
            </div>
            <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10.5px] leading-[1.38] text-[#1f2937]">
              <li>
                Engineer responsive, modular web interfaces using React.js, TypeScript, HTML5, CSS3,
                and Tailwind CSS for enterprise workflows.
              </li>
              <li>
                Integrate RESTful APIs built with ASP.NET Core and C#, enabling reliable,
                end-to-end frontend-to-backend data synchronization.
              </li>
              <li>
                Enhance rendering efficiency and maintainability through reusable component design,
                performance tuning, and structured Agile code reviews.
              </li>
            </ul>
          </div>

          {/* Job 2 */}
          <div className="mb-2.5">
            <div className="flex justify-between items-baseline">
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                Software Engineer <span className="font-normal text-gray-500">|</span> Ziptrrip
              </h3>
              <span className="text-[10.5px] font-semibold text-[#334155]">
                Jun 2024 – May 2026 | Bengaluru
              </span>
            </div>
            <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10.5px] leading-[1.38] text-[#1f2937]">
              <li>
                Engineered core corporate travel booking modules for flights and hotels using
                React.js and Redux with seamless user flows.
              </li>
              <li>
                Delivered Multi-Traveller Selection, Hotel Booking, and Web Check-In features,
                streamlining end-to-end customer reservations.
              </li>
              <li>
                Built real-time inventory management views to display live seat/room availability
                and prevent booking conflicts.
              </li>
              <li>
                Partnered with backend and QA teams to integrate REST APIs and ship scalable,
                production-stable releases on schedule.
              </li>
            </ul>
          </div>

          {/* Job 3 */}
          <div className="mb-2.5">
            <div className="flex justify-between items-baseline">
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                Associate Software Engineer <span className="font-normal text-gray-500">|</span> Indus Net Technologies
              </h3>
              <span className="text-[10.5px] font-semibold text-[#334155]">
                Sep 2022 – Jun 2024 | Kolkata
              </span>
            </div>
            <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10.5px] leading-[1.38] text-[#1f2937]">
              <li>
                Built and maintained a library of reusable, responsive React components across
                customer-facing and internal insurance web portals.
              </li>
              <li>
                Managed complex client state efficiently using Redux, Context API, and React Hooks
                for predictable UI behavior.
              </li>
              <li>
                Implemented Next.js client-side and server-side routing to improve navigation speed
                and overall page performance.
              </li>
              <li>
                Supported SQL database design, queries, and API data integration to ensure accurate,
                efficient data storage and retrieval.
              </li>
              <li>
                Diagnosed and resolved production defects promptly to maintain high application
                reliability and smooth user experience.
              </li>
            </ul>
          </div>

          {/* Job 4 */}
          <div>
            <div className="flex justify-between items-baseline">
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                Audit Officer <span className="font-normal text-gray-500">|</span> Fusion Microfinance Pvt. Ltd.
              </h3>
              <span className="text-[10.5px] font-semibold text-[#334155]">
                Oct 2020 – Jan 2022 | Rajasthan
              </span>
            </div>
            <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10.5px] leading-[1.38] text-[#1f2937]">
              <li>
                Executed branch audits to verify adherence to operational policies and regulatory
                compliance standards.
              </li>
              <li>
                Authored structured audit reports highlighting process gaps and actionable
                corrective recommendations.
              </li>
              <li>
                Collaborated with branch teams to strengthen documentation accuracy and day-to-day
                operational efficiency.
              </li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className="resume-section mb-3.5 bg-white">
          <h2 className="text-[11px] font-bold text-[#1d4ed8] uppercase tracking-[0.08em] border-b border-gray-300 pb-0.5 mb-2">
            Projects
          </h2>

          <div className="space-y-2 text-[10.5px] leading-[1.38] text-[#1f2937]">
            <div>
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                QualZen – Aizen Algo Pvt. Ltd.
              </h3>
              <p>
                Built responsive enterprise web modules with React.js and .NET REST APIs, backed by
                MySQL and PostgreSQL for reliable operational data management.{" "}
                <span className="font-semibold text-[#334155]">
                  Tech: React.js, .NET, REST API, MySQL, PostgreSQL
                </span>
              </p>
            </div>

            <div>
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                Ziptrrip – Corporate Travel Platform
              </h3>
              <p>
                Delivered flight &amp; hotel booking, multi-traveller selection, web check-in, and
                real-time inventory management across corporate travel workflows.{" "}
                <span className="font-semibold text-[#334155]">
                  Tech: React.js, JavaScript, Redux, REST API, HTML5, CSS3
                </span>
              </p>
            </div>

            <div>
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                SBI General Customer Portal
              </h3>
              <p>
                Developed responsive insurance product journeys with end-to-end REST API
                integration and optimized Next.js navigation.{" "}
                <span className="font-semibold text-[#334155]">
                  Tech: React.js, Next.js, Redux, JavaScript, REST API, HTML5, CSS3
                </span>
              </p>
            </div>

            <div>
              <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                SBI General Rural Portal
              </h3>
              <p>
                Implemented agent registration, policy quote generation, commission tracking, and
                SQL Server-backed API workflows.{" "}
                <span className="font-semibold text-[#334155]">
                  Tech: React.js, Redux, REST API, SQL Server
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="resume-section mb-3.5 bg-white">
          <h2 className="text-[11px] font-bold text-[#1d4ed8] uppercase tracking-[0.08em] border-b border-gray-300 pb-0.5 mb-1.5">
            Education
          </h2>
          <div className="space-y-1 text-[10.5px] leading-[1.38] text-[#1f2937]">
            <div className="flex justify-between items-baseline">
              <p>
                <strong>Master of Business Administration (MBA)</strong> | Bhabha University, Bhopal
              </p>
              <span className="text-[10.5px] text-[#334155]">Jun 2018 – Jul 2020 | 65%</span>
            </div>
            <div className="flex justify-between items-baseline">
              <p>
                <strong>B.E. – Mechanical Engineering</strong> | RGPV University, Bhopal
              </p>
              <span className="text-[10.5px] text-[#334155]">2013 – 2017 | 7.9 CGPA</span>
            </div>
          </div>
        </section>

        {/* Certificates */}
        <section className="resume-section bg-white">
          <h2 className="text-[11px] font-bold text-[#1d4ed8] uppercase tracking-[0.08em] border-b border-gray-300 pb-0.5 mb-1.5">
            Certificates
          </h2>
          <p className="text-[10.5px] leading-[1.38] text-[#1f2937]">
            <strong>Full Stack Web Development</strong> – Masai School
          </p>
        </section>
      </article>
    </div>
  );
}
