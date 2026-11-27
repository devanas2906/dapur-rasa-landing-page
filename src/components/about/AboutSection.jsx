import { aboutReasons } from "../../data/landingContent.js";
import ReasonCard from "./ReasonCard.jsx";

const AboutSection = () => {
  return (
    <section className="bg-rasa-cream py-28 max-[900px]:py-21.5 max-[680px]:py-18" id="tentang">
      <div className="mx-auto w-[min(1160px,calc(100%-64px))] max-[900px]:w-[min(calc(100%-48px),700px)] max-[680px]:w-[calc(100%-40px)]">
        <div className="mb-13.75 flex items-end justify-between gap-17.5 max-[680px]:mb-7.5 max-[680px]:block">
          <div>
            <div className="mb-4.5 flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.15em] text-[#758074] uppercase max-[680px]:mb-4.25 max-[680px]:text-[9px]">
              <span className="h-px w-6.5 bg-rasa-orange" />
              Kenapa Dapur Rasa
            </div>
            <h2 className="mb-0 font-serif text-[clamp(38px,4.2vw,53px)] leading-[1.13] font-medium tracking-[-1.5px] text-rasa-green-dark max-[680px]:text-[42px]">
              Rasa rumahan,
              <br />
              <em className="font-medium text-rasa-orange">dibuat istimewa.</em>
            </h2>
          </div>
          <p className="mb-1 max-w-96.25 text-[13px] leading-[1.9] text-rasa-muted max-[680px]:mt-4 max-[680px]:max-w-107.5 max-[680px]:text-[12px]">
            Kami percaya makanan yang baik bukan cuma soal rasa. Ada perhatian
            pada bahan, kesungguhan dalam proses, dan kebahagiaan saat berbagi.
          </p>
        </div>
        <div className="grid grid-cols-3 border-t border-b border-[#dedfd5] max-[680px]:grid-cols-1">
          {aboutReasons.map((aboutReason, index) => <ReasonCard key={index} aboutReason={aboutReason} index={index} />)}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
