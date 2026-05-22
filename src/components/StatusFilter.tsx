interface Props {
  filter: string;

  setFilter: (value: string) => void;
}

const StatusFilter = ({
  filter,
  setFilter,
}: Props) => {
  return (
    <select
      className="border p-2 rounded"
      value={filter}
      onChange={(e) =>
        setFilter(e.target.value)
      }
    >
      <option>All</option>

      <option>Active</option>

      <option>Inactive</option>
    </select>
  );
};

export default StatusFilter;