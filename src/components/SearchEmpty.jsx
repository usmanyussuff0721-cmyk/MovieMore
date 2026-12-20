import { Link } from "react-router-dom";

const POPULAR = ["Inception", "Dune", "Spirited Away", "Parasite"];

export default function SearchEmpty({ query, onClear }) {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-5 px-2 py-10 text-center md:py-14">
      <svg width="110" height="140" viewBox="0 0 140 180" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="134" height="174" rx="14" stroke="#9A95B5" strokeWidth="3" strokeDasharray="9 8" />
        <text x="70" y="112" textAnchor="middle" fontSize="72" fontFamily="Bricolage Grotesque" fontWeight="800" fill="#9A95B5">?</text>
      </svg>
      <h2 className="text-3xl font-extrabold leading-tight md:text-[44px] md:leading-none">
        {query ? `No results for “${query}”` : "No movies match these filters"}
      </h2>
      <p className="text-base leading-relaxed text-dim md:text-[17px]">Check the spelling, try a shorter title, or remove a filter.</p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <button type="button" className="btn" onClick={onClear}>Clear search &amp; filters</button>
        <Link to="/" className="btn btn-ghost">Back to trending</Link>
      </div>
      <p className="eyebrow mt-3 text-acc">Popular searches</p>
      <ul className="flex flex-wrap justify-center gap-2">
        {POPULAR.map((t) => (
          <li key={t}><Link to={`/search?q=${encodeURIComponent(t)}`} className="chip">{t}</Link></li>
        ))}
      </ul>
    </section>
  );
}
