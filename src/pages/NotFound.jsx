import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export default function NotFound({ message = "That page doesn’t exist." }) {
  useDocumentTitle("Not found");
  return (
    <section className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
      <p className="eyebrow text-acc">404</p>
      <h1 className="text-4xl font-extrabold leading-none md:text-5xl">Page not found</h1>
      <p className="text-dim">{message}</p>
      <Link to="/" className="btn">Back to trending</Link>
    </section>
  );
}
