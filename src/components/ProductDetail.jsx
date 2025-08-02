import { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import API from "../api/AxiosInstance.js"; // Adjust the import path as necessary
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import { addToCart } from "../redux/slices/cartSlice.js";
import { useDispatch, useSelector } from "react-redux"; // Import useDispatch from react-redux           


const ProductDetails = ({ productID }) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [instock, setInStock] = useState(true); // New state for stock status
    const [quantity, setQuantity] = useState(1); // New state for quantity
    

    const dispatchEvent = useDispatch(); // Initialize useDispatch
    const isloggedIn = useSelector((state) => state.user.isLoggedIn); // Get the login status from Redux store
    const userId = useSelector((state) => state.user.userId); // Get the user ID from Redux store
    let quantityofproduct = useSelector((state) => state.cart.products.find(
        (item) => item.productId === productID && item.variantId === selectedVariant?.variantId
    )?.quantity); // Get the quantity of the product in the cart based on productID and selected variant
    const id=userId || "defaultUserId"; // Fallback user ID if not logged in
    const cart=useSelector((state) => state.cart.products); // Get the cart products from Redux store
    const cartProducts = cart.map((item) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
    })); // Map cart items to the required format for backend update
    const navigate = useNavigate(); // Initialize useNavigate for redirection

    // const updateinBackend = async () => {
    //     const cart = await API.get(`/carts/find/${id}`);
    //     console.log("Cart response:", cart.status);
    //     if (cart.status !== 200) {
    //         const response = await API.post(`/carts/${id}`, {
    //             userId: userId,
    //             products: cartProducts, // Use the mapped cart products
    //         });
    //         if (response.status === 200) {
    //         } else {
    //             console.error("Failed to make cart");
    //         }
    //     } else {
    //         // If cart exists, update it
    //         const update = await API.put(`/carts/${id}`, {
    //             userId: userId,
    //             products: cartProducts,
    //         });
    //         if (update.status === 200) {
    //         } else {
    //         }
    //     }
    
        
    // };

    const updateinBackend = async () => {
        try{
        const cart = await API.get(`/carts/find/${id}`);
            // If cart exists, update it
            try{
            const update = await API.put(`/carts/${id}`, {
                userId: userId,
                products: cartProducts,
            });
        }catch (error) {
                console.error("Failed to update cart");
            }
            
        } catch (error) {
            if (error.response && error.response.status === 404) {
                try{
        const response = await API.post(`/carts/${id}`, {
                userId: userId,
                products: cartProducts, // Use the mapped cart products
            });}
            catch (error) {
                console.error("Failed to create cart");
            }
           
        }
        else{
            console.error("Failed to fetch cart");
        }
    }
    
        
    };


    const  handlebuyNow = async () => {
        await handleAddToCart(); // Call the add to cart function first
        await updateinBackend(); // Then update the cart in the backend
        navigate("/cart"); // Redirect to the place order page
    }


    const handleAddToCart = async () => {
        if (!isloggedIn) {
            navigate("/login"); // Redirect to login if not logged in
            return;
        }

        // Check if the selected variant is in stock using API
        try {
            const res = await API.get(`/products/find/${productID}?color=${encodeURIComponent(selectedColor)}&size=${encodeURIComponent(selectedSize)}`);
            if (res?.data.variant.inStock === false) {
                alert("Sorry, this variant is out of stock or does not have enough quantity.");
                return;
            }
        } catch (error) {
            alert("Failed to check stock. Please try again.");
            return;
        }

        dispatchEvent(addToCart({
            productId: productID,
            variantId: selectedVariant.variantId,
            quantity: quantity,
        }));
        quantityofproduct = (quantityofproduct || 0) + quantity;
        const btn = document.getElementById("addtocart");
        btn.innerText = `${quantityofproduct} items Added to Cart`;
    }

    useEffect(() => {
        if (isloggedIn && cartProducts.length > 0) {
            (async () => {
                try {
                    await updateinBackend(); // Await the async update
                } catch (error) {
                    console.error("Error updating cart in backend");
                }
            })();
        }
    }, [isloggedIn, cartProducts]); // Run this effect when isloggedIn or cartProducts change



    

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const response = await API.get(`/products/find/${productID}`);
                const data = response.data;
                setProduct(data);
                setSelectedImage(data.images[0]);
                setInStock(data.inStock); // Set stock status
                setSelectedColor(data.variants[0].color);
                setSelectedSize(data.variants[0].size);
                setSelectedVariant(data.variants[0]);
            } catch (error) {
                console.error("Failed to fetch product");
            } finally {
                setLoading(false);
            }
        };

        if (productID) {
            fetchProduct();
        }
    }, [productID]);

    useEffect(() => {
        if (product && selectedColor && selectedSize) {
            const variant = product.variants.find(
                (v) => v.color === selectedColor && v.size === selectedSize
            );
            if (variant) setSelectedVariant(variant);
        }
    }, [selectedColor, selectedSize, product]);

    const handleQuantityChange = (e) => {
        const value = Math.max(1, parseInt(e.target.value) || 1); // Ensure quantity is at least 1
        setQuantity(value);
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!product) {
        return <div>Product not found.</div>;
    }

    const colors = [...new Set(product.variants.map((v) => v.color))];
    const sizes = [
        ...new Set(
            product.variants
                .filter((v) => v.color === selectedColor)
                .map((v) => v.size)
        ),
    ];

    return (
        <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Images */}
            <div>
                <img
                    src={selectedImage}
                    alt="Product"
                    className="w-full rounded-2xl border shadow"
                    style={!instock ? { filter: "grayscale(100%)", opacity: 0.7 } : {}}
                />
                <div className="flex gap-3 mt-4">
                    {product.images.map((img, idx) => (
                        <img
                            key={idx}
                            src={img}
                            alt="Thumbnail"
                            className={`w-20 h-20 object-cover rounded-xl border cursor-pointer ${
                                selectedImage === img ? "ring-2 ring-[#091b43]" : ""
                            }`}
                            onClick={() => setSelectedImage(img)}
                            style={!instock ? { filter: "grayscale(100%)", opacity: 0.7 } : {}}
                        />
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h1 className="text-3xl font-bold">{product.title}</h1>
                <p className="text-lg text-gray-500">
                    {Array.isArray(product.category) ? product.category.join(", ") : product.category}
                </p>
                <div className="flex items-center gap-3">
                    <p className="text-xl font-semibold text-[#091b43]">
                        ₹{selectedVariant?.price || "N/A"}
                    </p>
                    {selectedVariant?.originalPrice && selectedVariant.originalPrice > selectedVariant.price && (
                        <span className="text-gray-400 line-through text-lg">
                            ₹{selectedVariant.originalPrice}
                        </span>
                    )}
                    {/* Sale/Discount Badge */}
                    {product?.sale && product.sale?.isOnSale && selectedVariant?.originalPrice && selectedVariant.originalPrice > selectedVariant.price && (
                        <span className="ml-2 px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-semibold">
                            {product.sale.discountType === "PERCENT"
                                ? `-${product.sale.value}% OFF`
                                : product.sale.discountType === "FLAT"
                                ? `-₹${product.sale.value} OFF`
                                : null}
                        </span>
                    )}
                </div>

                {/* Out of Stock Message */}
                {!instock && (
                    <div className="text-red-500 font-semibold text-lg">
                        Product is out of stock
                    </div>
                )}

                {/* Color Selector */}
                <div>
                    <label className="block font-medium mb-1">Color</label>
                    <div className="flex gap-2">
                        {colors.map((color) => (
                            <button
                                key={color}
                                type="button"
                                className={`w-8 h-8 rounded-full border-2 ${
                                    selectedColor === color ? "ring-2 ring-[#091b43]" : ""
                                }`}
                                style={{ backgroundColor: color.toLowerCase() }}
                                onClick={() => {
                                    setSelectedColor(color);
                                    const firstSize = product.variants.find(
                                        (v) => v.color === color
                                    )?.size;
                                    if (firstSize) setSelectedSize(firstSize);
                                }}
                                disabled={!instock}
                            />
                        ))}
                    </div>
                </div>

                {/* Size Selector */}
                <div>
                    <label className="block font-medium mb-1">Size</label>
                    <select
                        className="border p-2 rounded-md"
                        value={selectedSize}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        disabled={!instock}
                    >
                        {sizes.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Quantity Selector */}
                <div>
                    <label className="block font-medium mb-1">Quantity</label>
                    <input
                        type="number"
                        className="border p-2 rounded-md w-20"
                        value={quantity}
                        min="1"
                        onChange={handleQuantityChange}
                        disabled={!instock}
                    />
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-6">
                    <button
                        onClick={handleAddToCart}
                        id="addtocart"
                        className="flex items-center gap-2 bg-[#091b43] text-white px-6 py-2 rounded-md hover:bg-[#091b43]"
                        disabled={!instock}
                        style={!instock ? { backgroundColor: "#a0aec0", cursor: "not-allowed" } : {}}
                    >
                        <ShoppingCart size={20} />
                        Add to Cart
                    </button>
                    <button
                        className="border border-[#091b43] text-[#091b43] px-6 py-2 rounded-md hover:bg-[#091b43] hover:text-[white]"
                        disabled={!instock}
                        style={!instock ? { backgroundColor: "#e2e8f0", color: "#a0aec0", cursor: "not-allowed" } : {}}
                        onClick={handlebuyNow}
                    >
                        Buy Now
                    </button>
                </div>

                <p className="text-sm text-gray-500 mt-2">
                    Free shipping on orders over ₹1000. 30-day return policy.
                </p>
            </div>
            <div className="description md:col-span-2 mt-8">
                <h2 className="text-xl font-bold mb-2">Description</h2>
                <p className="text-gray-600">{product.description}</p>
            </div>
            <div className="md:col-span-2 mt-10 rounded-xl shadow p-6">
                <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
                <Reviews productId={productID} />
            </div>
        </div>
    );
};



const Reviews = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const userName = useSelector((state) => state.user.currentUser?.name || "Anonymous");
  const userId = useSelector((state) => state.user.userId);

  useEffect(() => {
    async function fetchReviews() {
      setLoading(true);
      setError("");
      try {
        const res = await API.get(`/products/productreviews/${productId}`);
        setReviews(res.data || []);
      } catch (err) {
        setReviews([]);
        setError("Failed to load reviews. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await API.post(`/products/productreviews/${productId}`, {
        userId,
        userName,
        rating,
        comment: reviewText,
      });
      setReviewText("");
      setRating(5);
      // Refresh reviews after submit
      const res = await API.get(`/products/productreviews/${productId}`);
      setReviews(res.data || []);
    } catch (err) {
      setError("Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Error Message */}
      {error && <div className="text-red-500 mb-2">{error}</div>}

      {/* Add Review Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-semibold">Your Rating:</span>
          <select
            value={rating}
            onChange={e => setRating(Number(e.target.value))}
            className="border rounded p-1"
          >
            {[5,4,3,2,1].map(r => (
              <option key={r} value={r}>{r} Star{r > 1 && "s"}</option>
            ))}
          </select>
        </div>
        <textarea
          className="w-full border rounded p-2 mb-2"
          rows={3}
          placeholder="Write your review..."
          value={reviewText}
          onChange={e => setReviewText(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Review"}
        </button>
      </form>

      {/* Loading and Reviews List */}
      {loading ? (
        <div>Loading reviews...</div>
      ) : reviews.length === 0 ? (
        <div className="text-gray-500">No reviews yet.</div>
      ) : (
        reviews.map((review, idx) => (
          <div key={idx} className="border-b pb-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold">{review.userName}</span>
              <span className="text-yellow-500">
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </span>
            </div>
            <div className="text-gray-700">{review.comment}</div>
            <div className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</div>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductDetails;
