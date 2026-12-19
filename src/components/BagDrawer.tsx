import React, { useState } from 'react';
import {
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  BagItem,
  formatARS,
  FREE_SHIPPING_THRESHOLD,
  HOLIDAY_COUPON_CODE,
  HOLIDAY_DISCOUNT_RATE,
} from '../data/storeData';

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagItem[];
  couponApplied: boolean;
  onApplyCoupon: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  onClose,
  items,
  couponApplied,
  onApplyCoupon,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [deliveryMode, setDeliveryMode] = useState('Envío Express a domicilio');

  if (!open) return null;

  const base = import.meta.env.BASE_URL;
  const subtotal = items.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * HOLIDAY_DISCOUNT_RATE) : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  const missingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - finalTotal);
  const shipPct = Math.min(100, Math.round((finalTotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() === HOLIDAY_COUPON_CODE) {
      onApplyCoupon();
      setCouponError(false);
      setCouponInput('');
    } else {
      setCouponError(true);
    }
  };

  const handleSimulatedCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderDone(true);
  };

  const resetAndClose = () => {
    if (orderDone) {
      onClear();
      setOrderDone(false);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mi bolsa navideña"
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bolsa */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#15803D] to-[#16A34A] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FEF08A]" />
            <div>
              <h3 className="text-base font-extrabold tracking-tight">Mi Bolsa Navideña</h3>
              <p className="text-[11px] text-[#DCFCE7]">Cambios extendidos hasta el 15/01</p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Cerrar bolsa"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Barra de envío gratis */}
        {items.length > 0 && !orderDone && (
          <div className="border-b border-gray-100 bg-[#F8FAF9] px-5 py-3">
            <div className="flex items-center justify-between text-xs font-semibold text-[#15803D]">
              <span className="flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#C81E32]" />
                {missingForFreeShip === 0 ? (
                  <strong className="text-emerald-700">
                    ¡Desbloqueaste Envío Express Navideño GRATIS!
                  </strong>
                ) : (
                  <span>
                    Sumá <strong>{formatARS(missingForFreeShip)}</strong> para Envío Gratis
                  </span>
                )}
              </span>
              <span className="text-[11px] font-bold text-gray-500">{shipPct}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#15803D] to-[#22C55E] transition-all duration-300"
                style={{ width: `${shipPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {orderDone ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h4 className="mt-4 font-editorial text-3xl text-[#15803D]">
                ¡Pedido Confirmado!
              </h4>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-600">
                Gracias <strong>{buyerName.trim() || 'por tu compra'}</strong>. Esta es una vista
                previa interactiva de checkout para clientes de <strong>TIENDA</strong>.
              </p>
              <div className="mt-5 w-full rounded-2xl border border-gray-200 bg-[#F9F8F6] p-4 text-left text-xs">
                <p className="font-bold text-[#111827]">Resumen de orden #NAV-2026</p>
                <p className="mt-1 text-gray-600">Modalidad: {deliveryMode}</p>
                <p className="mt-1 font-extrabold text-[#15803D]">
                  Total abonado: {formatARS(finalTotal)}
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#16A34A]"
              >
                Seguir explorando la tienda
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-500">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 font-editorial text-2xl text-[#111827]">Tu bolsa está vacía</p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-gray-500">
                Explorá los looks de Nochebuena y activá tu regalo sorpresa de 15% OFF.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-xl bg-[#15803D] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#16A34A]"
              >
                Ver Colección Navidad
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3 rounded-2xl border border-gray-200 bg-white p-3"
                >
                  <img
                    src={`${base}${item.product.image}`}
                    alt={item.product.name}
                    className="h-20 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#111827]">{item.product.name}</p>
                        <p className="mt-0.5 text-[11px] text-gray-500">
                          Talle: <strong>{item.size}</strong> • {item.colorName}
                        </p>
                        {item.giftWrap && (
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-[#C81E32]">
                            <Gift className="h-3 w-3" /> Packaging regalo incluido
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        aria-label="Eliminar prenda"
                        className="rounded-lg p-1 text-gray-400 hover:bg-red-50 hover:text-[#C81E32]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Disminuir cantidad"
                          className="flex h-6 w-6 items-center justify-center rounded text-gray-700 hover:bg-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold text-[#111827]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Aumentar cantidad"
                          className="flex h-6 w-6 items-center justify-center rounded text-gray-700 hover:bg-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-extrabold text-[#111827]">
                        {formatARS(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Cupón navideño */}
              <div className="rounded-2xl border border-gray-200 bg-[#F9F8F6] p-3.5">
                {couponApplied ? (
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-700">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4" />
                      Cupón {HOLIDAY_COUPON_CODE} aplicado (15% OFF)
                    </span>
                    <span>-{formatARS(discount)}</span>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Código (probá NAVIDAD15)"
                        className="w-full rounded-xl border border-gray-200 bg-white py-2 pr-3 pl-8 text-xs font-semibold outline-none focus:border-[#15803D]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="whitespace-nowrap rounded-xl bg-[#15803D] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#16A34A]"
                    >
                      Aplicar
                    </button>
                  </form>
                )}
                {couponError && !couponApplied && (
                  <p className="mt-1.5 text-[11px] font-semibold text-[#C81E32]">
                    Probá con el código mágico: {HOLIDAY_COUPON_CODE}
                  </p>
                )}
              </div>

              {/* Datos rápidos de compra */}
              <form onSubmit={handleSimulatedCheckout} className="space-y-3 border-t border-gray-200 pt-3.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111827]">
                    Tu nombre para el pedido
                  </label>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Ej: Sofía Martínez"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#15803D]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#111827]">
                    Método de entrega
                  </label>
                  <select
                    value={deliveryMode}
                    onChange={(e) => setDeliveryMode(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#15803D]"
                  >
                    <option>Envío Express a domicilio (24-48 hs)</option>
                    <option>Retiro sin cargo en Showroom</option>
                    <option>Envío directo como Regalo Navideño</option>
                  </select>
                </div>

                <div className="space-y-1 rounded-2xl bg-[#F9F8F6] p-3.5 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatARS(subtotal)}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between font-semibold text-emerald-700">
                      <span>Descuento Navidad (15%)</span>
                      <span>-{formatARS(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Envío</span>
                    <span className="font-semibold text-emerald-700">
                      {missingForFreeShip === 0 ? 'GRATIS' : 'A coordinar'}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-2 text-sm font-extrabold text-[#111827]">
                    <span>Total</span>
                    <span>{formatARS(finalTotal)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C81E32] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#A61627] active:scale-[0.99]"
                >
                  Finalizar Pedido ({formatARS(finalTotal)})
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
