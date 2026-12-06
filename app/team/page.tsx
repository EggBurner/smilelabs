import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { getListedTeam, type TeamMember } from "@/lib/team";

export const metadata: Metadata = pageMetadata({
  title: "Team",
  description: "Meet the Brightline Dental team: names, roles, training, and experience.",
  path: "/team",
});

function DetailList({ label, items }: { label: string; items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <dt className="text-sm font-semibold text-(--color-text-muted)">{label}</dt>
      <dd className="mt-1">
        <ul className="space-y-1 text-sm text-(--color-text)">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

function MemberCard({ member, featured }: { member: TeamMember; featured: boolean }) {
  return (
    <li
      className={`overflow-hidden rounded-(--radius-lg) border border-(--color-border) bg-(--color-bg) shadow-(--shadow-sm) ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[18rem_1fr]" : "flex flex-col sm:grid sm:grid-cols-[11rem_1fr]"
      }`}
    >
      <div
        className={`relative bg-(--color-surface) ${featured ? "aspect-[4/3] md:aspect-auto" : "aspect-[4/3] sm:aspect-auto"}`}
      >
        <Image
          src={member.image}
          alt={member.imageAlt}
          fill
          placeholder="blur"
          preload={featured}
          sizes={featured ? "(min-width: 768px) 18rem, 100vw" : "(min-width: 640px) 11rem, 100vw"}
          className="object-cover object-top"
        />
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-sm font-semibold text-(--color-primary)">{member.role}</p>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-(--color-text)">{member.name}</h2>
        <p className="mt-1 text-sm text-(--color-text-muted)">{member.experience}</p>
        <p className="mt-4 max-w-prose text-(--color-text)">{member.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${member.name}'s focus areas`}>
          {member.focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-(--radius-sm) bg-(--color-surface-tint) px-2.5 py-1 text-xs font-medium text-teal-800"
            >
              {area}
            </li>
          ))}
        </ul>

        <dl className={`mt-5 grid gap-4 border-t border-(--color-border) pt-5 ${featured ? "sm:grid-cols-2" : ""}`}>
          <DetailList label="Education" items={member.education} />
          <DetailList label="Languages" items={[member.languages.join(", ")]} />
          {member.outsideClinic && (
            <div className={featured ? "sm:col-span-2" : ""}>
              <dt className="text-sm font-semibold text-(--color-text-muted)">Outside the clinic</dt>
              <dd className="mt-1 text-sm text-(--color-text)">{member.outsideClinic}</dd>
            </div>
          )}
        </dl>
      </div>
    </li>
  );
}

export default function TeamPage() {
  const team = getListedTeam();

  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Our team</h1>
      <p className="mt-3 max-w-prose text-(--color-text-muted)">
        These are the people you&apos;ll meet at Brightline Dental. If you&apos;d like to see someone in particular,
        mention it in the message when you{" "}
        <Link href="/book" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
          request an appointment
        </Link>
        . We&apos;ll do our best, though it depends on availability.
      </p>

      {team.length === 0 ? (
        <div className="mt-8 rounded-(--radius-lg) border border-dashed border-(--color-border-strong) bg-(--color-surface) p-8 text-center text-(--color-text-muted)">
          No team members are listed yet.
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {team.map((member, i) => (
            <MemberCard key={member.name} member={member} featured={i === 0} />
          ))}
        </ul>
      )}
    </section>
  );
}
