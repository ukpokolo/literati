import type { Metadata } from "next";
import Image from "next/image";
import { Rocket, Lightbulb } from "lucide-react";
import BackLink from "@/components/ui/BackLink";
import CityScapeDecoration from "@/components/ui/CityScapeDecoration";
import { TEAM_MEMBERS } from "@/lib/data";
import Sparkle from "@/components/ui/Sparkle";

export const metadata: Metadata = { title: "Who We Are" };

const PILLARS = [
  {
    icon: <Rocket size={28} className="text-ink" />,
    title: "OUR MISSION",
    accent: false,
    body: "Our mission is to foster a vibrant community of writers, readers, and thinkers who believe in the transformative potential of literature. We aim to provide a welcoming environment where voices can be heard, ideas can be exchanged, and creativity can flourish. Through our content, we strive to promote literacy, critical thinking, and a lifelong love for reading and writing.",
  },
  {
    icon: <Lightbulb size={28} className="text-gold" />,
    title: "WHAT WE OFFER",
    accent: true,
    body: "Literati features a wide range of content, including original articles, author interviews, book recommendations, and literary analysis. We also host writing prompts and challenges to encourage aspiring writers to hone their craft. Our platform is constantly evolving to include new voices and topics, ensuring that there's always something fresh and inspiring for our community.",
  },
  {
    icon: <span className="text-2xl">360°</span>,
    title: "JOIN OUR COMMUNITY",
    accent: true,
    body: "We invite you to join us on this literary journey. Follow our blog for updates, participate in discussions, and share your own stories and insights. At Literati, we believe that stories have the power to connect us all, and we look forward to building a supportive and inspiring space for everyone who loves the written word.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <BackLink href="/" />

        {/* Hero heading */}
        <section aria-labelledby="about-heading">
          <h1 id="about-heading" className="font-serif font-black leading-tight mb-6"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
            <Sparkle className="text-gold mr-3" />
            <span className="text-gold">WHO</span>{" "}
            <span className="text-ink">WE ARE</span>
          </h1>
          <p className="max-w-2xl text-ink-muted font-sans text-base leading-relaxed">
            At Literati, we are passionate about celebrating the art of storytelling and the power of
            words. Our platform is dedicated to sharing insightful articles, creative writing, book
            reviews, and literary discussions that inspire and engage readers from all walks of life.
            Whether you&apos;re a seasoned bibliophile or a casual reader, Literati is your go-to space for
            discovering new ideas and exploring diverse perspectives.
          </p>
        </section>

        {/* Pillars */}
        <section
          aria-labelledby="pillars-heading"
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          <h2 id="pillars-heading" className="sr-only">Our pillars</h2>
          {PILLARS.map(({ icon, title, accent, body }) => (
            <div key={title} className="space-y-4">
              <div className="flex items-center gap-3 border-l-4 border-ink pl-4">
                <span aria-hidden>{icon}</span>
                <h3
                  className={`font-serif font-black text-xl leading-tight ${
                    accent ? "text-gold" : "text-ink"
                  }`}
                >
                  {title}
                </h3>
              </div>
              <p className="text-sm font-sans text-ink-muted leading-relaxed">{body}</p>
            </div>
          ))}
        </section>

        {/* Team */}
        <section aria-labelledby="team-heading" className="relative">
          {/* Decorative circles */}
          <div
            aria-hidden
            className="absolute -right-10 top-0 w-40 h-40 border border-border rounded-full"
          />
          <div
            aria-hidden
            className="absolute -right-5 top-10 w-8 h-8 rounded-full bg-gold/60"
          />

          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Sparkle className="text-gold text-2xl" />
              <h2
                id="team-heading"
                className="font-serif font-black text-3xl md:text-4xl text-ink uppercase"
              >
                MEET OUR TEAM
              </h2>
            </div>
            <p className="font-serif font-black text-2xl md:text-3xl text-ink uppercase tracking-wide ml-10">
              PASSIONATE. PROACTIVE. EXPERT
            </p>
            <p className="text-ink-muted font-sans text-sm mt-2 ml-10">
              We bring your experiences to Life
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.id} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-4">
                  <Image
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-night/80 px-4 py-2 flex items-center gap-2">
                    <Sparkle className="text-gold text-xs" />
                    <span className="text-white text-xs font-sans font-semibold">
                      {member.name}
                    </span>
                  </div>
                  {/* Number */}
                  <div className="absolute top-3 left-3 bg-night text-white text-xs font-sans font-bold px-2 py-1">
                    {member.number}
                  </div>
                </div>
                <h3 className="font-serif font-bold text-lg text-ink">{member.role}</h3>
                <p className="text-sm font-sans text-ink-muted leading-relaxed mt-1">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <CityScapeDecoration className="mt-10 px-4" />
    </main>
  );
}
