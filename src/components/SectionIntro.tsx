interface SectionIntroProps {
  title: string;
  description?: string;
  sheetCode: string;
  titleId: string;
}

export function SectionIntro({
  title,
  description,
  sheetCode,
  titleId,
}: SectionIntroProps) {
  return (
    <div className="section-head">
      <div className="section-head__title-col">
        <h2 id={titleId}>{title}</h2>
        {description ? <p className="section-head__description">{description}</p> : null}
      </div>
      <div className="section-head__meta" aria-hidden="true">
        <span className="crosshair-mark" />
        <span className="sheet-code">{sheetCode}</span>
      </div>
    </div>
  );
}
