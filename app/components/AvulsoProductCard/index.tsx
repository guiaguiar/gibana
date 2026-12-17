"use client";

import { useState } from "react";
import Image from "next/image";
import { type StripeProduct, createCheckoutSession } from "@/app/actions/stripe";
import { ASSINATURAS_ABERTAS } from "@/lib/site-config";

interface AvulsoProductCardProps {
  product: StripeProduct;
}

export default function AvulsoProductCard({ product }: AvulsoProductCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const title = product.metadata.name || product.name;
  const kitInfo = product.metadata.kitInfo;
  const price = product.price_amount ? product.price_amount / 100 : 0;
  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price);
  const image = product.images?.[0];

  const handleBuy = async () => {
    if (!product.default_price) {
      alert("Preço não disponível para este produto.");
      return;
    }

    setIsLoading(true);
    try {
      const { url, error } = await createCheckoutSession(product.default_price);

      if (error) {
        alert(`Erro ao criar sessão de checkout: ${error}`);
        return;
      }

      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Error creating checkout session:", error);
      alert("Erro ao processar. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 bg-white rounded-[20px] shadow-lg overflow-hidden">
      <div className="relative w-full aspect-square bg-gray-100">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="w-full h-full bg-gray-200" />
        )}
      </div>

      <div className="flex flex-col gap-2 px-4 pb-4">
        <h3 className="text-lg font-semibold text-[#4B575E]">{title}</h3>

        {kitInfo && (
          <p className="text-sm text-[#9EA9B0]">{kitInfo.split("+").join(" · ")}</p>
        )}

        <span className="text-2xl font-normal text-[#4B575E]">
          {formattedPrice}
        </span>

        {ASSINATURAS_ABERTAS ? (
          <button
            onClick={handleBuy}
            disabled={isLoading || !product.default_price}
            className="cursor-pointer w-full py-2.5 px-4 bg-[#007874] text-white font-medium rounded-lg hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-1"
          >
            {isLoading ? "Carregando..." : "Comprar"}
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="w-full py-2.5 px-4 bg-[#007874] text-white font-medium rounded-lg opacity-50 cursor-not-allowed mt-1"
          >
            Em breve
          </button>
        )}
      </div>
    </div>
  );
}
