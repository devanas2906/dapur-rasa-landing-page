import { ArrowRight } from "lucide-react";

import { orderSteps } from "../../data/landingContent.js";
import OrderStepCard from "./OrderStepCard.jsx";
import WhatsAppLink from "../WhatsAppLink.jsx";

const OrderSection = () => {
  return (
    <section className="bg-rasa-paper py-28 max-[900px]:py-21.5 max-[680px]:py-18" id="cara-pesan">
      <div className="mx-auto grid w-[min(1160px,calc(100%-64px))] grid-cols-[0.85fr_1.15fr] items-center gap-26.25 max-[900px]:w-[min(calc(100%-48px),700px)] max-[900px]:gap-13.75 max-[680px]:w-[calc(100%-40px)] max-[680px]:grid-cols-1 max-[680px]:gap-8.5">
        <div>
          <div className="mb-4.5 flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.15em] text-[#758074] uppercase max-[680px]:mb-4.25 max-[680px]:text-[9px]">
            <span className="h-px w-6.5 bg-rasa-orange" />
            Mudah, dari awal sampai siap
          </div>
          <h2 className="mb-0 font-serif text-[clamp(38px,4.2vw,53px)] leading-[1.13] font-medium tracking-[-1.5px] text-rasa-green-dark max-[680px]:text-[42px]">
            Pesan jadi
            <br />
            <em className="font-medium text-rasa-orange">lebih sederhana.</em>
          </h2>
          <p className="mt-4.5 mb-6.25 max-w-85 text-[12px] leading-[1.85] text-rasa-muted max-[680px]:mt-3.75">
            Ceritakan acara dan kebutuhan Anda. Kami bantu siapkan sajian yang
            pas.
          </p>
          <WhatsAppLink
            className="inline-flex min-h-13 items-center justify-center gap-3.25 rounded-sm border-0 bg-rasa-green px-5 text-[12px] font-semibold text-white transition duration-200 hover:-translate-y-px hover:bg-[#365c49]"
            message="Halo Dapur Rasa, saya mau konsultasi untuk pesanan katering."
          >
            Mulai konsultasi <ArrowRight size={18} />
          </WhatsAppLink>
        </div>
        <div className="border-t border-rasa-line">
          {orderSteps.map((orderStep, index) => <OrderStepCard key={index} orderStep={orderStep} />)}
        </div>
      </div>
    </section>
  );
};

export default OrderSection;