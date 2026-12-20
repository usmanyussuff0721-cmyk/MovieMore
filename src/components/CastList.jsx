import { imageUrl } from "../api/tmdb.js";
import { colorFor } from "../utils/format.js";

function Avatar({ person }) {
  const src = imageUrl(person.profile_path, "w185");
  const size = "size-[68px] md:size-[84px]";
  if (src) return <img src={src} alt="" loading="lazy" className={`${size} mx-auto rounded-full object-cover`} />;
  const initials = person.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div aria-hidden="true" style={{ background: colorFor(person.name) }} className={`${size} mx-auto grid place-items-center rounded-full font-display text-[22px] font-extrabold text-white md:text-[26px]`}>
      {initials}
    </div>
  );
}

export default function CastList({ cast }) {
  return (
    <ul className="-mx-5 flex gap-4 overflow-x-auto px-5 md:mx-0 md:gap-7 md:px-0">
      {cast.map((p) => (
        <li key={p.cast_id ?? p.credit_id} className="w-24 shrink-0 text-center md:w-[120px]">
          <Avatar person={p} />
          <p className="mt-3 text-sm font-bold leading-tight md:text-[15px]">{p.name}</p>
          <p className="mt-0.5 text-[13px] text-dim">{p.character}</p>
        </li>
      ))}
    </ul>
  );
}
