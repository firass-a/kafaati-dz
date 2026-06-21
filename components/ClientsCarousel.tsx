"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Client } from "@/lib/data";

const PER_PAGE = 3;
const AUTO_PLAY_MS = 4500;

export default function ClientsCarousel({ clients }: { clients: Client[] }) {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const totalPages = Math.ceil(clients.length / PER_PAGE);
  const visible = clients.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const prev = useCallback(
    () => setPage((p) => (p === 0 ? totalPages - 1 : p - 1)),
    [totalPages]
  );
  const next = useCallback(
    () => setPage((p) => (p === totalPages - 1 ? 0 : p + 1)),
    [totalPages]
  );

  useEffect(() => {
    if (totalPages <= 1 || paused) return;

    const timer = setInterval(next, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [next, paused, totalPages]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        key={page}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 clients-carousel-slide"
      >
        {visible.map((client) => {
          const isSvg = client.logo.endsWith(".svg");

          return (
            <div
              key={client.id}
              className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center hover:shadow-md hover:border-gray-300 transition-all"
            >
              <div className="h-24 w-full flex items-center justify-center mb-4">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={200}
                  height={96}
                  unoptimized={isSvg}
                  className="object-contain"
                  style={{ width: "auto", height: "auto", maxHeight: "6rem", maxWidth: "100%" }}
                />
              </div>
              <div className="font-bold text-sm text-gray-900">{client.name}</div>
              <div className="text-xs text-gray-500 mt-1">{client.sector}</div>
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Clients précédents"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 lg:-translate-x-5 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-600 hover:text-[#047857] hover:border-[#047857] transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Clients suivants"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 lg:translate-x-5 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-600 hover:text-[#047857] hover:border-[#047857] transition-colors"
          >
            <ChevronRight size={20} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Page ${i + 1}`}
                onClick={() => setPage(i)}
                className={`h-2 rounded-full transition-all ${
                  i === page ? "w-6 bg-[#047857]" : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
