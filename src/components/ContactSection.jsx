import { ArrowRight } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink.jsx";

const ContactSection = () => {
  return (
    <section className="overflow-hidden bg-rasa-green text-white" id="kontak">
      <div className="relative mx-auto flex min-h-80 w-[min(1160px,calc(100%-64px))] items-center justify-between gap-9 py-15 max-[900px]:w-[min(calc(100%-48px),700px)] max-[680px]:w-[calc(100%-40px)] max-[680px]:min-h-0 max-[680px]:items-start max-[680px]:gap-6.5 max-[680px]:py-15 max-[680px]:flex-col">
        <div>
          <div className="mb-5.5 flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.15em] text-[#ccd6cd] uppercase max-[680px]:mb-4.25 max-[680px]:text-[9px]">
            <span className="h-px w-6.5 bg-rasa-orange" />
            Ada acara dalam waktu dekat?
          </div>
          <h2 className="relative z-1 mb-0 font-serif text-[clamp(40px,4.5vw,57px)] leading-[1.1] font-medium tracking-[-1.5px]">
            Mari siapkan
            <br />
            <em className="font-medium text-[#eaa27b]">hidangan terbaik.</em>
          </h2>
          <p className="relative z-1 mt-4.25 mb-0 text-[12px] text-[#d0d8d1] max-[680px]:max-w-[320px] max-[680px]:leading-[1.7]">
            Obrolkan rencana Anda bersama kami. Kami senang membantu.
          </p>
        </div>
        <WhatsAppLink
          className="relative z-1 inline-flex min-h-13 items-center justify-center gap-3.25 rounded-sm border-0 bg-[#f6f2e9] px-5 text-[12px] font-semibold text-rasa-green transition duration-200 hover:-translate-y-px hover:bg-white"
          message="Halo Dapur Rasa, saya ingin bertanya tentang layanan katering."
        >
          Hubungi Dapur Rasa <ArrowRight size={18} />
        </WhatsAppLink>
        <span
          className="pointer-events-none absolute right-[18%] -bottom-37.5 text-[390px] leading-none text-white/5 max-[680px]:right-[-6%] max-[680px]:-bottom-21 max-[680px]:text-[260px]"
          aria-hidden="true"
        >
          ✳
        </span>
      </div>
    </section>
  );
};

export default ContactSection;