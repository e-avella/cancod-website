import { teamSectionData } from '@/data/team-section/v1';
import { Eyebrow } from '@/src/components/eyebrow';
import { PageSection } from '@/src/components/site/page-section';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { Reveal } from '@/src/sections/home/reveal';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function AboutTeam() {
  return (
    <PageSection id="team" className="pt-0">
      <Reveal>
        <div className="max-w-[54ch]">
          <Eyebrow>The team</Eyebrow>
          <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
            Shopify experts who build with you.
          </h2>
        </div>
      </Reveal>

      <div
        className={`${sectionHeadingContentGap} grid gap-[18px] sm:grid-cols-2 xl:grid-cols-4`}
      >
        {teamSectionData.cards.map((member) => (
          <Reveal key={member.name}>
            <div className="rounded-[14px] border border-rule bg-paper p-5">
              <div className="mb-4 flex h-[46px] w-[46px] items-center justify-center rounded-[10px] bg-code-bg font-home-mono text-base font-semibold text-code-str">
                {getInitials(member.name)}
              </div>
              <h3 className="font-home-heading text-[17px] font-bold leading-[1.15] text-ink">
                {member.name}
              </h3>
              <div className="mt-1.5 font-home-mono text-xs text-brand-green">
                {member.about}
              </div>
              <p className="mt-2.5 text-sm text-graphite">
                {member.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </PageSection>
  );
}
