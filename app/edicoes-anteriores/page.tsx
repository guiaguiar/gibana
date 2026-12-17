import Link from "next/link";
import { getStripeProducts } from "@/app/actions/stripe";
import AvulsoProductCard from "@/app/components/AvulsoProductCard";
import { ASSINATURAS_ABERTAS } from "@/lib/site-config";

export const revalidate = 3600;

export default async function EdicoesAnterioresPage() {
  const stripeProducts = await getStripeProducts();
  // Com as vendas fechadas, os price IDs do Stripe não vão para o HTML.
  const avulsoProducts = stripeProducts
    .filter((p) => p.metadata.type === "avulso")
    .map((p) => (ASSINATURAS_ABERTAS ? p : { ...p, default_price: null }));

  return (
    <div className="px-4 md:py-[100px] py-[50px] bg-[#fbfbfb] min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex w-full items-center justify-center pb-4">
          <span className="text-2xl font-semibold text-center text-[40px] text-[#99623B]">
            Edições anteriores
          </span>
        </div>

        <p className="text-center text-[#4B575E] mb-10 md:mb-14">
          Perdeu algum mês? Você ainda pode comprar as edições passadas do
          clube, avulsas.
        </p>

        {avulsoProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {avulsoProducts.map((product) => (
              <AvulsoProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-[#9EA9B0]">
            Nenhuma edição anterior disponível no momento.
          </p>
        )}

        <div className="flex justify-center pt-14">
          <Link href="/" className="text-[#007874] underline">
            Voltar para a home
          </Link>
        </div>
      </div>
    </div>
  );
}
