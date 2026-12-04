import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { DEMO_PRODUCTS } from "../data/farmData";
import type { UIStrings } from "../i18n/translations";
import type { CartItem, DemoOrder, LanguageCode } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  t: UIStrings;
  language: LanguageCode;
  cart: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceDemoOrder: (order: DemoOrder) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  t,
  language,
  cart,
  onUpdateQty,
  onRemoveItem,
  onPlaceDemoOrder,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [villageCity, setVillageCity] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "upi-demo">("cod");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const detailedItems = cart
    .map((item) => {
      const product = DEMO_PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        product,
        quantity: item.quantity,
        lineTotal: product.priceInr * item.quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = detailedItems.reduce((sum, entry) => sum + entry.lineTotal, 0);

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (detailedItems.length === 0) return;
    if (customerName.trim().length < 2) {
      setFormError("Please enter farmer name (at least 2 characters).");
      return;
    }
    if (villageCity.trim().length < 2) {
      setFormError("Please enter village or district name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setFormError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const orderId = `FS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: DemoOrder = {
      id: orderId,
      items: detailedItems.map((d) => ({
        productId: d.product.id,
        name: d.product.name[language],
        quantity: d.quantity,
        priceInr: d.product.priceInr,
      })),
      totalInr: subtotal,
      customerName: customerName.trim(),
      villageCity: villageCity.trim(),
      phone: phone.trim(),
      paymentMethod,
      createdAt: new Date().toISOString(),
    };

    onPlaceDemoOrder(newOrder);
    setConfirmedOrderId(orderId);
    setCustomerName("");
    setVillageCity("");
    setPhone("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#132A19]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.marketplace.cartTitle}
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-xl border-l border-[#1F4D2B]/15">
        <div className="px-5 py-4 border-b border-[#1F4D2B]/12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1F4D2B]" />
            <h2 className="font-display font-bold text-lg text-[#132A19]">
              {t.marketplace.cartTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrderId(null);
              onClose();
            }}
            aria-label="Close cart"
            className="w-9 h-9 rounded-lg border border-[#1F4D2B]/15 flex items-center justify-center text-[#1F4D2B] hover:bg-[#EAF3E4] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {confirmedOrderId ? (
            <div className="rounded-2xl bg-[#EAF3E4] border border-[#5C9A3C]/40 p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#1F4D2B] mx-auto" />
              <p className="font-display font-bold text-base text-[#1F4D2B]">
                {t.marketplace.orderConfirmed}
              </p>
              <p className="text-xs font-mono text-[#132A19]">
                Demo Order ID: {confirmedOrderId}
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrderId(null);
                  onClose();
                }}
                className="px-4 py-2 rounded-lg bg-[#1F4D2B] text-white text-xs font-semibold cursor-pointer"
              >
                {t.marketplace.browseProducts}
              </button>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <ShoppingBag className="w-10 h-10 text-[#5C9A3C]/60 mx-auto" />
              <p className="text-sm text-[#132A19]/75 leading-relaxed">
                {t.marketplace.emptyCart}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-[#1F4D2B] text-white text-xs font-semibold cursor-pointer"
              >
                {t.marketplace.browseProducts}
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {detailedItems.map(({ product, quantity, lineTotal }) => (
                  <div
                    key={product.id}
                    className="rounded-xl border border-[#1F4D2B]/12 p-3.5 flex items-center justify-between gap-3 bg-[#FAFDF8]"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#132A19] truncate">
                        {product.name[language]}
                      </h3>
                      <p className="text-xs text-[#132A19]/65 tabular-nums">
                        ₹{product.priceInr} × {quantity} ={" "}
                        <span className="font-semibold text-[#1F4D2B]">₹{lineTotal}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="w-7 h-7 rounded-md border border-[#1F4D2B]/20 bg-white flex items-center justify-center text-[#1F4D2B] hover:bg-[#EAF3E4] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="w-7 h-7 rounded-md border border-[#1F4D2B]/20 bg-white flex items-center justify-center text-[#1F4D2B] hover:bg-[#EAF3E4] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Remove product"
                        onClick={() => onRemoveItem(product.id)}
                        className="w-7 h-7 rounded-md text-red-700 hover:bg-red-50 flex items-center justify-center ml-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#EAF3E4]/70 border border-[#1F4D2B]/15 p-4 space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#132A19]/80">
                  <span>{t.marketplace.subtotal}</span>
                  <span className="tabular-nums font-medium">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-base font-bold text-[#1F4D2B] pt-2 border-t border-[#1F4D2B]/12">
                  <span>{t.marketplace.total}</span>
                  <span className="tabular-nums">₹{subtotal}</span>
                </div>
              </div>

              <form onSubmit={handleSubmitOrder} className="space-y-3 pt-2 border-t border-[#1F4D2B]/12">
                <h3 className="font-display font-semibold text-sm text-[#1F4D2B]">
                  {t.marketplace.checkoutTitle}
                </h3>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.marketplace.nameLabel}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 text-sm focus:outline-none focus:border-[#1F4D2B]"
                  required
                />

                <input
                  type="text"
                  value={villageCity}
                  onChange={(e) => setVillageCity(e.target.value)}
                  placeholder={t.marketplace.villageLabel}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 text-sm focus:outline-none focus:border-[#1F4D2B]"
                  required
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.marketplace.phoneLabel}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 text-sm focus:outline-none focus:border-[#1F4D2B]"
                  required
                />

                <div>
                  <label className="block text-xs font-medium text-[#1F4D2B] mb-1">
                    {t.marketplace.paymentLabel}
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as "cod" | "upi-demo")}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F4D2B]/20 bg-white text-sm"
                  >
                    <option value="cod">{t.marketplace.codOption}</option>
                    <option value="upi-demo">{t.marketplace.upiOption}</option>
                  </select>
                </div>

                {formError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#F0B429] text-[#132A19] text-sm font-bold hover:bg-[#e0a61d] transition-colors cursor-pointer"
                >
                  {t.marketplace.placeOrder}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
