import type { Metadata } from "next";
import PolicyPage from "@/components/sections/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="PRIVACY POLICY"
      accentWord="PRIVACY"
      lastUpdated="October 16, 2025"
      intro="At Literati, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or interact with our services."
      sections={[
        {
          heading: "We collect information that you provide directly to us when you:",
          body: [
            "Create an account or subscribe to our newsletter",
            "Submit content for publication consideration",
            "Participate in contests, surveys, or promotions",
            "Contact us with inquiries or feedback",
            "Make purchases through our platform",
          ],
        },
        {
          heading: "We also automatically collect certain information when you visit our website, including:",
          body: [
            "Log information (such as IP address, browser type, pages visited)",
            "Device information (such as device identifiers and settings)",
            "Location information (if enabled on your device)",
            "Cookies and similar technologies",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "Provide, maintain, and improve our services",
            "Process submissions and communicate with contributors",
            "Send you technical notices, updates, and administrative messages",
            "Respond to your comments, questions, and requests",
            "Deliver newsletters, promotional content, and other communications",
            "Monitor and analyze trends, usage, and activities",
            "Detect, investigate, and prevent fraudulent transactions and other illegal activities",
            "Comply with legal obligations",
          ],
        },
        {
          heading: "Sharing Your Information",
          body: [
            "With vendors, consultants, and service providers who need access to such information to carry out work on our behalf",
            "In response to a request for information if we believe disclosure is required by law",
            "If we believe your actions are inconsistent with our user agreements or policies",
            "To protect the rights, property, and safety of Literati or others",
            "In connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business by another company",
          ],
        },
        {
          heading: "Your Choices",
          body: [
            "Account Information: You may update or correct information about yourself at any time by logging into your account or emailing us at privacy@literati.com",
            "Cookies: Most web browsers are set to accept cookies by default. You can usually choose to set your browser to remove or reject browser cookies.",
            "Promotional Communications: You may opt out of receiving promotional emails by following the instructions in those emails. If you opt out, we may still send you non-promotional communications.",
          ],
        },
        {
          heading: "Data Security",
          body: "We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction. However, no internet or electronic storage system is completely secure, and we cannot guarantee the absolute security of your information.",
        },
        {
          heading: "Children's Privacy",
          body: "Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children under 13. If we learn we have collected personal information from a child under 13, we will delete that information.",
        },
        {
          heading: "Changes to This Privacy Policy",
          body: "We may update this Privacy Policy from time to time. If we make material changes, we will notify you by email or through a notice on our website prior to the changes becoming effective.",
        },
        {
          heading: "Contact Us",
          body: "If you have any questions about this Privacy Policy, please contact us at: Email: privacy@literati.com — Postal Address: 123 Literary Lane, New York, NY 10001",
        },
      ]}
      relatedLinks={[
        { label: "Terms of Use", href: "/terms" },
        { label: "Plagiarism Policy", href: "/plagiarism" },
      ]}
    />
  );
}
