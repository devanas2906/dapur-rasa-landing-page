import { ArrowRight, ArrowDown } from "lucide-react";

import { addressData } from "../data/address.js";
import WhatsAppLink from "./WhatsAppLink.jsx";

const Hero = () => {
  return (
    <section
      className={`
        grid min-h-152.5 grid-cols-[0.97fr_1.03fr] items-center gap-18 pt-19 pb-24 mx-auto w-[min(1160px,calc(100%-64px))]
        max-[900px]:min-h-135 max-[900px]:grid-cols-[1fr_0.9fr] max-[900px]:gap-9 max-[900px]:pt-15.5 max-[900px]:pb-19 max-[900px]:w-[min(calc(100%-48px),700px)]
        max-[680px]:min-h-0 max-[680px]:grid-cols-1 max-[680px]:gap-9.25 max-[680px]:pt-13.5 max-[680px]:pb-16.25 max-[680px]:w-[calc(100%-40px)]
      `}
      id="beranda">
      <div className="py-2.25">
        <div className="mb-5.5 flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.15em] text-[#758074] uppercase">
          <span className="h-px w-6.5 bg-rasa-orange" />
          Katering rumahan · {addressData.city}
        </div>
        <h1 className={`
           mb-0 font-serif font-medium tracking-[-1.5px] max-w-135 text-rasa-green-dark text-[clamp(54px,6.1vw,79px)] leading-[1.06]
           max-[680px]:text-[clamp(51px,12.5vw,68px)] max-[680px]:tracking-[-1.4px]
        `}>
          Sajian hangat,
          <br />
          <em className="font-medium text-rasa-orange">momen berkesan.</em>
        </h1>
        <p className={`
           mt-6.25 mb-7 max-w-103.75 text-[14px] leading-[1.85] text-rasa-muted
           max-[680px]:mt-4.75 max-[680px]:mb-5.75 max-[680px]:text-[13px]
        `}>
          Dari dapur kami ke meja Anda. Hidangan rumahan yang dibuat sepenuh
          hati untuk menemani setiap cerita dan perayaan.
        </p>
        <div className={`
           flex items-center gap-6.25
           max-[680px]:flex-wrap max-[680px]:gap-4.5
        `}>
          <WhatsAppLink
            className="button button-primary"
            message="Halo Dapur Rasa, saya ingin pesan katering. Bisa dibantu?"
          >
            Pesan via WhatsApp <ArrowRight size={18} />
          </WhatsAppLink>
          <a className="text-link" href="#menu">Lihat menu <span aria-hidden="true"><ArrowDown size={15} /></span></a>
        </div>
        <div className={`
           mt-10.5 flex items-center gap-2.25 text-[10px] text-[#788176]
           max-[680px]:mt-7 max-[680px]:text-[9px]
        `}>
          <span className="size-1.5 rounded-full bg-rasa-orange" />
          Dibuat segar setiap hari, dengan rasa yang akrab di hati.
        </div>
      </div>
      <div className={`
         relative min-w-0 pt-0 pr-4.5 pb-7.5 pl-0
         max-[680px]:ml-4.5 max-[680px]:w-[calc(100%-18px)] max-[680px]:pt-0 max-[680px]:pr-3 max-[680px]:pb-7
      `}>
        <div className={`
            h-110 overflow-hidden rounded-[48%_48%_3px_3px] bg-[#e8e0d0]
            max-[900px]:h-91.25
            max-[680px]:h-[min(105vw,420px)] max-[680px]:rounded-[48%_48%_3px_3px]
        `}>
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=90"
            alt="Sajian makan rumahan berwarna-warni yang siap dinikmati"
            fetchPriority="high"
            className="h-full object-cover object-center"
          />
        </div>
        <div className={`
           absolute bottom-1 -left-9 flex min-w-60 items-center gap-3.25 bg-rasa-paper px-5 py-4 shadow-[0_9px_32px_rgba(43,54,45,0.1)]
           max-[900px]:-left-5 max-[900px]:min-w-55 max-[900px]:p-3.25
           max-[680px]:bottom-0 max-[680px]:-left-4.5 max-[680px]:min-w-55
        `}>
          <span className="grid size-8.75 place-items-center rounded-full bg-[#f6e8dc] text-[20px] text-rasa-orange">✳</span>
          <span>
            <strong className="font-serif text-[14px] font-semibold">Dimasak dengan hati</strong>
            <small className="text-[9px] text-rasa-muted grid gap-1">Hangatnya terasa di setiap suapan</small>
          </span>
        </div>
        <div className={`
           [writing-mode:vertical-rl]
           absolute top-[52%] -right-7.75 text-[8px] tracking-[0.18em] text-[#7d847b]
           max-[900px]:-right-5
           max-[680px]:-right-3.25 max-[680px]:text-[7px]
        `}>RASA YANG SELALU DIRINDUKAN</div>
      </div>
    </section>
  );
};

export default Hero;