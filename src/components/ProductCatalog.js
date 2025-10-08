import React, { useState, useEffect } from "react";
import { ShoppingBag, Filter, Minus, Plus, X } from "lucide-react";
import CheckoutPage from "./CheckoutPage";
import { useNavigate } from "react-router-dom";

/* -------------------------
   Product Card
   ------------------------- */
const ProductCard = ({ product, onAddToCart }) => {
  const hasDiscount = product.discount > 0;
  const finalPrice = hasDiscount
    ? Math.round(product.originalPrice * (1 - product.discount / 100))
    : product.originalPrice;

  return (
    <div className="bg-white/60 backdrop-blur-sm border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transform transition duration-250 hover:-translate-y-1">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover"
        />
        {hasDiscount && (
          <div className="absolute top-3 right-3 bg-pink-50 text-pink-600 px-3 py-1 rounded-full text-xs font-semibold border border-pink-100">
            -{product.discount}%
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-1 truncate">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <div>
            {hasDiscount ? (
              <div className="flex items-baseline gap-2">
                <span className="text-base font-semibold text-gray-900">
                  Rp {finalPrice.toLocaleString()}
                </span>
                <span className="text-xs text-gray-400 line-through">
                  Rp {product.originalPrice.toLocaleString()}
                </span>
              </div>
            ) : (
              <span className="text-base font-semibold text-gray-900">
                Rp {finalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <div className="text-xs text-gray-500 px-2 py-1 rounded-full bg-gray-50 border border-gray-100">
            Stok {product.stock}
          </div>
        </div>

        <button
          onClick={() => onAddToCart({ ...product, price: finalPrice })}
          disabled={product.stock === 0}
          className="w-full py-2 rounded-lg text-sm font-medium transition-shadow duration-200
                     disabled:opacity-50 disabled:cursor-not-allowed
                     bg-white border border-gray-200 hover:shadow-sm"
        >
          {product.stock === 0 ? "Habis" : "Tambah"}
        </button>
      </div>
    </div>
  );
};

/* -------------------------
   Product Filter
   ------------------------- */
const ProductFilter = ({ categories, selectedCategory, onFilterChange }) => (
  <div className="flex flex-wrap gap-2">
    {categories.map((category) => (
      <button
        key={category}
        onClick={() => onFilterChange(category)}
        className={`text-sm px-3 py-1.5 rounded-full transition-colors duration-200
          ${
            selectedCategory === category
              ? "bg-pink-600 text-white shadow-sm"
              : "bg-white border border-gray-200 text-gray-700 hover:bg-pink-700 hover:text-white"
          }`}
      >
        {category}
      </button>
    ))}
  </div>
);

/* -------------------------
   Shopping Cart
   ------------------------- */
const ShoppingCart = ({
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  onCheckout,
  discountCode,
  onDiscountCodeChange,
  discountAmount,
}) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const total = subtotal - discountAmount;

  return (
    <div className="bg-white/70 backdrop-blur-sm border border-gray-100 rounded-2xl p-5 shadow-sm sticky top-6">
      <h3 className="text-base font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <ShoppingBag className="h-4 w-4 text-gray-800" />
        Keranjang
      </h3>

      {cartItems.length === 0 ? (
        <p className="text-xs text-gray-500 text-center py-8">
          Keranjang masih kosong
        </p>
      ) : (
        <>
          <div className="space-y-3 mb-4 max-h-52 overflow-y-auto">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-2 rounded-lg border border-gray-100"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    Rp {item.price.toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="w-7 h-7 grid place-items-center rounded-full border border-gray-200 text-gray-600 text-xs"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <div className="w-6 text-center text-sm">{item.quantity}</div>
                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="w-7 h-7 grid place-items-center rounded-full border border-gray-200 text-gray-600 text-xs"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="mb-3">
            <input
              type="text"
              value={discountCode}
              onChange={(e) => onDiscountCodeChange(e.target.value)}
              placeholder="Kode diskon"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white"
            />
            {discountAmount > 0 && (
              <p className="text-xs text-green-600 mt-1">Diskon diterapkan</p>
            )}
          </div>

          <div className="border-t pt-3">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Subtotal</span>
              <span>Rp {subtotal.toLocaleString()}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex justify-between text-sm text-green-600 mb-1">
                <span>Diskon</span>
                <span>-Rp {discountAmount.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between text-sm font-semibold text-gray-900">
              <span>Total</span>
              <span>Rp {total.toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={onCheckout}
            className="w-full mt-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:opacity-95"
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
};

/* -------------------------
   Main Catalog
   ------------------------- */
const ProductCatalog = () => {
  const navigate = useNavigate();
  const [products] = useState([
    // 🌸 Minimalis (4)
    {
      id: 1,
      name: "Soft Nude Minimalist Nails",
      originalPrice: 45000,
      discount: 30,
      category: "Minimalis",
      image:
        "https://i.pinimg.com/736x/de/da/75/deda75f6d22bf7435d09f8d3f7b7da28.jpg",
      description:
        "Desain kuku simpel dengan nuansa nude lembut, cocok untuk tampilan elegan sehari-hari.",
      stock: 6,
    },
    {
      id: 2,
      name: "Blush Pink Simplicity",
      originalPrice: 50000,
      discount: 25,
      category: "Minimalis",
      image:
        "https://i.pinimg.com/736x/ce/f2/ac/cef2acc13b7cd8167cea7c1b384e46e4.jpg",
      description:
        "Sentuhan pink lembut dengan desain polos berkelas untuk tampilan bersih dan feminin.",
      stock: 7,
    },
    {
      id: 3,
      name: "Matte Calm Nude Set",
      originalPrice: 60000,
      discount: 20,
      category: "Minimalis",
      image:
        "https://i.pinimg.com/736x/78/bf/a5/78bfa5a7c8e67bfa4983b8590c184e67.jpg",
      description:
        "Warna matte lembut dengan nuansa natural untuk gaya minimalis yang timeless.",
      stock: 9,
    },
    {
      id: 4,
      name: "Rose Beige Serenity",
      originalPrice: 55000,
      discount: 15,
      category: "Minimalis",
      image:
        "https://i.pinimg.com/736x/20/ed/72/20ed72946d2980fbe8ce13a18aaedce6.jpg",
      description:
        "Kuku berwarna rose beige lembut dengan desain simpel, cocok untuk tampilan profesional.",
      stock: 4,
    },

    // 🍋 Fresh (4)
    {
      id: 5,
      name: "Citrus Summer Glow",
      originalPrice: 90000,
      discount: 40,
      category: "Fresh",
      image:
        "https://i.pinimg.com/736x/dd/52/59/dd52594179e1abbf0cfb3be928ee02c8.jpg",
      description:
        "Desain kuku cerah dengan kombinasi lemon dan oranye, memberi kesan segar sepanjang hari.",
      stock: 8,
    },
    {
      id: 6,
      name: "Apple Blossom Shine",
      originalPrice: 75000,
      discount: 35,
      category: "Fresh",
      image:
        "https://i.pinimg.com/736x/eb/ec/a8/ebeca8dfc3b83cc168958a8ded4b6a9d.jpg",
      description:
        "Kombinasi merah apel dan glitter lembut, membuat jari tampak cerah dan segar.",
      stock: 6,
    },
    {
      id: 7,
      name: "Berry Fresh Touch",
      originalPrice: 82000,
      discount: 30,
      category: "Fresh",
      image:
        "https://i.pinimg.com/736x/57/11/8b/57118b70113902839657b0d0032d82fb.jpg",
      description:
        "Desain pink-berry segar dengan aksen halus untuk tampilan cheerful dan youthful.",
      stock: 10,
    },
    {
      id: 8,
      name: "Minty Cool Breeze",
      originalPrice: 89000,
      discount: 25,
      category: "Fresh",
      image:
        "https://i.pinimg.com/736x/25/d5/85/25d58540fa8e455f3bcc842239ed775b.jpg",
      description:
        "Nuansa hijau mint lembut memberi kesan bersih dan segar seperti musim semi.",
      stock: 7,
    },

    // 💫 Unik (4)
    {
      id: 9,
      name: "Kawaii Dream Tips",
      originalPrice: 100000,
      discount: 45,
      category: "Unik",
      image:
        "https://i.pinimg.com/736x/11/c9/c1/11c9c1391aaeac5cec2a556698336f6a.jpg",
      description:
        "Inspirasi budaya Jepang dengan desain pastel kawaii yang manis dan menawan.",
      stock: 5,
    },
    {
      id: 10,
      name: "Galaxy Pop Nails",
      originalPrice: 120000,
      discount: 30,
      category: "Unik",
      image:
        "https://i.pinimg.com/736x/45/84/26/458426d6ef9efc52894d9d076a371e98.jpg",
      description:
        "Desain futuristik penuh warna, menciptakan gaya funky ala pop culture masa kini.",
      stock: 3,
    },
    {
      id: 11,
      name: "Fish Glaze",
      originalPrice: 95000,
      discount: 20,
      category: "Unik",
      image:
        "https://i.pinimg.com/736x/c2/10/ea/c210ea9d7e33327005741d3dbef17f37.jpg",
      description:
        "Gaya modern dengan sentuhan metalik, cocok untuk kamu yang berani tampil beda.",
      stock: 6,
    },
    {
      id: 12,
      name: "Anime Aesthetic Set",
      originalPrice: 99000,
      discount: 35,
      category: "Unik",
      image:
        "https://i.pinimg.com/736x/1f/0b/44/1f0b44d2e0610ba087d38eee734549e5.jpg",
      description:
        "Warna cerah dan karakter imut ala anime, mencerminkan jiwa playful dan kreatifmu.",
      stock: 9,
    },

    // 🌀 Aneh (4)
    {
      id: 13,
      name: "Slay Kunsti Nails",
      originalPrice: 89000,
      discount: 15,
      category: "Aneh",
      image:
        "https://i.pinimg.com/736x/d7/dd/c4/d7ddc4665fb8f90a46c98a09be126b29.jpg",
      description:
        "Desain swirl abstrak dengan gradasi warna galaksi yang unik dan memikat.",
      stock: 6,
    },
    {
      id: 14,
      name: "Ung GRR Nails",
      originalPrice: 110000,
      discount: 20,
      category: "Aneh",
      image:
        "https://i.pinimg.com/736x/b6/30/c1/b630c10aed2b3af0ab329966a0870e8e.jpg",
      description:
        "Warna glitch metalik futuristik untuk tampilan eksentrik yang tidak biasa.",
      stock: 5,
    },
    {
      id: 15,
      name: "Mini Nails",
      originalPrice: 98000,
      discount: 30,
      category: "Aneh",
      image:
        "https://i.pinimg.com/736x/eb/5a/4e/eb5a4e67e06af24eae62c47907ef76dc.jpg",
      description:
        "Kombinasi tekstur 3D dengan warna berani, bikin kuku tampak artistik dan nyentrik.",
      stock: 8,
    },
    {
      id: 16,
      name: "Tuyuls Nails",
      originalPrice: 87000,
      discount: 25,
      category: "Aneh",
      image:
        "https://i.pinimg.com/736x/f6/f4/17/f6f41713d7919b31672e7bc8a40f4074.jpg",
      description:
        "Desain neon abstrak yang glowing di gelap, untuk tampilan nyala dan edgy.",
      stock: 7,
    },

    // 🧸 Cute (4)
    {
      id: 17,
      name: "Cherry Candy Tips",
      originalPrice: 80000,
      discount: 40,
      category: "Cute",
      image:
        "https://i.pinimg.com/736x/c0/bb/c9/c0bbc900e5f07a5fde6a5aad620c1f0f.jpg",
      description:
        "Kombinasi merah muda dan glitter yang manis seperti permen ceri.",
      stock: 6,
    },
    {
      id: 18,
      name: "Dreamy Bunny Set",
      originalPrice: 95000,
      discount: 30,
      category: "Cute",
      image:
        "https://i.pinimg.com/736x/46/53/80/4653802365d07a66c3665977d864e96d.jpg",
      description:
        "Kuku dengan desain kelinci pastel yang menggemaskan dan lembut di mata.",
      stock: 5,
    },
    {
      id: 19,
      name: "Sweet Strawberry Nails",
      originalPrice: 90000,
      discount: 25,
      category: "Cute",
      image:
        "https://i.pinimg.com/736x/03/c4/8b/03c48b547f359c3b1a5ff75d3b6423d8.jpg",
      description:
        "Motif stroberi pink pastel yang membuat tampilanmu segar dan imut.",
      stock: 9,
    },
    {
      id: 20,
      name: "Cotton Candy Dream",
      originalPrice: 87000,
      discount: 35,
      category: "Cute",
      image:
        "https://i.pinimg.com/736x/3b/1b/02/3b1b02f22b695312253741e2492104a7.jpg",
      description:
        "Desain warna pastel campuran biru dan pink seperti permen kapas manis.",
      stock: 4,
    },

    // 💎 Elegan (4)
    {
      id: 21,
      name: "Golden Luxe Nails",
      originalPrice: 120000,
      discount: 30,
      category: "Elegan",
      image:
        "https://i.pinimg.com/736x/60/af/3f/60af3fd2d67ab23521f5782808373155.jpg",
      description:
        "Kuku dengan aksen emas berkilau yang menambah kesan mewah dan classy.",
      stock: 5,
    },
    {
      id: 22,
      name: "Pearl Glaze Set",
      originalPrice: 110000,
      discount: 25,
      category: "Elegan",
      image:
        "https://i.pinimg.com/736x/f0/48/73/f04873a72b38535e644b1572303aee28.jpg",
      description:
        "Lapisan glossy lembut seperti mutiara, elegan dan feminin untuk acara formal.",
      stock: 6,
    },
    {
      id: 23,
      name: "Midnight Velvet",
      originalPrice: 130000,
      discount: 35,
      category: "Elegan",
      image:
        "https://i.pinimg.com/736x/32/22/5d/32225d99484bd3d2c70a8dd46fd0f4ea.jpg",
      description:
        "Nuansa hitam velvet dengan aksen perak untuk tampilan glamor nan elegan.",
      stock: 3,
    },
    {
      id: 24,
      name: "Crystal Nude Ombre",
      originalPrice: 125000,
      discount: 20,
      category: "Elegan",
      image:
        "https://i.pinimg.com/736x/fd/cc/89/fdcc890890cf123aeaeb8ab6dd1b4dc9.jpg",
      description:
        "Gradasi nude lembut dengan taburan kristal kecil untuk sentuhan mewah.",
      stock: 7,
    },
  ]);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const discountCodes = {
    DISKON10: { percentage: 10 },
    HEMAT50: { percentage: 50 },
  };

  // ⬇️ Simpan & muat keranjang per user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const savedCart =
        JSON.parse(localStorage.getItem(`cart_${user.email}`)) || [];
      setCart(savedCart);
    }
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
  }, [cart]);

  const handleFilterChange = (category) => {
    setSelectedCategory(category);
    setFilteredProducts(
      category === "All"
        ? products
        : products.filter((p) => p.category === category)
    );
  };

  const addToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Login dulu sebelum menambahkan produk 💅");
      navigate("/login");
      return;
    }

    setCart((prev) => {
      const exist = prev.find((i) => i.id === product.id);
      let updatedCart;

      if (exist) {
        if (exist.quantity >= product.stock) {
          alert(`Maaf, stok hanya ${product.stock} item!`);
          return prev;
        }
        updatedCart = prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        updatedCart = [...prev, { ...product, quantity: 1 }];
      }

      // ✅ buka panel keranjang otomatis
      setIsCartOpen(true);

      return updatedCart;
    });
  };

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, i.quantity + change) } : i
      )
    );
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  const goToCheckout = () => {
    if (!cart.length) {
      alert("Keranjang masih kosong!");
      return;
    }
    setShowCheckout(true);
  };

  const calculateDiscount = () => {
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const code = discountCodes[discountCode.toUpperCase()];
    setDiscountAmount(
      code ? Math.round(subtotal * (code.percentage / 100)) : 0
    );
  };

  useEffect(() => calculateDiscount(), [cart, discountCode]);

  if (showCheckout)
    return (
      <CheckoutPage
        cartItems={cart}
        onBackToCatalog={() => setShowCheckout(false)}
        onClearCart={() => setCart([])}
        discountAmount={discountAmount}
        discountCode={discountCode}
      />
    );

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <section id="catalog" className="py-20 bg-pink-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold text-pink-800 mb-1">Katalog</h2>
          <p className="text-sm text-pink-600">
            Produk kuku palsu — pinky, gemoy, elegan 💅
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <ProductFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onFilterChange={handleFilterChange}
          />
          <button
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-600 text-white text-sm shadow-sm hover:bg-pink-700 transition"
          >
            <ShoppingBag className="h-4 w-4" />
            Keranjang ({totalItems})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Filter className="h-12 w-12 text-pink-400 mx-auto mb-4" />
            <p className="text-pink-600">Tidak ada produk ditemukan</p>
          </div>
        )}

        {isCartOpen && (
          <div className="fixed right-6 bottom-6 w-80 bg-white rounded-2xl shadow-lg border border-pink-100">
            <div className="p-4">
              <ShoppingCart
                cartItems={cart}
                onRemoveItem={removeFromCart}
                onUpdateQuantity={updateQuantity}
                onCheckout={goToCheckout}
                discountCode={discountCode}
                onDiscountCodeChange={setDiscountCode}
                discountAmount={discountAmount}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductCatalog;
