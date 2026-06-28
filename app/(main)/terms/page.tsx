import type { Metadata } from "next";
import PolicyPage from "@/components/sections/PolicyPage";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <PolicyPage
      title="TERMS OF USE"
      accentWord="TERMS"
      lastUpdated="October 16, 2025"
      intro="By accessing or using the Literati website, you agree to be bound by these Terms of Use. Please read them carefully before using our services."
      sections={[
        {
          heading: "Acceptance of Terms",
          body: "By using Literati, you confirm that you are at least 18 years of age, have read and understood these terms, and agree to be bound by them. If you do not agree, please discontinue use of our platform.",
        },
        {
          heading: "User Accounts",
          body: [
            "You are responsible for maintaining the confidentiality of your account credentials",
            "You are responsible for all activity that occurs under your account",
            "You must notify us immediately of any unauthorized use of your account",
            "We reserve the right to terminate accounts that violate these terms",
          ],
        },
        {
          heading: "Content and Submissions",
          body: [
            "You retain ownership of content you submit, but grant Literati a non-exclusive license to publish and distribute it",
            "You warrant that your submissions are original and do not infringe third-party rights",
            "We reserve the right to edit, refuse, or remove content at our discretion",
            "Submissions must comply with our Plagiarism Policy and community guidelines",
          ],
        },
        {
          heading: "Prohibited Conduct",
          body: [
            "Posting content that is unlawful, harmful, threatening, or harassing",
            "Impersonating any person or entity",
            "Interfering with or disrupting the integrity of the platform",
            "Attempting to gain unauthorized access to any part of our systems",
            "Scraping or harvesting data without express written permission",
          ],
        },
        {
          heading: "Intellectual Property",
          body: "The Literati name, logo, and all platform content created by Literati are protected by copyright and trademark law. You may not reproduce, distribute, or create derivative works without express written permission.",
        },
        {
          heading: "Disclaimer of Warranties",
          body: "Literati is provided on an 'as is' and 'as available' basis. We make no warranties, express or implied, regarding the platform's availability, accuracy, or fitness for a particular purpose.",
        },
        {
          heading: "Limitation of Liability",
          body: "To the maximum extent permitted by law, Literati shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our platform.",
        },
        {
          heading: "Changes to Terms",
          body: "We may modify these Terms at any time. Continued use of the platform after changes constitutes acceptance of the updated Terms. We will notify users of significant changes via email or prominent site notice.",
        },
        {
          heading: "Governing Law",
          body: "These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes shall be resolved in the courts of Lagos State, Nigeria.",
        },
      ]}
      relatedLinks={[
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Plagiarism Policy", href: "/plagiarism" },
      ]}
    />
  );
}
