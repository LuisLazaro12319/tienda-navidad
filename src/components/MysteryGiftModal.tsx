import React from 'react';
import { Check, Gift, Sparkles, X } from 'lucide-react';
import { HOLIDAY_COUPON_CODE } from '../data/storeData';

interface MysteryGiftModalProps {
  open: boolean;
  unlocked: boolean;
  onUnlock: () => void;
  onClose: () => void;
}

export const MysteryGiftModal: React.FC<MysteryGiftModalProps> = ({
  open,
  unlocked,
  onUnlock,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Regalo sorpresa de Navidad"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#FDE047]/45 bg-gradient-to-b from-[#168A42] to-[#126330] p-6 text-center text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar regalo"
          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A853]/40 bg-white/10 px-3 py-1 text-[11px] font-bold text-[#F7DDA0]">
          <Sparkles className="h-3.5 w-3.5 text-[#D4A853]" />
          Sorpresa Especial Navidad
        </span>

        {!unlocked ? (
          <>
            <h3 className="mt-3 font-editorial text-3xl text-white">
              Tenés un regalo esperando
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#ECFDF5]">
              Tocá el paquete navideño para descubrir tu beneficio exclusivo en toda la colección de fiestas.
            </p>

            <button
              type="button"
              onClick={onUnlock}
              className="gift-wiggle mx-auto my-6 flex h-28 w-28 items-center justify-center rounded-3xl border-2 border-[#F5D487] bg-gradient-to-br from-[#C81E32] to-[#8F1120] shadow-[0_16px_40px_-8px_rgba(200,30,50,0.75)] transition hover:scale-105 active:scale-95"
              aria-label="Abrir regalo navideño"
            >
              <Gift className="h-14 w-14 text-[#FCE7B2]" />
            </button>

            <button
              type="button"
              onClick={onUnlock}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C81E32] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#A81627] active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" />
              Abrir mi Regalo Ahora
            </button>
          </>
        ) : (
          <>
            <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-[#FEF08A]">
              <Check className="h-9 w-9" />
            </div>
            <h3 className="mt-3 font-editorial text-3xl text-[#FEF08A]">
              ¡Ganaste 15% OFF!
            </h3>
            <p className="mt-1.5 text-xs text-[#ECFDF5]">
              Tu cupón navideño ya quedó activado automáticamente en tu bolsa de compras:
            </p>

            <div className="my-5 rounded-2xl border border-dashed border-[#FEF08A] bg-black/15 py-3">
              <span className="text-xs text-[#DCFCE7]">CÓDIGO ACTIVO</span>
              <p className="mt-0.5 text-xl font-extrabold tracking-widest text-[#FEF08A]">
                {HOLIDAY_COUPON_CODE}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#15803D] transition hover:bg-[#F3F4F6]"
            >
              Usar mi 15% OFF en el Catálogo
            </button>
          </>
        )}
      </div>
    </div>
  );
};
