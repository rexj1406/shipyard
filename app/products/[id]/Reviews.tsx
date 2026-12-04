// Sample data for this demo store, not real customer reviews.
const sampleReviews = [
  { author: "Sample reviewer A", rating: 5, text: "Does exactly what I hoped for." },
  { author: "Sample reviewer B", rating: 4, text: "Solid build and good value." },
  { author: "Sample reviewer C", rating: 5, text: "I use it nearly every day." },
  { author: "Sample reviewer D", rating: 3, text: "Good, though I wanted more color options." },
];

export default function Reviews({ productName }: { productName: string }) {
  const total = sampleReviews.length;
  const average = sampleReviews.reduce((sum, r) => sum + r.rating, 0) / total;

  return (
    <section className="reviews">
      <h2 className="reviews-title">Sample reviews for {productName}</h2>
      <p className="reviews-average">
        {average.toFixed(1)} out of 5 from {total} sample ratings
      </p>

      {/* Ratings chart: one bar per star level. */}
      <ul className="ratings">
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = sampleReviews.filter((r) => r.rating === stars).length;
          return (
            <li key={stars} className="rating-row">
              <span>{stars} star</span>
              <span className="rating-track">
                <span className="rating-bar" style={{ width: `${(count / total) * 100}%` }} />
              </span>
              <span>{count}</span>
            </li>
          );
        })}
      </ul>

      <ul className="review-list">
        {sampleReviews.map((review) => (
          <li key={review.author} className="review">
            <strong>{review.author}</strong> · {review.rating}/5
            <p>{review.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
