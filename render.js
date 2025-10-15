// render.js
const puppeteer = require('puppeteer');

(async () => {
  // Toggle this to true/false to show or hide the red X overlay
  const showX = true;

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1024, height: 1024 });

  // Build dynamic HTML content
  const html = `
  <div style="
    position: relative;
    width:1024px;
    height:1024px;
    border-radius:50%;
    background:#34313f;
    border:2rem solid #4e4a5a;
    box-shadow:
      0 8px 18px rgba(0,0,0,0.45),
      inset 0 3px 0 rgba(255,255,255,0.15),
      inset 0 -4px 0 rgba(0,0,0,0.55);
    background-image:
      radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), transparent 55%);
  ">
    ${''}
  </div>`;

  await page.setContent(html);

  const el = await page.$('div');
  await el.screenshot({ path: 'circle.png', omitBackground: true });
  await browser.close();

  console.log(`✅ circle.png rendered${showX ? ' with red X' : ''}`);
})();

const cancel = `<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 24 24"
     width="800" height="800"
     style="
       position:absolute;
       top:50%;
       left:50%;
       transform:translate(-50%, -50%);
       background:none;
       display:block;
     "
     fill="none">
  <!-- Outer darker stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#5a2a12"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="5" />
  <!-- Inner lighter stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#c1501f"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="3" />
</svg>
`;

const hammer = `<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 512 512"
     width="1024" height="1024">

  <!-- Red burst -->
  <path d="M200 280 L160 200 L240 220 L280 160 L300 240 L380 200 L340 280 L420 300 L340 320 L380 400 L300 360 L280 440 L240 360 L160 400 L200 320 L120 300 Z"
        fill="#d63a1a"
        stroke="#7b2a14"
        stroke-width="14"
        stroke-linejoin="round"
        transform="translate(-100, -130) scale(1.25)" />

  <!-- Hammer -->
  <g transform="rotate(-45 270 270) translate(-40,-80) scale(1.25)">
    <!-- Handle -->
    <rect x="250" y="250" width="40" height="180" rx="20" transform="translate(5,0)"
          fill="#b98a55"
          stroke="#7a522e"
          stroke-width="10" />
    <!-- Head -->
    <rect x="200" y="150" width="140" height="70" rx="15"
          fill="#80827b"
          stroke="#40443f"
          stroke-width="14"
          transform="translate(5, 50)" />
  </g>

</svg>
`;
const repair = `<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 512 512"
     width="1024" height="1024">

  

   <!-- Hammer -->
  <g transform="rotate(-45 270 270) translate(-40,-80) scale(1.25)">
    <!-- Handle -->
    <rect x="250" y="250" width="40" height="180" rx="20" transform="translate(5,0)"
          fill="#b98a55"
          stroke="#7a522e"
          stroke-width="10" />
    <!-- Head -->
    <rect x="200" y="150" width="140" height="70" rx="15"
          fill="#80827b"
          stroke="#40443f"
          stroke-width="14"
          transform="translate(5, 50)" />
  </g>

  <!-- Healing crosses -->
  <g transform="scale(6)">
    <g transform="translate(25, 10) rotate(45,0,0) scale(0.75)">
      <!-- Outer darker stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#73892b"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="5" />
  <!-- Inner lighter stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#aebd41"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="3" />
    </g>
   <g transform="translate(70, 15) rotate(45,0,0) scale(0.75)">
      <!-- Outer darker stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#73892b"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="5" />
  <!-- Inner lighter stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#aebd41"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="3" />
    </g>
   <g transform="translate(40, 50) rotate(45,0,0) scale(0.75)">
      <!-- Outer darker stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#73892b"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="5" />
  <!-- Inner lighter stroke -->
  <path d="M6 18L18 6M6 6l12 12"
        stroke="#aebd41"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="3" />
    </g>
  </g>

</svg>`;

const upgrade = `<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 512 512"
     width="1024" height="1024">
  <!-- Outer glow -->
  <path d="M256 64 L400 224 Q408 232 400 240 L336 240 L336 416 Q336 424 328 432 L184 432 Q176 424 176 416 L176 240 L112 240 Q104 232 112 224 L256 64 Z"
        fill="#61e294"
        opacity="0.4"/>
  <!-- Arrow body -->
  <path d="M256 80 L384 224 L328 224 L328 408 L184 408 L184 224 L128 224 L256 80 Z"
        fill="url(#grad)"
        stroke="#1c8a4f"
        stroke-width="12"
        stroke-linejoin="round"/>
  <defs>
    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7df4b2"/>
      <stop offset="100%" stop-color="#3fb86b"/>
    </linearGradient>
  </defs>
</svg>
`;
