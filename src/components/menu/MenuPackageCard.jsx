import { ArrowRight } from "lucide-react";
import WhatsAppLink from "../WhatsAppLink";

const MenuPackageCard = ({ menuPackage, orderMenuPackage }) => {
    const { name, subtitle, description, price, unit, image, alt, tag, items, } = menuPackage;

    return (
        <article className="group min-w-0 border border-[#edeae2] bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(34,58,44,0.08)]">
            <div className="relative h-55 overflow-hidden bg-[#eee7da] max-[900px]:h-45 max-[680px]:h-57.5">
                <img
                    className="h-full object-cover transition-transform duration-400 group-hover:scale-[1.035]"
                    src={image}
                    alt={alt}
                    loading="lazy"
                />
                {tag && (<span className="absolute top-3.75 left-3.75 bg-rasa-green px-2.5 py-1.75 text-[9px] font-semibold tracking-[0.06em] text-white uppercase"> {tag}</span>)}
                <span className="absolute top-3.75 right-3.75 text-[9px] font-semibold tracking-[0.12em] text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.5)]">0{orderMenuPackage}</span>
            </div>
            <div className="px-5 pt-5.5 pb-5 max-[900px]:px-3.5 max-[900px]:py-4.5 max-[680px]:p-5">
                <p className="mb-2.25 text-[10px] font-semibold tracking-wide text-rasa-orange">{subtitle}</p>
                <div className="flex items-start justify-between gap-2 max-[900px]:flex-col max-[680px]:flex-row">
                    <h3 className="mb-0 font-serif text-[22px] font-semibold tracking-[-0.4px] text-rasa-green-dark">{name}</h3>
                    <span className="grid shrink-0 justify-items-end gap-0.5 text-rasa-green max-[900px]:flex max-[900px]:items-baseline max-[900px]:gap-1 max-[680px]:grid max-[680px]:justify-items-end max-[680px]:gap-0.5">
                        <strong className="text-[12px]">{price}</strong>
                        <small className="text-[9px] text-[#858b81]">{unit}</small>
                    </span>
                </div>
                <p className="mt-3.25 mb-4 min-h-10.5 text-[11px] leading-[1.75] text-rasa-muted max-[900px]:min-h-14.5 max-[680px]:min-h-0">{description}</p>
                <ul className="my-0 grid list-none gap-2 border-t border-[#efede7] py-3.5 pr-0 pl-0 text-[10px] text-[#526458]">
                    {items.map((item, index) => (<li className="before:mr-2.25 before:text-rasa-orange before:content-['✓']" key={index}>{item}</li>))}
                </ul>
                <WhatsAppLink
                    className="group/order mt-1.75 flex items-center justify-between border-t border-[#efede7] pt-3.25 text-[11px] font-semibold text-rasa-green"
                    message={`Halo Dapur Rasa, saya tertarik dengan ${name}. Boleh minta info lebih lanjut?`}
                >
                    Tanya paket ini <ArrowRight size={18} />
                </WhatsAppLink>
            </div>
        </article>
    )
};

export default MenuPackageCard;