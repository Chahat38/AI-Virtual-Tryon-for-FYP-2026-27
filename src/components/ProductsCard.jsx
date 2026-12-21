import { Heart, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ProductsCard({
  product,
  isWishlisted = false,
  onToggleWishlist,
  onAddToCart,
}) {
  const navigate = useNavigate();
  const formatPrice = (price) => `Rs. ${Number(price).toLocaleString("en-PK")}`;

  const openProductDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <article className="group min-w-0 overflow-hidden rounded-none border border-[#ddd1bf] bg-[#fbf8f2] transition duration-300 hover:-translate-y-1 hover:border-[#17130e]/45">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e0d2]">
        <button
          type="button"
          onClick={openProductDetails}
          aria-label={`View ${product.name} details`}
          className="h-full w-full cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </button>

        {product.isNew && (
          <span className="absolute left-2 top-2 bg-[#a8492b] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
            New
          </span>
        )}

        {!product.isNew && product.oldPrice && (
          <span className="absolute left-2 top-2 bg-[#17130e] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
            Offer
          </span>
        )}

        <button
          type="button"
          onClick={onToggleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-none border border-[#17130e]/15 bg-[#fbf8f2] transition hover:border-[#17130e]/50"
        >
          <Heart
            size={16}
            className={
              isWishlisted
                ? "fill-[#a8492b] text-[#a8492b]"
                : "text-gray-900"
            }
          />
        </button>
      </div>

      <div className="p-2.5">
        <button
          type="button"
          onClick={openProductDetails}
          className="block w-full truncate text-left font-serif text-base text-[#17130e] hover:text-[#a8492b] sm:text-lg"
        >
          {product.name}
        </button>
        <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-gray-500">{product.brand}</p>

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-[#17130e] sm:text-base">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onAddToCart}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-none bg-[#17130e] py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#a8492b] sm:text-xs"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductsCard;
