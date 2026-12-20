export default function GenreChips({ genres, selected, onSelect }) {
  return (
    <div role="group" aria-label="Filter by genre" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
      <button type="button" className="chip" aria-pressed={!selected} onClick={() => onSelect(null)}>All</button>
      {genres.map((g) => (
        <button key={g.id} type="button" className="chip" aria-pressed={selected === String(g.id)} onClick={() => onSelect(String(g.id))}>
          {g.name}
        </button>
      ))}
    </div>
  );
}
