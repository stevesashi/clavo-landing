"use client";

import Link from "next/link";
import BeachScrollBackground from "@/components/cinematic/BeachScrollBackground";

const LAST_UPDATED = "May 10, 2026";

const SECTIONS = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    content: [
      {
        subtitle: "Information you provide directly",
        body: "When you book a demo, request early access, or contact us, we collect your full name, work email address, company name, team size, and hiring volume. You may also voluntarily share details about your hiring challenges or current recruitment setup.",
      },
      {
        subtitle: "Recruitment and candidate data (platform users)",
        body: "When employers and recruiters use the Clavo AI platform, the following types of data may be uploaded, generated, or processed:",
        list: [
          "CVs and resumes",
          "Candidate profiles including work history, education, and skills",
          "Interview responses and recordings",
          "Recruiter notes and annotations",
          "AI-generated reports and candidate summaries",
          "Candidate scores and match scores",
          "Hiring workflow data and pipeline stages",
          "Nationalization and compliance-related inputs where applicable",
        ],
      },
      {
        subtitle: "Usage and analytics data",
        body: "We may collect usage and analytics data such as pages visited, time spent, referral sources, browser type, device information, approximate location, and interaction events. This data is used to improve our platform and user experience.",
      },
    ],
  },
  {
    id: "employer-responsibilities",
    title: "2. Employer Responsibilities",
    content: [
      {
        body: "Employers and recruiters who upload or process candidate data through Clavo AI are responsible for ensuring they have the required rights, permissions, notices, or lawful basis to provide that data to Clavo AI. This includes obtaining any necessary consent from candidates, complying with applicable data protection laws in their jurisdiction, and ensuring that candidate data shared with Clavo AI is used only for lawful recruitment purposes.",
      },
      {
        body: "Clavo AI acts as a data processor on behalf of employer accounts in relation to candidate data. Employers are the data controllers for the candidate information they submit and are responsible for responding to candidate data rights requests relating to their recruitment activities.",
      },
    ],
  },
  {
    id: "ai-assisted-processing",
    title: "3. AI-Assisted Processing",
    content: [
      {
        body: "Clavo AI uses artificial intelligence to support hiring workflows. AI-assisted features on the platform include:",
        list: [
          "CV screening and candidate shortlisting",
          "Candidate ranking and match scoring",
          "AI-assisted interviews and response analysis",
          "Automated note generation",
          "Candidate and hiring report generation",
          "Hiring insights and recommendations",
          "Nationalization and compliance insights",
        ],
      },
      {
        body: "AI outputs are intended to support human decision-making and should not be the sole basis for final hiring decisions. Recruiters and hiring managers retain full responsibility for all decisions made using the platform.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "4. How We Use Your Information",
    content: [
      {
        body: "We use the information we collect for the following purposes:",
        list: [
          "To schedule and deliver personalised product demos",
          "To onboard early access customers and send relevant updates",
          "To operate, maintain, and improve the Clavo AI platform",
          "To process and analyse recruitment and candidate data on behalf of employer accounts",
          "To communicate about product features, releases, and offers you have opted into",
          "To analyse usage patterns and continuously improve Clavo AI",
          "To respond to support requests and enquiries",
          "To comply with applicable legal obligations",
        ],
      },
      {
        body: "We will never use your information to send unsolicited marketing communications unrelated to Clavo AI. You may opt out of communications at any time.",
      },
    ],
  },
  {
    id: "data-sharing",
    title: "5. Data Sharing",
    content: [
      {
        body: "Clavo AI does not sell, rent, or trade your personal data to third parties — ever.",
      },
      {
        subtitle: "Service providers",
        body: "We work with trusted third-party service providers to operate the platform. These may include providers in the following categories:",
        list: [
          "Cloud hosting and database providers",
          "File and document storage providers",
          "AI infrastructure and model providers",
          "Email and communication providers",
          "Analytics and monitoring tools",
          "Calendar and demo booking tools",
          "Payment and billing providers",
        ],
      },
      {
        body: "All service providers are contractually obligated to handle your data only as instructed by us and in accordance with applicable privacy laws. They are not permitted to use your data for their own purposes.",
      },
      {
        subtitle: "Legal requirements",
        body: "We may disclose your information if required to do so by law or in response to valid legal requests from public authorities.",
      },
    ],
  },
  {
    id: "international-data-processing",
    title: "6. International Data Processing",
    content: [
      {
        body: "Clavo AI is a global platform and our infrastructure relies on service providers that may operate in different countries. As a result, your data may be transferred to, stored in, or processed in countries outside your location, including countries that may have different data protection standards than your own.",
      },
      {
        body: "Where such transfers occur, Clavo AI takes steps to ensure appropriate safeguards are in place — such as data processing agreements, standard contractual clauses, or reliance on providers that operate under recognised compliance frameworks. We only work with providers that we consider to meet appropriate data protection standards.",
      },
    ],
  },
  {
    id: "data-security",
    title: "7. Data Security",
    content: [
      {
        body: "We apply a range of technical and operational safeguards to protect your data, including:",
        list: [
          "Encrypted data transmission (TLS/HTTPS)",
          "Role-based access controls limiting who can access data",
          "Private storage with restricted public access where appropriate",
          "Access logging and monitoring",
          "Operational security practices for our team",
        ],
      },
      {
        body: "While we take these obligations seriously, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security, and we encourage you to contact us immediately at privacy@clavo-ai.com if you have any concerns about the security of your data.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "8. Data Retention",
    content: [
      {
        body: "We retain data for different periods depending on the type and context:",
        list: [
          "Website and demo enquiry data — retained as needed for communication and follow-up, then deleted or anonymised",
          "Employer workspace data — retained while the account is active and for a reasonable period after account closure",
          "Candidate data — retained in accordance with employer instructions, account settings, or applicable legal requirements",
        ],
      },
      {
        body: "If you request deletion of your data, we will action this within 30 days, except where retention is required for legal, regulatory, or legitimate business reasons.",
      },
    ],
  },
  {
    id: "children",
    title: "9. Children and Minors",
    content: [
      {
        body: "Clavo AI is a professional recruitment platform intended for use by employers, HR teams, and adult job candidates. The platform is not intended for children or individuals below legal working age, and we do not knowingly collect personal data from minors.",
      },
      {
        body: "If you believe we have inadvertently received data relating to a minor, please contact us at privacy@clavo-ai.com and we will take prompt steps to delete it.",
      },
    ],
  },
  {
    id: "user-rights",
    title: "10. Your Rights",
    content: [
      {
        body: "Depending on your location, you may have the following rights regarding your personal data:",
        list: [
          "Access — request a copy of the data we hold about you",
          "Correction — request that inaccurate data be updated",
          "Deletion — request that your data be deleted",
          "Objection — object to how we process your data",
          "Portability — request your data in a structured, machine-readable format",
        ],
      },
      {
        body: "To exercise any of these rights, please contact us at privacy@clavo-ai.com. We will respond within 30 days.",
      },
    ],
  },
  {
    id: "cookies",
    title: "11. Cookies & Tracking",
    content: [
      {
        body: "Clavo AI uses cookies and similar tracking technologies to improve your browsing experience and understand how our website is used. These include:",
        list: [
          "Essential cookies — required for the website to function correctly",
          "Analytics cookies — help us understand traffic patterns and page performance",
        ],
      },
      {
        body: "You can control or disable cookies through your browser settings. Disabling cookies may affect certain features of the website.",
      },
    ],
  },
  {
    id: "contact",
    title: "12. Contact Us",
    content: [
      {
        body: "If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your data, please contact us:",
        contact: {
          name: "Clavo AI — Privacy Team",
          email: "privacy@clavo-ai.com",
          note: "We aim to respond to all privacy-related enquiries within 5 business days.",
        },
      },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen" style={{ background: "#00060f" }}>

      <BeachScrollBackground />

      {/* Top border */}
      <span aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-10 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.40) 35%, rgba(139,92,246,0.35) 65%, transparent)" }} />

      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-32 pt-28">

        {/* Header */}
        <div className="mb-14 border-b border-white/[0.07] pb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-purple-400/55">Legal</p>
          <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-white/35">Last updated: {LAST_UPDATED}</p>
          <p className="mt-5 text-base leading-relaxed text-white/50">
            Clavo AI is committed to protecting your privacy. This policy explains what data we collect,
            how we use it, and the rights you have over your information. We keep this straightforward —
            no legalese where it can be avoided.
          </p>
        </div>

        {/* Table of contents */}
        <nav aria-label="Table of contents" className="mb-14 rounded-2xl border border-white/[0.06] p-6"
          style={{ background: "rgba(255,255,255,0.02)" }}>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/28">Contents</p>
          <ol className="flex flex-col gap-2">
            {SECTIONS.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`}
                  className="text-sm text-white/45 transition-colors duration-150 hover:text-purple-300/80">
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <div className="flex flex-col gap-12">
          {SECTIONS.map(({ id, title, content }) => (
            <section key={id} id={id} aria-labelledby={`heading-${id}`}>
              <h2 id={`heading-${id}`}
                className="mb-5 text-xl font-bold text-white sm:text-2xl">
                {title}
              </h2>
              <div className="flex flex-col gap-4">
                {content.map((block, i) => (
                  <div key={i}>
                    {"subtitle" in block && block.subtitle && (
                      <p className="mb-1.5 text-sm font-semibold text-purple-300/75">{block.subtitle}</p>
                    )}
                    {"body" in block && block.body && (
                      <p className="text-base leading-relaxed text-white/55">{block.body}</p>
                    )}
                    {"list" in block && block.list && (
                      <ul className="mt-3 flex flex-col gap-2">
                        {block.list.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400/50" aria-hidden="true" />
                            <span className="text-base leading-relaxed text-white/55">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {"contact" in block && block.contact && (
                      <div className="mt-4 rounded-xl border border-white/[0.07] p-5"
                        style={{ background: "rgba(255,255,255,0.025)" }}>
                        <p className="text-sm font-semibold text-white/70">{block.contact.name}</p>
                        <a href={`mailto:${block.contact.email}`}
                          className="mt-1 block text-sm text-purple-300/80 hover:text-purple-300 transition-colors">
                          {block.contact.email}
                        </a>
                        <p className="mt-3 text-sm text-white/35">{block.contact.note}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-16 border-t border-white/[0.06] pt-8 text-center">
          <p className="text-sm text-white/25">
            This policy applies to all Clavo AI products and services. &nbsp;·&nbsp;{" "}
            <Link href="/" className="text-white/35 hover:text-white/55 transition-colors">
              Back to home
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
