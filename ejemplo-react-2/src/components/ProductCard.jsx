import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      {product.img && (
        <img src={product.img} alt={product.name} className="card-img-top" />
      )}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted">{product.desc}</p>

        <div className="mt-auto d-flex gap-2">
          <Link to={`/tour/${product.slug ?? product.id}`} className="btn btn-outline-primary">
            Ver detalles
          </Link>
        </div>
      </div>
    </div>
  );
}
export default ProductCard;
