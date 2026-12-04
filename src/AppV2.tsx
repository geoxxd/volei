import React, { useState } from 'react';
import { TopBanner } from './components/TopBanner';
import { Hero } from './components/Hero';
import { AppPreviewCarousel } from './components/AppPreviewCarousel';
import { HowToReceive } from './components/HowToReceive';
import { TrainerTestimonials } from './components/TrainerTestimonials';
import { Bonuses } from './components/Bonuses';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Guarantee } from './components/Guarantee';
import { Faq } from './components/Faq';
import { Closing } from './components/Closing';
import { Footer } from './components/Footer';
import { UpsellModal } from './components/UpsellModal';
import { VarianteProvider } from './variante';

/**
 * Versão B do teste A/B (rota /v2).
 * Diferenças para a página principal: bônus e preço logo depois do depoimento,
 * "Como você recebe" depois dos planos, sem "Tudo que você vai receber",
 * cards de preço inteiros clicáveis e garantia de 30 dias.
 */
export default function AppV2() {
  const [isUpsellModalOpen, setIsUpsellModalOpen] = useState(false);

  return (
    <VarianteProvider valor={{ garantiaDias: 30, cardsClicaveis: true }}>
      <div className="min-h-screen bg-[#F7F4EE] text-[#0F172A] flex flex-col font-sans selection:bg-[#FF9F1C] selection:text-white">
        <TopBanner />
        <div className="h-9 sm:h-10" />

        <Hero />
        <AppPreviewCarousel />
        <TrainerTestimonials />

        <Bonuses />
        <Pricing onOpenUpsell={() => setIsUpsellModalOpen(true)} />
        <HowToReceive />

        <Testimonials />
        <Guarantee />
        <Faq />
        <Closing />
        <Footer />

        <UpsellModal isOpen={isUpsellModalOpen} onClose={() => setIsUpsellModalOpen(false)} />
      </div>
    </VarianteProvider>
  );
}
