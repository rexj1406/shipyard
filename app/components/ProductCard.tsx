import Image from "next/image";
import Link from "next/link";
import { asset } from "../asset";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  // True for cards visible on first paint, so their images are not lazy-loaded.
  eager?: boolean;
}

export default function ProductCard({ product, eager = false }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art">
        {/* width and height reserve the space, so the page does not jump. */}
        <Image
          src={asset(product.image)}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 340px"
          loading={eager ? "eager" : "lazy"}
        />
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}
