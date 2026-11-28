interface SectionIntroProps {
  title: string;
  description?: string;
  titleId: string;
}

export function SectionIntro({ title, description, titleId }: SectionIntroProps) {
  return (
    <div className="section-head">
      <h2 id={titleId}>{title}</h2>
      {description ? <p className="section-head__description">{description}</p> : null}
    </div>
  );
}
