// Cart is stored in session (no database collection needed for cart)

// Initialize cart in session if not exists
const initCart = (req) => {
  if (!req.session.cart) {
    req.session.cart = [];
  }
};

// Get cart items
exports.getCart = (req, res) => {
  initCart(req);
  const cart = req.session.cart;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ success: true, cart, total, itemCount: cart.reduce((sum, item) => sum + item.quantity, 0) });
};

// Add item to cart
exports.addToCart = (req, res) => {
  initCart(req);
  const { productId, name, price, image, quantity = 1 } = req.body;

  if (!productId || !name || price === undefined) {
    return res.status(400).json({ success: false, message: 'Product details are required' });
  }

  const existingItem = req.session.cart.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += parseInt(quantity, 10);
  } else {
    req.session.cart.push({
      productId,
      name,
      price: parseFloat(price),
      image,
      quantity: parseInt(quantity, 10),
    });
  }

  const itemCount = req.session.cart.reduce((sum, item) => sum + item.quantity, 0);
  res.json({ success: true, message: 'Added to cart', cart: req.session.cart, itemCount });
};

// Update cart item quantity
exports.updateCartItem = (req, res) => {
  initCart(req);
  const { productId } = req.params;
  const { quantity } = req.body;

  const item = req.session.cart.find((i) => i.productId === productId);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found in cart' });
  }

  if (quantity <= 0) {
    req.session.cart = req.session.cart.filter((i) => i.productId !== productId);
  } else {
    item.quantity = parseInt(quantity, 10);
  }

  const total = req.session.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = req.session.cart.reduce((sum, i) => sum + i.quantity, 0);
  res.json({ success: true, cart: req.session.cart, total, itemCount });
};

// Remove item from cart
exports.removeFromCart = (req, res) => {
  initCart(req);
  const { productId } = req.params;

  req.session.cart = req.session.cart.filter((item) => item.productId !== productId);

  const total = req.session.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = req.session.cart.reduce((sum, item) => sum + item.quantity, 0);
  res.json({ success: true, message: 'Item removed', cart: req.session.cart, total, itemCount });
};

// Clear entire cart
exports.clearCart = (req, res) => {
  req.session.cart = [];
  res.json({ success: true, message: 'Cart cleared' });
};
