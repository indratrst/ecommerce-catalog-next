"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";

export interface GarmentItem {
  id: string;
  number: string;
  name: string;
  price: string;
  description: string;
  material: string;
  sideImage: string;
  frontImage: string;
}

const GARMENTS: GarmentItem[] = [
  {
    id: "01",
    number: "01",
    name: "Heavyweight Tee",
    price: "€48",
    description: "Boxy-fit crewneck t-shirt crafted from 280gsm organic combed cotton.",
    material: "100% Organic Cotton · 280 GSM",
    sideImage: "https://framerusercontent.com/images/xxZZJlHzeoyeI00CaqUIthIZA.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/BUh0kG1CaSiC4pCp4IPVMoUVek.webp?width=700&height=1050",
  },
  {
    id: "02",
    number: "02",
    name: "Washed Cotton Tee",
    price: "€52",
    description: "Garment-dyed vintage wash tee with subtle distressed collar ribbing.",
    material: "100% Enzyme-Washed Cotton · 240 GSM",
    sideImage: "https://framerusercontent.com/images/b8KSy4HLEbbBfHZyBzgOzULs.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/dpKX9zrGAp8E3ZERTvDAk9yfWY.webp?width=700&height=1050",
  },
  {
    id: "03",
    number: "03",
    name: "Oxford Shirt",
    price: "€74",
    description: "Relaxed button-down shirt with mother-of-pearl buttons and single chest pocket.",
    material: "100% Japanese Oxford Cotton",
    sideImage: "https://framerusercontent.com/images/gEuoZfNr34ffz4mBIdFrfjSV4Q.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/l1BP80ctJ9PMfZICbCndTN7NpTc.webp?width=700&height=1050",
  },
  {
    id: "04",
    number: "04",
    name: "Olive Cardigan",
    price: "€96",
    description: "Mid-weight ribbed knit cardigan with horn buttons and dropped shoulders.",
    material: "80% Merino Wool, 20% Recycled Polyamide",
    sideImage: "https://framerusercontent.com/images/8D2qMW9IfhoHXOsxJ9opupuIh8.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/w6oKAfqczM6FGQ3nFnVaSIWJIQ.webp?width=700&height=1050",
  },
  {
    id: "05",
    number: "05",
    name: "Heather Hoodie",
    price: "€88",
    description: "Double-lined hood sweatshirt with brushed fleece interior and kangaroo pocket.",
    material: "100% Loopback Cotton · 460 GSM",
    sideImage: "https://framerusercontent.com/images/Wv2m6qr55YtMIlHc49hX8BHL9Eo.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/YIpxQm9wax35eUjZolsToidXOc.webp?width=700&height=1050",
  },
  {
    id: "06",
    number: "06",
    name: "Oatmeal Crewneck",
    price: "€78",
    description: "Classic raglan-sleeve sweatshirt in undyed natural oatmeal fleece.",
    material: "100% Unbleached Cotton · 420 GSM",
    sideImage: "https://framerusercontent.com/images/1yDFTYGgVO0FGEaoNTg2b6fWwY.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/YtnBLbmEzXnrsMgRaW7AXJ5AAmQ.webp?width=700&height=1050",
  },
  {
    id: "07",
    number: "07",
    name: "Forest Polo",
    price: "€62",
    description: "Textured pique knit polo with flat-knit collar and clean two-button placket.",
    material: "100% Supima Cotton Pique",
    sideImage: "https://framerusercontent.com/images/xy9FmzbInfqYjFdU5WM8A3OQKc.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/Gw0tjYD2np8nlPkAo4HK0BgfU8.webp?width=700&height=1050",
  },
  {
    id: "08",
    number: "08",
    name: "Brick Henley",
    price: "€56",
    description: "Waffle-knit long-sleeve henley washed for softness from day one.",
    material: "100% Combed Waffle Cotton",
    sideImage: "https://framerusercontent.com/images/RiuN3S5K3g1JViQdXtiftcQB8.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/FJ1NlBBRFEaFpQcnVdWctVIzUo.webp?width=700&height=1050",
  },
  {
    id: "09",
    number: "09",
    name: "Breton Long Sleeve",
    price: "€58",
    description: "Yarn-dyed horizontal striped long sleeve tee with boat-inspired neckline.",
    material: "100% Heavy Combed Cotton",
    sideImage: "https://framerusercontent.com/images/lozjsMUTNZD9ZQQ5PHu3H4U.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/3sibvoY05AAtXtQG8VqycVDhM.webp?width=700&height=1050",
  },
  {
    id: "10",
    number: "10",
    name: "Ochre Tee",
    price: "€52",
    description: "Warm mineral-dyed everyday tee with relaxed drape and clean hem stitching.",
    material: "100% Organic Ring-Spun Cotton",
    sideImage: "https://framerusercontent.com/images/KGoUauTUoIlvRW2AeZCbJZoXcn4.webp?width=700&height=1050",
    frontImage: "https://framerusercontent.com/images/WOCmi3o6jqmXVA4bguJuokI2wo.webp?width=700&height=1050",
  },
];

