"use client";

import dynamic from "next/dynamic";

// Reviews ships in its own chunk, fetched only when it renders.
// This lives in a Client Component because Next.js does not code-split a
// client component imported dynamically from a Server Component, and
// ssr: false is only allowed here.
const Reviews = dynamic(() => import("./Reviews"), {
  ssr: false,
  loading: () => <p className="reviews">Loading reviews…</p>,
});

export default function LazyReviews({ productName }: { productName: string }) {
  return <Reviews productName={productName} />;
}
