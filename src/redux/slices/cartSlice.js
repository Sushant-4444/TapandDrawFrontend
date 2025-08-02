import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [], // Array of products in the cart
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { productId, variantId, quantity } = action.payload;
      // Check if the product with the same variant already exists in the cart
      const existingProduct =state.products.find(
        (product) => String(product.productId) === String(productId) && String(product.variantId) === String(variantId)
      );

      if (existingProduct) {
        // If the product exists, update its quantity
        existingProduct.quantity += quantity;
      } else {
        // If the product doesn't exist, add it to the cart
        state.products.push({
          productId,
          variantId,
          quantity,
        });
      }
    },
    removeFromCart: (state, action) => {
      const { productId, variantId } = action.payload;

      // Filter out the product with the matching productId and variantId
      state.products = state.products.filter(
        (product) => !(product.productId === productId && product.variantId === variantId)
      );
    },
    updateQuantity: (state, action) => {
      const { productId, variantId, quantity } = action.payload;

      // Find the product and update its quantity
      const existingProduct = state.products.find(
        (product) => product.productId === productId && product.variantId === variantId
      );

      if (existingProduct) {
        existingProduct.quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.products = []; // Clear all products from the cart
    },
    setCartFromBackend: (state, action) => {
  state.products = action.payload; // payload should be an array of cart items
},

    
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart,setCartFromBackend } = cartSlice.actions;
export default cartSlice.reducer;