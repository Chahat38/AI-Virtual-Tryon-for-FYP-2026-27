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
    <article className="group min-w-0 overflow-hidden rounded-xl border border-[#eee6dc] bg-[#fffdf9] shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f5eade]">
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
          <span className="absolute left-2 top-2 rounded-md bg-[#087448] px-2 py-1 text-[10px] font-bold text-white">
            New
          </span>
        )}

        {!product.isNew && product.oldPrice && (
          <span className="absolute left-2 top-2 rounded-md bg-[#064b36] px-2 py-1 text-[10px] font-bold text-white">
            Offer
          </span>
        )}

        <button
          type="button"
          onClick={onToggleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-sm"
        >
          <Heart
            size={17}
            className={
              isWishlisted
                ? "fill-red-500 text-red-500"
                : "text-gray-900"
            }
          />
        </button>
      </div>

      <div className="p-2.5">
        <button
          type="button"
          onClick={openProductDetails}
          className="block w-full truncate text-left text-sm font-bold text-[#171717] hover:text-[#064b36] sm:text-base"
        >
          {product.name}
        </button>
        <p className="mt-0.5 text-xs text-gray-500">{product.brand}</p>

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-[#10251b] sm:text-base">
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
          className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md bg-[#064b36] py-2.5 text-xs font-semibold text-white transition hover:bg-[#087448] sm:text-sm"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductsCard;
