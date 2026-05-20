type SpectacolFilterProps = {
  value: string;
  loading: boolean;
  onChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
};

export function SpectacolFilter({
  value,
  loading,
  onChange,
  onSearch,
  onClear
}: SpectacolFilterProps) {
  return (
    <form
      className="filter-bar"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <label>
        Artist
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="The Weeknd"
        />
      </label>
      <button type="submit" disabled={loading}>
        Filtreaza
      </button>
      <button type="button" className="secondary" onClick={onClear} disabled={loading}>
        Toate
      </button>
    </form>
  );
}

