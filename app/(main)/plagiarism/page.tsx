import type { Metadata } from "next";
import PolicyPage from "@/components/sections/PolicyPage";

export const metadata: Metadata = { title: "Plagiarism Policy" };

export default function PlagiarismPolicyPage() {
  return (
    <PolicyPage
      title="PLAGIARISM POLICY"
      accentWord="PLAGIARISM"
      lastUpdated="October 16, 2025"
      intro="Literati is committed to publishing original, authentic work. Plagiarism undermines the integrity of our platform and disrespects the creative effort of writers everywhere. This policy outlines our standards and the consequences for violations."
      sections={[
        {
          heading: "Definition of Plagiarism",
          body: [
            "Copying another writer's words verbatim without proper attribution",
            "Paraphrasing another person's work without credit",
            "Self-plagiarism: submitting previously published work as new without disclosure",
            "Presenting AI-generated content as wholly original human writing without disclosure",
            "Fabricating quotations, data, or sources",
          ],
        },
        {
          heading: "Our Screening Process",
          body: "All submissions undergo editorial review and may be checked against plagiarism detection tools. We also rely on our editorial team's knowledge and community reporting to identify suspected violations.",
        },
        {
          heading: "Consequences of Plagiarism",
          body: [
            "Immediate rejection of the submitted work",
            "Removal of previously published work found to be plagiarised",
            "Permanent ban from submitting to Literati",
            "Notification to the original author where their work was misappropriated",
            "Public correction or retraction notice where appropriate",
          ],
        },
        {
          heading: "Proper Attribution",
          body: "When quoting, referencing, or building upon another work, contributors must provide clear, accurate citations. For creative works inspired by or in conversation with another piece, a brief author's note explaining the relationship is required.",
        },
        {
          heading: "Reporting Plagiarism",
          body: "If you believe content published on Literati plagiarises your work or another author's, please contact us at integrity@literati.com.ng with the relevant evidence. We investigate all credible reports promptly.",
        },
        {
          heading: "Appeals",
          body: "Authors who believe they have been wrongly accused may submit a written appeal to integrity@literati.com.ng within 14 days of notification. Appeals are reviewed by a senior editorial panel and decided within 30 days.",
        },
      ]}
      relatedLinks={[
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Use", href: "/terms" },
      ]}
    />
  );
}
