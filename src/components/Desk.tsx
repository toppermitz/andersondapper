export default function Desk() {
  return (
    <div className="scene" aria-hidden="true">
      <svg className="desk" viewBox="0 0 1536 1024" fill="none" shapeRendering="crispEdges">
        <defs>
          <clipPath id="screen">
            <path d="M856 373L1099 350L1084 578L836 565Z" />
          </clipPath>
          <clipPath id="sky">
            <path d="M530 0H1258V236L802 278V138H530Z" />
          </clipPath>
          <radialGradient id="lamp">
            <stop stopColor="#ffec95" stopOpacity=".6" />
            <stop offset="1" stopColor="#ff8d21" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#43e6ff" stopOpacity="0" />
            <stop offset="1" stopColor="#99eeff" stopOpacity=".18" />
          </linearGradient>
          <path id="spark" d="M-2 -9H2V-2H9V2H2V9H-2V2H-9V-2H-2Z" />
          <path id="bird" d="M0 0H8V3H12V6H16V3H20V0H28V3H22V6H18V9H10V6H6V3H0Z" />
        </defs>
        <g className="night">
          <circle className="glow" cx="1345" cy="345" r="160" fill="url(#lamp)" />
          <g fill="#fff7d0">
            <use href="#spark" x="827" y="81" />
            <use href="#spark" x="1014" y="112" />
            <use href="#spark" x="1160" y="53" />
            <path className="meteor" d="M1150 45L804 209" stroke="#fff6de" strokeWidth="4" />
          </g>
        </g>
        <g clipPath="url(#sky)">
          <g className="flock" fill="#263459">
            <use href="#bird" x="530" y="152" />
            <use href="#bird" x="582" y="131" />
            <use href="#bird" x="626" y="156" />
          </g>
        </g>
        <g className="steam" stroke="#fff2df" strokeWidth="10">
          <path d="M621 664V647H608V628H631V616H641V601H623V580H629V563H615V541" />
          <path d="M613 664V650H601V635H614V622H632V604H617V588H609V570H619V551H633V536" />
        </g>
        <g clipPath="url(#screen)">
          <g fill="#01202a" className="typing">
            <path d="M889 527H1076V536H889Z" />
            <path d="M903 536H1076V548H903Z" />
            <path d="M903 548H1076V557H903Z" />
          </g>
          <path className="caret" fill="#bcffe0" d="M908 556H917V563H908Z" />
          <path className="scan" d="M830 299H1106V349H830Z" fill="url(#beam)" />
        </g>
        <path className="led" d="M1072 611H1079V618H1072Z" fill="#eeffb6" />
      </svg>
    </div>
  )
}
