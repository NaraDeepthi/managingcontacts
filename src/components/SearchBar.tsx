interface Props {
  search: string;

  setSearch: (value: string) => void;
}

const SearchBar = ({
  search,
  setSearch,
}: Props) => {
  return (
    <input
      type="text"
      placeholder="Search contacts..."
      className="border p-2 rounded w-full"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
};

export default SearchBar;