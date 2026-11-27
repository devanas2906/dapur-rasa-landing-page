import { ArrowRight } from "lucide-react";

const OrderStepCard = ({ orderStep }) => {
    const { number, title, text } = orderStep;
    return (
        <article className="grid min-h-26 grid-cols-[40px_1fr_20px] items-center gap-4.5 border-b border-rasa-line max-[680px]:min-h-25 max-[680px]:grid-cols-[28px_1fr_18px] max-[680px]:gap-3">
            <span className="self-start pt-7.5 font-serif text-[14px] text-rasa-orange">{number}</span>
            <div>
                <h3 className="mb-1.5 font-serif text-[19px] font-semibold text-rasa-green-dark max-[680px]:text-[18px]">{title} </h3>
                <p className="mb-0 max-w-97.5 text-[10px] leading-[1.7] text-rasa-muted">{text}</p>
            </div>
            <ArrowRight size={18} />
        </article>
    );
};

export default OrderStepCard;