interface Props {
  current: "all" | "completed" | "incomplete";
  onChange: (value: "all" | "completed" | "incomplete") => void;
}

const FILTERS: Array<"all" | "completed" | "incomplete"> = [
  "all",
  "completed",
  "incomplete"
];

export default function Filters({ current, onChange }: Props) {
  return (
    <div className="filters">
      {FILTERS.map(filter => (
        <button className="filter-btn active"
          key={filter}
          disabled={current === filter}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
