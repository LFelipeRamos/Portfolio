interface SectionIntroProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  titleId?: string;
}

export function SectionIntro({
  index,
  eyebrow,
  title,
  description,
  titleId,
}: SectionIntroProps) {
  return (
    <div className="section-intro">
      <div className="section-intro__index" aria-hidden="true">
        <span>{index}</span>
        <span className="section-intro__line" />
      </div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId}>{title}</h2>
        {description && <p className="section-intro__description">{description}</p>}
      </div>
    </div>
  );
}
