import { getStripeProducts } from "@/app/actions/stripe";
import ExplanationCard from "./components/ExplanationCard";
import SubscriptionShowcase from "./components/SubscriptionShowcase";
import PresentationSection from "./components/PresentationSection";
import Hero from "./components/Hero";
import { ASSINATURAS_ABERTAS } from "@/lib/site-config";

export const revalidate = 3600;

export default async function Home() {
  const stripeProducts = await getStripeProducts();
  const subscriptionProduct = stripeProducts.find(
    (p) => p.metadata.type === "single",
  );

  // Com as assinaturas fechadas, o price ID do Stripe não vai para o HTML.
  const showcaseProduct =
    subscriptionProduct && !ASSINATURAS_ABERTAS
      ? { ...subscriptionProduct, default_price: null }
      : subscriptionProduct;

  return (
    <div className="h-full">
      <Hero />

      {showcaseProduct && (
        <SubscriptionShowcase product={showcaseProduct} />
      )}

      <ExplanationCard />

      <PresentationSection />
    </div>
  );
}
