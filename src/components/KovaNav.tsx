import Link from "next/link";

const groups = [
  {
    label: "KOVA",
    links: [
      ["Overview", "/kova#overview"],
      ["Members", "/kova#members"],
      ["Member settings", "/kova#member-settings"],
    ],
  },
  {
    label: "EARN & WORK",
    links: [
      ["Contributions", "/kova#contributions"],
      ["Services & Work", "/kova#services-work"],
      ["Service Vitrine", "/vitrine"],
    ],
  },
  {
    label: "POINTS & PRIZES",
    links: [
      ["Prize Pool", "/kova#prize-pool"],
      ["Redemptions", "/kova#redemptions"],
      ["Points Ledger", "/kova#points-ledger"],
    ],
  },
] as const;

export function KovaNav({ active = "Overview" }: { active?: string }) {
  return (
    <nav className="kova-nav" aria-label="Kova member navigation">
      {groups.map((group) => (
        <div className="kova-nav-row" key={group.label}>
          <span className="kova-nav-label">{group.label}</span>
          <div className="kova-nav-links">
            {group.links.map(([label, href]) => (
              <Link key={label} href={href} className={active === label ? "kova-nav-link active" : "kova-nav-link"} aria-current={active === label ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      ))}
      <div className="kova-nav-row kova-nav-row--cross">
        <span className="kova-nav-label">ALSO IN</span>
        <div className="kova-nav-links kova-nav-links--right">
          <Link href="/" className="kova-nav-link kova-nav-link--shop">◆ Shop →</Link>
          <Link href="/aero" className="kova-nav-link kova-nav-link--aero">Aero →</Link>
        </div>
      </div>
    </nav>
  );
}

export function PagePills({ label, links }: { label: string; links: Array<[string, string]> }) {
  return (
    <div className="page-pills" aria-label={label}>
      <span>{label}</span>
      {links.map(([text, href]) => (
        <Link key={href + text} href={href}>{text}</Link>
      ))}
    </div>
  );
}
