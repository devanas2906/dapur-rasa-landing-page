export default function Brand({ light = false }) {
  return (
    <a
      className="inline-flex shrink-0 items-center gap-2.5"
      href="#beranda"
      aria-label="Dapur Rasa, ke beranda"
    >
      <span
        className={`grid size-10.5 place-items-center rounded-full ${
          light
            ? "bg-white/10 text-[#f0ae87] max-[680px]:size-9.5"
            : "bg-rasa-green-soft text-rasa-green max-[680px]:size-9.5"
        }`}
        aria-hidden="true"
      >
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 13.5c0-4.1 3.1-7.2 7-9 3.9 1.8 7 4.9 7 9a7 7 0 0 1-14 0Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 20c0-4.2.9-7.1 4-10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="grid gap-px">
        <strong className="font-serif text-[19px] leading-[1.1] font-semibold tracking-[-0.35px] max-[680px]:text-[17px]">
          Dapur Rasa
        </strong>
        <small className={`text-[9px] tracking-[0.045em] max-[680px]:text-[8px] ${light ? "text-[#c0cdc1]" : "text-rasa-muted"}`}>
          Rasa rumahan, sepenuh hati
        </small>
      </span>
    </a>
  );
}
