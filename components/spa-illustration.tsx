// Editorial illustration, without implying a particular product model.
export function SpaIllustration() {
  return (
    <div className="media spa-illustration" role="img" aria-label="Illustrazione di una vasca idromassaggio vista dall'alto">
      <svg viewBox="0 0 600 400" fill="none" aria-hidden="true">
        <path d="M60 325H540M80 345H520" className="spa-floor" />
        <rect x="135" y="52" width="330" height="286" rx="80" className="spa-rim" />
        <rect x="156" y="73" width="288" height="244" rx="64" className="spa-water" />
        <path d="M188 127C188 107 202 99 222 99H247V145H188V127ZM353 99H378C398 99 412 107 412 127V145H353V99ZM188 245H247V291H222C202 291 188 283 188 263V245ZM353 245H412V263C412 283 398 291 378 291H353V245Z" className="spa-seats" />
        <path d="M235 186C262 170 284 202 310 186C336 170 359 202 385 186M216 212C243 196 265 228 291 212C317 196 340 228 366 212" className="spa-waves" />
        <circle cx="281" cy="137" r="7" className="spa-bubble" />
        <circle cx="315" cy="259" r="9" className="spa-bubble" />
        <circle cx="331" cy="151" r="4" className="spa-bubble" />
      </svg>
    </div>
  );
}
