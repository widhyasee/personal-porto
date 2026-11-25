const TimelineItem = ({
  title,
  company,
  employment,
  start,
  end,
  current,
  description,
}) => {
  return (
    <li className="py-6 grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h4 className="text-lg sm:text-xl font-bold tracking-tight">{title}</h4>
        <p className="mt-1 text-muted">
          <span className="font-semibold text-ink">{company}</span>, {employment}
        </p>
        {description && (
          <p className="mt-3 max-w-[65ch] text-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <p className="order-first md:order-none md:text-right md:whitespace-nowrap text-sm leading-7 text-muted">
        {start} –{" "}
        {current ? (
          <span className="inline-block px-2.5 rounded-md bg-brand text-white font-semibold">
            Now
          </span>
        ) : (
          <span className="whitespace-nowrap">{end}</span>
        )}
      </p>
    </li>
  );
};

export default TimelineItem;
