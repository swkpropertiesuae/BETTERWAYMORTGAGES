import { ALL_TEAM_MEMBERS, EXECUTIVE_LEADERSHIP } from '@/data/team';

/** Real people in the page headers. Every photo comes from src/data/team.ts, so a team change updates them all. */

/** The two directors, side by side (About us). */
export function DirectorPortraits() {
  return (
    <ul className="bw-people bw-people--pair">
      {EXECUTIVE_LEADERSHIP.map((p) => (
        <li key={p.slug} className="bw-people__card">
          <img
            src={p.main ? `${p.main}-sm.webp` : p.portrait}
            alt={`${p.name}, ${p.role}`}
            width={900}
            height={1200}
            fetchPriority="high"
            decoding="async"
          />
          <p className="bw-people__name">
            {p.name}
            <span>{p.role}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** All of the team in one frame (Our team). */
export function TeamWall() {
  return (
    <ul className="bw-people bw-people--wall">
      {ALL_TEAM_MEMBERS.map((m) => (
        <li key={m.slug} className="bw-people__card">
          <img
            src={m.avatarWebp}
            alt={`${m.name}, ${m.designation}`}
            width={400}
            height={400}
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}

/** Who a client will speak to: leadership and advisers (Contact). */
export function AdviserList() {
  const people = ALL_TEAM_MEMBERS.filter((m) => m.category === 'Leadership' || m.category === 'Advisory');
  return (
    <div className="bih-card">
      <p className="font-display text-[17px] font-bold text-white">You will speak to one of us</p>
      <ul className="mt-4 space-y-3">
        {people.map((m) => (
          <li key={m.slug} className="flex items-center gap-3.5">
            <img src={m.avatarWebp} alt="" width={48} height={48} decoding="async" className="h-12 w-12 rounded-full object-cover object-top" />
            <p className="text-[14.5px] font-semibold leading-snug text-white">
              {m.name}
              <span className="block text-[12.5px] font-medium text-white/70">{m.designation}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
