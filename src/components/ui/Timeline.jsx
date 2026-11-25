import { useState, useEffect } from "react";
import TimelineItem from "./TimelineItem";

const formatDate = ({ month, year }) =>
  [month, year].filter(Boolean).join(" ");

const Timeline = ({ endpoint, dataKey }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load data");
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setData(json[dataKey]);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [endpoint, dataKey]);

  if (loading) {
    return (
      <p className="py-6 text-muted" role="status">
        Loading…
      </p>
    );
  }

  if (error) {
    return (
      <p className="py-6 text-muted" role="alert">
        This list didn&apos;t load. Refresh the page to try again.
      </p>
    );
  }

  return (
    <ol className="divide-y divide-line border-y border-line">
      {data.map((item) => (
        <TimelineItem
          key={item.id}
          title={item.title}
          company={item.company}
          employment={item.employment}
          start={formatDate(item.stardate[0])}
          end={formatDate(item.enddate[0])}
          current={item.enddate[0].month === "Current"}
          description={item.description}
        />
      ))}
    </ol>
  );
};

export default Timeline;