// Konfigurasi fisika pegas yang lembut & organik (tidak terburu-buru)
const RAIL_SPRING = {
  type: "spring" as const,
  stiffness: 135,
  damping: 22,
  mass: 1.05,
};

const TURN_TRANSITION = {
  duration: 0.62,
  ease: [0.22, 1, 0.36, 1] as const, // Cubic-bezier lembut (melambat halus di akhir)
};

export default function InteractiveClothingRack() {
  const [selectedIndex, setSelectedIndex] = useState<number>(4);
  const [inspectedItem, setInspectedItem] = useState<GarmentItem | null>(null);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [swingImpulse, setSwingImpulse] = useState<number>(0);

  const dragStartX = useRef<number>(0);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const impulseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fungsi perpindahan item dengan efek momentum ayunan gantungan
  const selectWithMomentum = useCallback(
    (nextIndex: number) => {
      if (nextIndex === selectedIndex) return;
      const direction = nextIndex > selectedIndex ? 1 : -1;

      setSelectedIndex(nextIndex);
      // Beri dorongan ayunan berlawanan arah gerak (fisika inersia gantungan)
      setSwingImpulse(-direction * 4.5);

      if (impulseTimeoutRef.current) clearTimeout(impulseTimeoutRef.current);
      impulseTimeoutRef.current = setTimeout(() => {
        setSwingImpulse(0);
      }, 180);
    },
    [selectedIndex]
  );

  // Hover dengan jeda mikro 45ms agar sapuan kursor cepat tidak terasa "loncat-loncat"
  const handleHoverEnter = (idx: number) => {
    if (isDragging) return;
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);

    hoverTimeoutRef.current = setTimeout(() => {
      selectWithMomentum(idx);
    }, 45);
  };

  const handleHoverLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (inspectedItem) {
        if (e.key === "Escape") setInspectedItem(null);
        return;
      }
      if (e.key === "ArrowLeft") {
        selectWithMomentum(Math.max(0, selectedIndex - 1));
      } else if (e.key === "ArrowRight") {
        selectWithMomentum(Math.min(GARMENTS.length - 1, selectedIndex + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inspectedItem, selectedIndex, selectWithMomentum]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      if (impulseTimeoutRef.current) clearTimeout(impulseTimeoutRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartX.current;
    setDragOffset(delta);

    if (Math.abs(delta) > 65) {
      const direction = delta > 0 ? -1 : 1;
      const nextIndex = Math.min(
        GARMENTS.length - 1,
        Math.max(0, selectedIndex + direction)
      );
      if (nextIndex !== selectedIndex) {
        selectWithMomentum(nextIndex);
        dragStartX.current = e.clientX;
        setDragOffset(0);
      }
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    setDragOffset(0);
  };

  const getItemXPosition = (index: number) => {
    const collapsedSpacing = 74.87;
    const expandedHalfOffset = 94;
    const diff = index - selectedIndex;

    if (diff === 0) return dragOffset * 0.3;
    if (diff < 0) {
      return diff * collapsedSpacing - expandedHalfOffset + dragOffset * 0.22;
    }
    return diff * collapsedSpacing + expandedHalfOffset + dragOffset * 0.22;
  };

  return (
    <section
      className="relative flex min-h-[680px] w-full flex-col items-center justify-center overflow-hidden bg-[#F5F4F0] px-4 py-12 select-none"
      role="region"
      aria-label="Interactive clothing rack"
    >
      {/* Header Minimalis dengan Transisi Teks Halus */}
      <div className="mb-8 text-center">
        <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-500 uppercase">
          Archive Collection · 01—10
        </p>
        <div className="mt-1 h-7 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h2
              key={GARMENTS[selectedIndex].id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl font-medium tracking-tight text-neutral-900"
            >
              {GARMENTS[selectedIndex].name}{" "}
              <span className="ml-1 font-mono text-sm text-neutral-500">
                {GARMENTS[selectedIndex].price}
              </span>
            </motion.h2>
          </AnimatePresence>
        </div>
      </div>

      {/* Rail Stage */}
      <div
        className="relative flex h-[450px] w-[90vw] cursor-grab items-start justify-center active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Batang Rel Besi (Wardrobe Rail) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-4 left-4 z-0 h-[5px] rounded-full bg-gradient-to-b from-neutral-400 via-neutral-300 to-neutral-500 shadow-xs"
        />

        {/* Tiang Penyangga Kiri & Kanan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-8 left-6 w-[3px] bg-neutral-300/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-6 bottom-8 w-[3px] bg-neutral-300/70"
        />

        {/* Bayangan Lantai (Rail Floor) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 h-5 w-[85%] rounded-[100%] bg-black/10 blur-lg"
        />

        {/* Daftar Pakaian */}
        <div className="relative flex h-full w-full items-start justify-center">
          {GARMENTS.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const distance = Math.abs(idx - selectedIndex);
            const xPos = getItemXPosition(idx);

            // Sudut ayunan berkurang secara alami untuk gantungan yang posisinya lebih jauh
            const dampening = Math.max(0.25, 1 - distance * 0.16);
            const activeSwing = isDragging
              ? Math.max(-9, Math.min(9, dragOffset * 0.08)) * dampening
              : swingImpulse * dampening;

            return (
              <motion.button
                key={item.id}
                type="button"
                onMouseEnter={() => handleHoverEnter(idx)}
                onMouseLeave={handleHoverLeave}
                onClick={() => {
                  if (isSelected) {
                    setInspectedItem(item);
                  } else {
                    selectWithMomentum(idx);
                  }
                }}
                aria-label={`${item.name}, ${item.price}. ${
                  isSelected ? "Lift to inspect" : "Turn to view"
                }`}
                aria-pressed={isSelected}
                aria-haspopup="dialog"
                tabIndex={isSelected ? 0 : -1}
                animate={{
                  x: xPos,
                  zIndex: isSelected ? 30 : 20 - distance,
                }}
                transition={RAIL_SPRING}
                style={{
                  // Width tetap pada container hit-area agar tidak memicu layout reflow
                  width: 252,
                  marginLeft: -126,
                }}
                className="group absolute top-[14px] left-1/2 flex h-[410px] flex-col items-center focus:outline-none"
              >
                {/* Hit-area ramping untuk item non-aktif agar kursor tidak mudah nyangkut di area kosong */}
                <div
                  className={`relative flex h-[385px] flex-col items-center transition-[width] duration-500 ease-out ${
                    isSelected ? "w-[252px]" : "w-[66px]"
                  }`}
                >
                  {/* Piece Swing Container (Poros ayunan tepat di batang rel) */}
                  <motion.div
                    animate={{ rotate: activeSwing }}
                    transition={{
                      type: "spring",
                      stiffness: 95,
                      damping: 12,
                      mass: 0.85,
                    }}
                    style={{ transformOrigin: "50% 0%" }}
                    className="relative flex h-full w-full flex-col items-center"
                  >
                    {/* Piece Art dengan 3D Perspective */}
                    <div className="relative h-full w-[252px] [perspective:1100px]">
                      {/* PHOTO SIDE (Tampak Samping) */}
                      <motion.div
                        animate={{
                          opacity: isSelected ? 0 : 1,
                          rotateY: isSelected ? -58 : 0,
                          scale: isSelected ? 0.96 : 1,
                        }}
                        transition={TURN_TRANSITION}
                        style={{ willChange: "transform, opacity" }}
                        className="pointer-events-none absolute inset-0 flex items-start justify-center"
                      >
                        <img
                          src={item.sideImage}
                          alt=""
                          draggable={false}
                          className="h-full w-auto max-w-none object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.14)]"
                        />
                      </motion.div>

                      {/* PHOTO FRONT (Tampak Depan) */}
                      <motion.div
                        animate={{
                          opacity: isSelected ? 1 : 0,
                          rotateY: isSelected ? 0 : 66,
                          scale: isSelected ? 1 : 0.96,
                        }}
                        transition={TURN_TRANSITION}
                        style={{ willChange: "transform, opacity" }}
                        className="pointer-events-none absolute inset-0 flex items-start justify-center"
                      >
                        <img
                          src={item.frontImage}
                          alt={item.name}
                          draggable={false}
                          className="h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-out group-hover:-translate-y-2"
                        />
                      </motion.div>
                    </div>

                    {/* Price Tag Menggantung */}
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        rotate: isSelected ? -2.5 : 1.5,
                        x: isSelected ? 58 : 8,
                        y: isSelected ? 2 : 0,
                        scale: isSelected ? 1 : 0.85,
                      }}
                      transition={RAIL_SPRING}
                      className="pointer-events-none absolute top-12 z-30 rounded-[3px] border border-neutral-300/90 bg-[#FAF8F2] px-1.5 py-0.5 font-mono text-[11px] font-medium text-neutral-800 shadow-xs"
                    >
                      {item.price}
                    </motion.span>
                  </motion.div>
                </div>

                {/* Nomor Urut Item di Bawah */}
                <span
                  aria-hidden="true"
                  className={`mt-1 font-mono text-[11px] transition-colors duration-300 ${
                    isSelected
                      ? "font-semibold text-neutral-900"
                      : "text-neutral-400"
                  }`}
                >
                  {item.number}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Rack Instructions & Controls */}
      <div className="mt-4 flex flex-col items-center gap-2.5 text-center">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => selectWithMomentum(Math.max(0, selectedIndex - 1))}
            disabled={selectedIndex === 0}
            className="rounded-full border border-neutral-300 bg-white p-2 text-neutral-700 transition hover:bg-neutral-100 disabled:opacity-30"
            aria-label="Previous garment"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <p className="font-mono text-[11px] tracking-[0.16em] text-neutral-500 uppercase">
            <span className="hidden md:inline">
              HOVER TO TURN · DRAG A HANGER · CLICK TO LIFT
            </span>
            <span className="md:hidden">
              SWIPE TO BROWSE · TAP TO TURN · TAP AGAIN TO LIFT
            </span>
          </p>

          <button
            type="button"
            onClick={() =>
              selectWithMomentum(
                Math.min(GARMENTS.length - 1, selectedIndex + 1)
              )
            }
            disabled={selectedIndex === GARMENTS.length - 1}
            className="rounded-full border border-neutral-300 bg-white p-2 text-neutral-700 transition hover:bg-neutral-100 disabled:opacity-30"
            aria-label="Next garment"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <span className="hidden font-mono text-[10px] tracking-widest text-neutral-400 md:inline">
          ← → TO EXPLORE
        </span>
      </div>

      {/* Modal Detail ("Lift to Inspect") */}
      <AnimatePresence>
        {inspectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setInspectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={inspectedItem.name}
          >
            <motion.div
              initial={{ y: 36, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-2xl bg-[#FAF9F6] shadow-2xl md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                aria-label="Close inspection modal"
                className="absolute top-4 right-4 z-10 rounded-full bg-white/80 p-2 text-neutral-700 backdrop-blur-sm transition hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex h-80 w-full items-center justify-center bg-[#EFECE6] p-6 md:h-[440px]">
                <img
                  src={inspectedItem.frontImage}
                  alt={inspectedItem.name}
                  className="h-full w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]"
                />
              </div>

              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <span className="font-mono text-xs tracking-widest text-neutral-400">
                    PIECE {inspectedItem.number}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold text-neutral-900">
                    {inspectedItem.name}
                  </h3>
                  <p className="mt-1 font-mono text-lg text-neutral-700">
                    {inspectedItem.price}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                    {inspectedItem.description}
                  </p>

                  <div className="mt-4 border-t border-neutral-200 pt-4">
                    <p className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                      Composition
                    </p>
                    <p className="mt-1 text-xs font-medium text-neutral-800">
                      {inspectedItem.material}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                      Select Size
                    </p>
                    <div className="mt-2 flex gap-2">
                      {["S", "M", "L", "XL"].map((size) => (
                        <button
                          key={size}
                          type="button"
                          className="h-9 w-10 rounded-md border border-neutral-300 font-mono text-xs font-medium text-neutral-800 transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white focus:border-neutral-900 focus:bg-neutral-900 focus:text-white"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setInspectedItem(null)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 py-3 font-mono text-xs tracking-widest text-white uppercase transition hover:bg-neutral-800"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag · {inspectedItem.price}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
