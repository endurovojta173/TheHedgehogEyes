interface WoodcutPlateProps {
  imageSrc: string | null
  imageAlt: string
  caption: string
}

/**
 * Framed visual plate for the dark project section.
 * Displays real artwork once `studioConfig.projectImage` is provided;
 * otherwise shows a restrained linocut-inspired SVG echoing the spiky geometry
 * of the studio logo and subtle Slavic diamond border marks.
 */
export function WoodcutPlate({ imageSrc, imageAlt, caption }: WoodcutPlateProps) {
  return (
    <figure className="woodcut-plate">
      <div className="woodcut-plate__frame">
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} className="woodcut-plate__img" />
        ) : (
          <svg
            viewBox="0 0 420 500"
            className="woodcut-plate__svg"
            role="img"
            aria-label={imageAlt}
          >
            {/* Dark block ground */}
            <rect width="420" height="500" fill="#0d0c0a" />

            {/* Fine inner plate rule */}
            <rect
              x="16"
              y="16"
              width="388"
              height="468"
              fill="none"
              stroke="rgba(235, 227, 208, 0.22)"
              strokeWidth="1"
            />

            {/* Slavic geometric diamond/rhombus registration ticks (top & bottom) */}
            <g stroke="rgba(235, 227, 208, 0.35)" fill="none" strokeWidth="1">
              <polygon points="210,28 218,36 210,44 202,36" />
              <line x1="176" y1="36" x2="196" y2="36" />
              <line x1="224" y1="36" x2="244" y2="36" />

              <polygon points="210,456 218,464 210,472 202,464" />
              <line x1="176" y1="464" x2="196" y2="464" />
              <line x1="224" y1="464" x2="244" y2="464" />
            </g>

            {/* Quiet carved sky lines (woodcut gouge rhythm) */}
            <g stroke="rgba(235, 227, 208, 0.08)" strokeWidth="1">
              <line x1="36" y1="92" x2="384" y2="92" />
              <line x1="36" y1="108" x2="164" y2="108" />
              <line x1="256" y1="108" x2="384" y2="108" />
              <line x1="36" y1="124" x2="140" y2="124" />
              <line x1="280" y1="124" x2="384" y2="124" />
              <line x1="36" y1="140" x2="132" y2="140" />
              <line x1="288" y1="140" x2="384" y2="140" />
              <line x1="36" y1="156" x2="130" y2="156" />
              <line x1="290" y1="156" x2="384" y2="156" />
              <line x1="36" y1="172" x2="384" y2="172" />
            </g>

            {/* Pale bone moon disk with carved eclipse notch */}
            <circle cx="210" cy="146" r="52" fill="#e9ddaf" />
            <circle cx="228" cy="138" r="46" fill="#0d0c0a" />

            {/* Subtle moss & vermilion pinpoint stars echoing logo accents */}
            <circle cx="104" cy="112" r="2.2" fill="#9dc210" opacity="0.85" />
            <circle cx="318" cy="154" r="2" fill="#c92620" opacity="0.9" />
            <line x1="210" y1="206" x2="210" y2="232" stroke="rgba(235, 227, 208, 0.25)" strokeWidth="1" />

            {/* Midground ridge */}
            <polygon
              points="16,320 68,262 96,294 148,236 196,298 228,268 278,224 334,292 368,256 404,310 404,444 16,444"
              fill="#191714"
              stroke="rgba(235, 227, 208, 0.16)"
              strokeWidth="1"
            />

            {/* Foreground angular spruce/thorn silhouettes echoing the spiky logo */}
            <g fill="#080807" stroke="rgba(235, 227, 208, 0.3)" strokeWidth="1" strokeLinejoin="miter">
              <polygon points="16,444 16,344 48,268 62,334 94,254 114,348 142,296 164,370 164,444" />
              <polygon points="404,444 404,332 374,244 352,330 320,262 296,352 268,308 248,376 248,444" />
              {/* Center lower spiky silhouette */}
              <polygon points="118,444 156,356 176,392 210,304 244,392 266,348 304,444" fill="#0c0b09" />
            </g>

            {/* Slavic diamond boundary eye carved in the clearing */}
            <polygon
              points="210,376 226,394 210,412 194,394"
              fill="none"
              stroke="#ebe3d0"
              strokeWidth="1.2"
            />
            <circle cx="210" cy="394" r="3.2" fill="#9dc210" />

            {/* Ground rule */}
            <line x1="16" y1="444" x2="404" y2="444" stroke="rgba(235, 227, 208, 0.25)" strokeWidth="1" />
          </svg>
        )}
      </div>
      <figcaption className="woodcut-plate__caption mono-label">
        <span>{caption}</span>
        <span className="woodcut-plate__mark" aria-hidden="true">
          +
        </span>
      </figcaption>
    </figure>
  )
}
