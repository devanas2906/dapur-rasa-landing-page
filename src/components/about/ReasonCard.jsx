const ReasonCard = ({ aboutReason,index }) => {
    const { number, title, text, Icon,} = aboutReason;

    return (
        <article
            className={`min-h-55 pt-6.5 pr-7 pb-7 pl-0 max-[680px]:min-h-0 max-[680px]:px-0 max-[680px]:pt-5.5 max-[680px]:pb-6 ${index > 0
                ? "border-l border-[#dedfd5] pl-7 max-[680px]:border-t max-[680px]:border-l-0 max-[680px]:px-0 max-[680px]:pt-5.5 max-[680px]:pb-6"
                : ""
                }`}
        >
            <div className="mb-5.75 flex items-start justify-between max-[680px]:mb-3.75">
                <span className="text-rasa-orange"><Icon size={18} /></span>
                <span className="font-serif text-[13px] text-[#a6a89e]">{number}</span>
            </div>
            <h3 className="mb-2 font-serif text-[21px] font-semibold text-rasa-green-dark">{title}</h3>
            <p className="mb-0 max-w-72.5 text-[11px] leading-[1.8] text-rasa-muted max-[680px]:max-w-95">{text}</p>
        </article>
    );
};

export default ReasonCard;