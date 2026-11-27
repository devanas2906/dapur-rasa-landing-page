import { menuPackages } from "../../data/landingContent.js";
import MenuPackageCard from "./MenuPackageCard.jsx";

const MenuSection = () => {
  return (
    <section
      className="bg-rasa-paper py-28 max-[900px]:py-21.5 max-[680px]:py-18"
      id="menu"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-64px))] max-[900px]:w-[min(calc(100%-48px),700px)] max-[680px]:w-[calc(100%-40px)]">
        <div className="mb-10.5 flex items-end justify-between gap-10 max-[680px]:mb-7.5 max-[680px]:block">
          <div>
            <div className="mb-4.5 flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.15em] text-[#758074] uppercase max-[680px]:mb-4.25 max-[680px]:text-[9px]">
              <span className="h-px w-6.5 bg-rasa-orange" />
              Pilihan dari dapur kami
            </div>
            <h2 className="mb-0 font-serif text-[clamp(38px,4.2vw,53px)] leading-[1.13] font-medium tracking-[-1.5px] text-rasa-green-dark max-[680px]:text-[42px]">
              Menu untuk <em className="font-medium text-rasa-orange">setiap cerita.</em>
            </h2>
          </div>
          <p className="mb-1 max-w-77.5 text-[12px] leading-[1.8] text-rasa-muted max-[680px]:mt-4 max-[680px]:max-w-107.5">
            Sajian rumahan yang bisa disesuaikan dengan kebutuhan acara dan
            selera Anda.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-5.5 max-[900px]:gap-3.5 max-[680px]:grid-cols-1 max-[680px]:gap-4.25">
          {menuPackages.map((menuPackage, index) => <MenuPackageCard key={index} menuPackage={menuPackage} orderMenuPackage={index + 1} />)}
        </div>
        <p className="mt-5.5 mb-0 text-center text-[10px] text-[#8a8d83] max-[680px]:leading-[1.7]">
          Harga dapat berubah sesuai pilihan menu, jumlah porsi, dan lokasi pengantaran.
        </p>
      </div>
    </section>
  );
};

export default MenuSection;
