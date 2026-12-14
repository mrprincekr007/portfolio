const tabs = [
  { href: "#story", label: "My Story" },
  { href: "#mastery", label: "My Path To Mastery in UI/UX Design" },
  { href: "#work", label: "Featured Projects" },
];

export default function SectionTabs() {
  return (
    <nav className="section-tabs" aria-label="On this page">
      <div className="section-tabs-inner">
        {tabs.map((tab) => (
          <a key={tab.href} className="section-tab" href={tab.href}>
            <span className="tab-plus" aria-hidden="true">
              +
            </span>
            {tab.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
