import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  ArrowLeft,
  Package,
  CreditCard,
  Truck,
  CheckCircle,
  ArrowRight,
  X,
} from "lucide-react";

/**
 * Multi-step CheckoutPage
 * - Steps: Shipping -> Payment -> Review -> Complete
 * - Props: cartItems, onBackToCatalog, onClearCart
 *
 * Note: This is UI-only (mock payment). Keep real payment integration separate.
 */

const currency = (value) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(value);

const StepBadge = ({ step, current }) => (
  <div
    className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold
      ${step === current ? "bg-pink-500 text-white shadow" : step < current ? "bg-pink-100 text-pink-600" : "bg-white text-gray-400 border border-gray-200"}`}
  >
    {step}
  </div>
);

const Input = ({ label, name, value, onChange, placeholder, required = false, type = "text" }) => (
  <label className="block">
    <div className="text-xs text-gray-600 mb-1 flex items-center justify-between">
      <span>{label}</span>
      {required && <span className="text-pink-500 text-xs">* wajib</span>}
    </div>
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-pink-300 bg-white"
    />
  </label>
);

const PaymentOption = ({ id, label, subtitle, selected, onSelect, Icon }) => (
  <button
    type="button"
    onClick={() => onSelect(id)}
    className={`w-full flex items-center gap-3 p-3 rounded-lg border transition ${
      selected ? "border-pink-400 bg-pink-50 shadow-sm" : "border-gray-200 hover:border-gray-300"
    }`}
  >
    {Icon && <Icon className="w-5 h-5 text-pink-500" />}
    <div className="text-left">
      <div className="text-sm font-medium text-gray-800">{label}</div>
      {subtitle && <div className="text-xs text-gray-500">{subtitle}</div>}
    </div>
  </button>
);

const OrderItem = ({ item }) => (
  <div className="flex items-center gap-3">
    <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg border border-gray-100" />
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium text-gray-800 truncate">{item.name}</div>
      <div className="text-xs text-gray-500">Rp {item.price.toLocaleString()} × {item.quantity}</div>
    </div>
    <div className="text-sm font-semibold text-gray-900">Rp {(item.price * item.quantity).toLocaleString()}</div>
  </div>
);

const CheckoutPage = ({ cartItems = [], onBackToCatalog, onClearCart, discountAmount = 0, discountCode = '' }) => {
  // step: 1 shipping, 2 payment, 3 review, 4 complete
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [orderId, setOrderId] = useState(null);

  // shipping info
  const [shipping, setShipping] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    note: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("credit-card"); // credit-card | qris | cod
  const [cardInfo, setCardInfo] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    holder: "",
  });

  // pricing
  const subtotal = cartItems?.reduce?.((sum, item) => sum + (item.price * item.quantity), 0) || 0;
  const shippingCost = subtotal > 500000 ? 0 : 25000;
  const total = subtotal + shippingCost;

  // validations
  const isShippingValid = shipping.name && shipping.email && shipping.phone && shipping.address;
  const isPaymentValid =
    (paymentMethod === "credit-card" && cardInfo.cardNumber && cardInfo.expiry && cardInfo.cvv && cardInfo.holder) ||
    paymentMethod === "qris" ||
    paymentMethod === "cod";

  // helpers
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShipping((p) => ({ ...p, [name]: value }));
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardInfo((p) => ({ ...p, [name]: value }));
  };

  // go to next step with validation
  const next = () => {
    if (step === 1 && !isShippingValid) {
      alert("Lengkapi data pengiriman terlebih dahulu (nama, email, telepon, alamat).");
      return;
    }
    if (step === 2 && !isPaymentValid) {
      alert("Pilih & lengkapi metode pembayaran.");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const back = () => setStep((s) => Math.max(1, s - 1));

  // place order (mock)
  const placeOrder = async () => {
    if (!isShippingValid || !isPaymentValid) {
      alert("Data belum lengkap.");
      return;
    }
    setProcessing(true);
    // simulate API
    setTimeout(() => {
      const generated = `ODR-${Date.now().toString().slice(-6)}`;
      setOrderId(generated);
      setProcessing(false);
      setStep(4);
      onClearCart && onClearCart();
    }, 1600);
  };

  useEffect(() => {
    // reset card when payment method changes to non-card
    if (paymentMethod !== "credit-card") setCardInfo({ cardNumber: "", expiry: "", cvv: "", holder: "" });
  }, [paymentMethod]);

  // Render Step Content
  return (
    <section className="py-12 bg-pink-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <button onClick={onBackToCatalog} className="text-sm text-gray-600 hover:text-gray-800 flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Kembali ke Katalog
            </button>
            <h1 className="text-2xl font-semibold text-gray-900 mt-3">Selesaikan Pesanan</h1>
            <p className="text-sm text-gray-600 mt-1">Langkah cepat: Isi data → Pilih pembayaran → Konfirmasi</p>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <div className="text-xs text-gray-500">Step</div>
            <div className="flex items-center gap-3 bg-white/60 p-2 rounded-lg border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3">
                <StepBadge step={1} current={step} />
                <div className="text-xs text-gray-600">Shipping</div>
              </div>
              <div className="w-px h-6 bg-gray-200" />
              <div className="flex items-center gap-3">
                <StepBadge step={2} current={step} />
                <div className="text-xs text-gray-600">Payment</div>
              </div>
              <div className="w-px h-6 bg-gray-200" />
              <div className="flex items-center gap-3">
                <StepBadge step={3} current={step} />
                <div className="text-xs text-gray-600">Review</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* LEFT: Forms / Steps (span 2) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Shipping */}
            <div
              className={`bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-transform ${
                step === 1 ? "scale-100" : "opacity-60"
              }`}
              aria-hidden={step !== 1}
            >
              <div className="flex items-center gap-3 mb-4">
                <Package className="w-5 h-5 text-pink-500" />
                <h2 className="text-lg font-medium text-gray-900">Informasi Pengiriman</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <Input label="Nama Lengkap" name="name" value={shipping.name} onChange={handleShippingChange} placeholder="Nama penerima" required />
                <Input label="Email" name="email" value={shipping.email} onChange={handleShippingChange} placeholder="email@domain.com" type="email" required />
                <Input label="Telepon" name="phone" value={shipping.phone} onChange={handleShippingChange} placeholder="0812xxxx" required />
                <Input label="Kota" name="city" value={shipping.city} onChange={handleShippingChange} placeholder="Kabupaten / Kota" />
                <div className="sm:col-span-2">
                  <label className="block">
                    <div className="text-xs text-gray-600 mb-1">Alamat Lengkap <span className="text-pink-500 text-xs">*</span></div>
                    <textarea name="address" rows="3" value={shipping.address} onChange={handleShippingChange} placeholder="Jalan / RT / RW / Kelurahan" required className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:ring-1 focus:ring-pink-300 bg-white" />
                  </label>
                </div>
                <Input label="Kode Pos" name="postalCode" value={shipping.postalCode} onChange={handleShippingChange} placeholder="Kode pos" />
                <div className="sm:col-span-2">
                  <label className="block">
                    <div className="text-xs text-gray-600 mb-1">Catatan (opsional)</div>
                    <input name="note" value={shipping.note} onChange={handleShippingChange} placeholder="Contoh: antar jam 9-12" className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white" />
                  </label>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button type="button" onClick={() => back()} className="text-sm text-gray-600 hover:underline flex items-center gap-2">
                  <X className="w-4 h-4" /> Batal
                </button>
                <div className="flex gap-3">
                  <button type="button" onClick={next} className="px-4 py-2 rounded-lg bg-pink-500 text-white font-medium shadow-sm hover:bg-pink-600">
                    Lanjut ke Pembayaran <ArrowRight className="w-4 h-4 inline-block ml-1" />
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2: Payment */}
            <div
              className={`bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-transform ${step === 2 ? "scale-100" : "opacity-60"}`}
              aria-hidden={step !== 2}
            >
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-5 h-5 text-pink-500" />
                <h2 className="text-lg font-medium text-gray-900">Metode Pembayaran</h2>
              </div>

              <div className="grid gap-3">
                <PaymentOption
                  id="credit-card"
                  label="Kartu Kredit / Debit"
                  subtitle="Pembayaran via kartu (mock)"
                  selected={paymentMethod === "credit-card"}
                  onSelect={setPaymentMethod}
                  Icon={CreditCard}
                />
                <PaymentOption
                  id="qris"
                  label="QR (QRIS)"
                  subtitle="Scan QR untuk bayar lewat e-wallet"
                  selected={paymentMethod === "qris"}
                  onSelect={setPaymentMethod}
                  Icon={Truck}
                />
                <PaymentOption
                  id="cod"
                  label="Bayar di Tempat (COD)"
                  subtitle="Bayar saat diterima (kurir). Opsi terbatas."
                  selected={paymentMethod === "cod"}
                  onSelect={setPaymentMethod}
                  Icon={Truck}
                />
              </div>

              {paymentMethod === "credit-card" && (
                <div className="mt-4 grid sm:grid-cols-2 gap-3">
                  <Input label="Nomor Kartu" name="cardNumber" value={cardInfo.cardNumber} onChange={handleCardChange} placeholder="1234 5678 9012 3456" />
                  <Input label="Nama pada Kartu" name="holder" value={cardInfo.holder} onChange={handleCardChange} placeholder="NAMA SESUAI KARTU" />
                  <Input label="Masa Berlaku (MM/YY)" name="expiry" value={cardInfo.expiry} onChange={handleCardChange} placeholder="MM/YY" />
                  <Input label="CVV" name="cvv" value={cardInfo.cvv} onChange={handleCardChange} placeholder="123" />
                </div>
              )}

              <div className="mt-4 flex items-center justify-between">
                <button type="button" onClick={back} className="px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-700">Kembali</button>
                <button type="button" onClick={next} className="px-4 py-2 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-600">Lanjut ke Review</button>
              </div>
            </div>

            {/* Step 3: Review */}
            <div className={`bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-transform ${step === 3 ? "scale-100" : "opacity-60"}`} aria-hidden={step !== 3}>
              <div className="flex items-center gap-3 mb-4">
                <Truck className="w-5 h-5 text-pink-500" />
                <h2 className="text-lg font-medium text-gray-900">Review Pesanan</h2>
              </div>

              <div className="space-y-3">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div className="text-sm text-gray-600 mb-2 font-medium">Alamat Pengiriman</div>
                  <div className="text-sm text-gray-800">{shipping.name || "-"}</div>
                  <div className="text-sm text-gray-600">{shipping.address || "-"}, {shipping.city || ""} {shipping.postalCode ? `· ${shipping.postalCode}` : ""}</div>
                  <div className="text-sm text-gray-600">{shipping.phone || ""} · {shipping.email || ""}</div>
                  {shipping.note && <div className="text-xs text-gray-500 mt-1">Catatan: {shipping.note}</div>}
                </div>

                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div className="text-sm text-gray-600 mb-2 font-medium">Metode Pembayaran</div>
                  <div className="text-sm text-gray-800">{paymentMethod === "credit-card" ? "Kartu Kredit/Debit" : paymentMethod === "qris" ? "QRIS" : "Bayar di Tempat (COD)"}</div>
                  {paymentMethod === "credit-card" && <div className="text-xs text-gray-500 mt-1">•••• •••• •••• {cardInfo.cardNumber.slice(-4)}</div>}
                </div>

                <div className="space-y-3">
                  {cartItems.map((it) => (
                    <div key={it.id} className="p-3 rounded-lg border border-gray-100 bg-white">
                      <OrderItem item={it} />
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-gray-100">
                  <div className="flex justify-between items-center mt-3">
                    <div className="text-sm text-gray-600">Subtotal</div>
                    <div className="text-sm font-medium text-gray-900">{currency(subtotal)}</div>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="text-sm text-gray-600">Ongkir</div>
                    <div className="text-sm font-medium text-gray-900">{shippingCost === 0 ? "Gratis" : currency(shippingCost)}</div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <div className="text-sm font-semibold text-gray-800">Total</div>
                    <div className="text-lg font-bold text-gray-900">{currency(total)}</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button onClick={back} className="px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-700">Kembali</button>
                <button onClick={placeOrder} disabled={processing} className="px-4 py-2 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-600">
                  {processing ? "Memproses..." : `Bayar Sekarang · ${currency(total)}`}
                </button>
              </div>
            </div>

            {/* Step 4: Complete */}
            {step === 4 && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="bg-pink-50 rounded-full p-3">
                    <CheckCircle className="w-6 h-6 text-pink-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Pesanan Berhasil!</h3>
                    <p className="text-sm text-gray-600 mt-1">Terima kasih — pesananmu sudah kami terima.</p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="text-sm text-gray-600">No. Pesanan</div>
                  <div className="text-sm font-medium text-gray-900">{orderId || "-"}</div>

                  <div className="pt-3">
                    <div className="text-sm text-gray-600">Rincian:</div>
                    <div className="mt-2 space-y-2">
                      {cartItems.length === 0 ? (
                        <div className="text-sm text-gray-500">(keranjang kosong)</div>
                      ) : (
                        cartItems.map((it) => (
                          <div key={it.id} className="flex items-center justify-between text-sm text-gray-800">
                            <div>{it.name} × {it.quantity}</div>
                            <div>Rp {(it.price * it.quantity).toLocaleString()}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex justify-between text-sm text-gray-600">
                      <div>Subtotal</div>
                      <div>{currency(subtotal)}</div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 mt-1">
                      <div>Ongkir</div>
                      <div>{shippingCost === 0 ? "Gratis" : currency(shippingCost)}</div>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-gray-900 mt-2">
                      <div>Total</div>
                      <div>{currency(total)}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex gap-3">
                  <button onClick={() => { setStep(1); setOrderId(null); }} className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-700">Buat Pesanan Baru</button>
                  <button onClick={onBackToCatalog} className="px-4 py-2 rounded-lg bg-pink-500 text-white text-sm">Kembali ke Katalog</button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Summary */}
          <aside className="space-y-4">
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-pink-50 p-2 rounded-md">
                  <Package className="w-5 h-5 text-pink-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Ringkasan Pesanan</div>
                  <div className="text-sm font-medium text-gray-900">{cartItems.length} item</div>
                </div>
              </div>

              <div className="space-y-3">
                {cartItems.map((it) => (
                  <div key={it.id} className="flex items-start gap-3">
                    <img src={it.image} alt={it.name} className="w-12 h-12 object-cover rounded-md border border-gray-100" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-gray-800 truncate">{it.name}</div>
                      <div className="text-xs text-gray-500">Rp {it.price.toLocaleString()} × {it.quantity}</div>
                    </div>
                    <div className="text-sm font-medium text-gray-900">Rp {(it.price * it.quantity).toLocaleString()}</div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 mt-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <div>Subtotal</div>
                  <div>{currency(subtotal)}</div>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mt-1">
                  <div>Ongkir</div>
                  <div>{shippingCost === 0 ? "Gratis" : currency(shippingCost)}</div>
                </div>
                <div className="flex justify-between text-sm font-semibold text-gray-900 mt-3">
                  <div>Total</div>
                  <div>{currency(total)}</div>
                </div>
              </div>

              {/* quick CTA */}
              {step < 4 && (
                <div className="mt-4">
                  <button onClick={() => setStep(Math.min(3, step + 1))} className="w-full px-3 py-2 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-600">
                    {(step === 1 && "Lanjut ke Pembayaran") || (step === 2 && "Lihat Ringkasan") || "Konfirmasi"}
                  </button>
                </div>
              )}
            </div>

            {/* shipping policy */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 text-xs text-gray-600">
              <div className="font-medium text-gray-800 mb-2">Informasi Pengiriman</div>
              <div>Ongkir standar: Rp 25.000 (gratis di atas Rp 500.000)</div>
              <div className="mt-2">Estimasi kirim: 2–4 hari kerja</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

CheckoutPage.propTypes = {
  cartItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      originalPrice: PropTypes.number,
      image: PropTypes.string,
      quantity: PropTypes.number.isRequired,
    })
  ).isRequired,
  onBackToCatalog: PropTypes.func.isRequired,
  onClearCart: PropTypes.func.isRequired,
};

export default CheckoutPage;
