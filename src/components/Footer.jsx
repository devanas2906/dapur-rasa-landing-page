import { addressData } from "../data/address.js";
import { WHATSAPP_LABEL_NUMBER } from "../utilities/constants/whatsappNumber.js";
import Brand from "./Brand.jsx";
import WhatsAppLink from "./WhatsAppLink.jsx";

const Footer = () => {
  return (
    <footer className="bg-rasa-green-dark pt-15.5 text-[#e9eee7] max-[680px]:pt-11.25">
      <div className="mx-auto w-[min(1160px,calc(100%-64px))] max-[900px]:w-[min(calc(100%-48px),700px)] max-[680px]:w-[calc(100%-40px)]">
        <div className="grid grid-cols-[1.3fr_0.7fr_1fr] gap-15 pb-13 max-[680px]:grid-cols-2 max-[680px]:gap-x-5 max-[680px]:gap-y-8.5 max-[680px]:pb-9">
          <div className="max-[680px]:col-span-full">
            <Brand light />
            <p className="mt-4.5 mb-0 max-w-67.5 text-[11px] leading-[1.8] text-[#bfccc0]">
              Sajian rumahan yang dibuat sepenuh hati, untuk momen yang berarti.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3.25 text-[10px] leading-normal text-[#bfccc0]">
            <h3 className="mt-0 mb-1 text-[11px] font-semibold text-rasa-paper">Jelajahi</h3>
            <a className="transition-colors duration-200 hover:text-rasa-orange" href="#menu">Menu katering</a>
            <a className="transition-colors duration-200 hover:text-rasa-orange" href="#tentang">Tentang kami</a>
            <a className="transition-colors duration-200 hover:text-rasa-orange" href="#cara-pesan">Cara pesan</a>
          </div>
          <div className="flex flex-col items-start gap-3.25 text-[10px] leading-normal text-[#bfccc0]">
            <h3 className="mt-0 mb-1 text-[11px] font-semibold text-rasa-paper">Hubungi</h3>
            <WhatsAppLink
              className="transition-colors duration-200 hover:text-rasa-orange"
              message="Halo Dapur Rasa, saya ingin bertanya tentang katering."
            >
              WhatsApp: {WHATSAPP_LABEL_NUMBER}
            </WhatsAppLink>
            <span>{addressData.city}, {addressData.province}</span>
            <span>Melayani area {addressData.city} dan sekitarnya</span>
          </div>
        </div>
        <div className="flex min-h-14.5 items-center justify-between gap-5 border-t border-white/15 text-[9px] text-[#aab9ac] max-[680px]:items-start max-[680px]:gap-2 max-[680px]:py-3.5 max-[680px]:leading-[1.6] max-[680px]:flex-col max-[680px]:justify-center">
          <p className="m-0">
            © {new Date().getFullYear()} Dapur Rasa. Dibuat dengan sepenuh hati.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
