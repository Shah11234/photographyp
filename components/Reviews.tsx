import { reviews } from "@/content/site";

export default function Reviews() {
  return (
    <section className="reviews" id="kind-words">
      <h2 className="script">Kind words</h2>
      <div className="reviews-grid">
        {reviews.map((r, i) => (
          <figure key={i}>
            <blockquote>{r.quote}</blockquote>
            <figcaption>{r.name}<span>{r.session}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
