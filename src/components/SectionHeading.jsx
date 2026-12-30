function SectionHeading({ eyebrow, title }) {
  return (
    <header>
      <p className="text-primary font-semibold">{eyebrow}</p>

      <h3 className="text-2xl font-bold">{title}</h3>
    </header>
  );
}

export default SectionHeading;
