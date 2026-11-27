import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

import Brand from "./Brand.jsx";
import WhatsAppLink from "./WhatsAppLink.jsx";

import NAVBAR_ITEMS from "../utilities/constants/navbarItems";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenuOpen = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-10 border-b border-rasa-ink/10 bg-rasa-cream/95 backdrop-blur-[14px]">
      <div className={`
         mx-auto flex min-h-20.5 w-[min(1280px,calc(100%-64px))] items-center justify-between
         max-[900px]:w-[calc(100%-48px)]
         max-[680px]:min-h-17.5 max-[680px]:w-[calc(100%-40px)]
      `}>
        <Brand />
        <button
          className={`
             hidden
             max-[680px]:grid max-[680px]:size-10.5 max-[680px]:content-center max-[680px]:justify-items-center max-[680px]:gap-1.5 max-[680px]:rounded-[3px] max-[680px]:border max-[680px]:border-rasa-line max-[680px]:bg-transparent max-[680px]:p-0 max-[680px]:cursor-pointer
          `}
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className={`
          flex items-center gap-8.5 text-[12px] font-medium text-[#59685d]
          max-[900px]:gap-4.75 max-[900px]:text-[11px]
          max-[680px]:absolute max-[680px]:top-17.25 max-[680px]:right-0 max-[680px]:left-0 max-[680px]:items-stretch max-[680px]:gap-0 max-[680px]:border-b max-[680px]:border-rasa-line max-[680px]:bg-rasa-cream max-[680px]:px-5 max-[680px]:pt-2.5 max-[680px]:pb-5 max-[680px]:shadow-[0_12px_20px_rgba(35,51,40,0.08)]
          ${isMenuOpen ? "max-[680px]:flex max-[680px]:flex-col" : "max-[680px]:hidden"}
       `}>
          {NAVBAR_ITEMS.map((navbarItem, index) => <a key={index} href={navbarItem.linkAnchor} className="border-slate-200 py-3.25 transition-colors duration-200 hover:text-rasa-orange" onClick={closeMenuOpen}>{navbarItem.label}</a>)}
          <WhatsAppLink
            className="nav-cta"
            message="Halo Dapur Rasa, saya ingin konsultasi katering."
            onClick={closeMenuOpen}
          >
            Hubungi Kami <ArrowRight size={18} />
          </WhatsAppLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;