const SectionHeading = ({ title, description }) => {
  return (
    <div className="mb-12 lg:mb-16">
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className="mt-4 text-muted text-lg max-w-2xl">{description}</p>
      )}
    </div>
  );
};

export default SectionHeading;
