(function (global) {
  const UI_ICONS = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'
  };

  function icon(name, size = 16, extra = "") {
    const filled = extra.includes("fill-heart");
    const paths = UI_ICONS[name] || UI_ICONS.sparkles;
    return `<svg class="icon ${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  }

  // Minimal editorial vector artwork for each product type
  function productArt(artType, primary = "#5d8a74") {
    const ink = "#2c2625";
    const soft = "#ffffff";
    const artMap = {
      headphones: `
        <path d="M36 96V74c0-24.3 19.7-44 44-44s44 19.7 44 44v22" stroke="${ink}" stroke-width="8" stroke-linecap="round" fill="none"/>
        <path d="M40 72c0-22.1 17.9-40 40-40s40 17.9 40 40" stroke="${primary}" stroke-width="4" stroke-linecap="round" fill="none"/>
        <rect x="26" y="74" width="22" height="44" rx="11" fill="${primary}" stroke="${ink}" stroke-width="3"/>
        <rect x="112" y="74" width="22" height="44" rx="11" fill="${primary}" stroke="${ink}" stroke-width="3"/>
        <rect x="33" y="83" width="8" height="26" rx="4" fill="${soft}" fill-opacity="0.5"/>
        <rect x="119" y="83" width="8" height="26" rx="4" fill="${soft}" fill-opacity="0.5"/>
      `,
      smartwatch: `
        <rect x="64" y="18" width="32" height="28" rx="6" fill="${primary}" stroke="${ink}" stroke-width="2.5"/>
        <rect x="64" y="106" width="32" height="28" rx="6" fill="${primary}" stroke="${ink}" stroke-width="2.5"/>
        <rect x="46" y="38" width="68" height="76" rx="18" fill="${ink}"/>
        <rect x="52" y="44" width="56" height="64" rx="13" fill="#2d3330"/>
        <circle cx="80" cy="76" r="20" stroke="${primary}" stroke-width="3" fill="none"/>
        <path d="M80 62v14l9 6" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
        <rect x="114" y="64" width="5" height="16" rx="2.5" fill="${ink}"/>
      `,
      earbuds: `
        <rect x="38" y="46" width="84" height="70" rx="28" fill="${soft}" stroke="${ink}" stroke-width="2.8"/>
        <path d="M38 74h84" stroke="${ink}" stroke-width="2.4" stroke-opacity="0.35"/>
        <circle cx="63" cy="60" r="10" fill="${primary}" stroke="${ink}" stroke-width="2"/>
        <circle cx="97" cy="60" r="10" fill="${primary}" stroke="${ink}" stroke-width="2"/>
        <circle cx="80" cy="92" r="3.5" fill="${primary}"/>
        <rect x="60" y="68" width="6" height="18" rx="3" fill="${primary}" stroke="${ink}" stroke-width="1.5"/>
        <rect x="94" y="68" width="6" height="18" rx="3" fill="${primary}" stroke="${ink}" stroke-width="1.5"/>
      `,
      keyboard: `
        <rect x="16" y="46" width="128" height="58" rx="11" fill="${soft}" stroke="${ink}" stroke-width="2.6"/>
        <rect x="24" y="54" width="112" height="42" rx="6" fill="#ebe6df"/>
        ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${28 + i * 13}" y="58" width="10" height="10" rx="2.5" fill="${i === 7 ? primary : soft}" stroke="${ink}" stroke-width="1.3"/>`).join("")}
        ${[0,1,2,3,4,5,6].map(i => `<rect x="${31 + i * 14}" y="71" width="11" height="10" rx="2.5" fill="${i === 0 ? primary : soft}" stroke="${ink}" stroke-width="1.3"/>`).join("")}
        <rect x="30" y="84" width="14" height="9" rx="2.5" fill="${soft}" stroke="${ink}" stroke-width="1.3"/>
        <rect x="47" y="84" width="58" height="9" rx="2.5" fill="${primary}" stroke="${ink}" stroke-width="1.3"/>
        <rect x="108" y="84" width="22" height="9" rx="2.5" fill="${soft}" stroke="${ink}" stroke-width="1.3"/>
      `,
      sneaker: `
        <path d="M22 96c0-10 10-18 22-24l24-22c6-6 14 2 20 8 8 8 18 12 34 14 14 2 20 12 20 24v6H22v-6Z" fill="${soft}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M22 96h120v12c0 3.3-2.7 6-6 6H28c-3.3 0-6-2.7-6-6V96Z" fill="${primary}" stroke="${ink}" stroke-width="2.6"/>
        <path d="M58 64l18 10M68 56l18 10" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M84 96c6-12 22-18 38-18" stroke="${primary}" stroke-width="4" stroke-linecap="round" fill="none"/>
      `,
      overshirt: `
        <path d="M52 28 32 42 18 76l18 8 12-22v64h64V62l12 22 18-8-14-34-20-14-14 10h-28L52 28Z" fill="${primary}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M80 38v88" stroke="${ink}" stroke-width="2.2" stroke-opacity="0.45"/>
        <rect x="55" y="64" width="18" height="18" rx="3" fill="${soft}" fill-opacity="0.4" stroke="${ink}" stroke-width="1.6"/>
        <rect x="87" y="64" width="18" height="18" rx="3" fill="${soft}" fill-opacity="0.4" stroke="${ink}" stroke-width="1.6"/>
        <circle cx="80" cy="54" r="2.2" fill="${soft}"/>
        <circle cx="80" cy="70" r="2.2" fill="${soft}"/>
        <circle cx="80" cy="86" r="2.2" fill="${soft}"/>
      `,
      tote: `
        <path d="M58 54V36c0-11 9.8-20 22-20s22 9 22 20v18" stroke="${ink}" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M40 50h80l8 74H32l8-74Z" fill="${soft}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="52" y="72" width="56" height="32" rx="8" fill="${primary}" fill-opacity="0.72" stroke="${ink}" stroke-width="1.8"/>
        <path d="M62 88h36" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
      `,
      backpack: `
        <path d="M64 34c0-9 7.2-16 16-16s16 7 16 16" stroke="${ink}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <rect x="42" y="34" width="76" height="92" rx="26" fill="${primary}" stroke="${ink}" stroke-width="2.8"/>
        <path d="M44 68h72" stroke="${ink}" stroke-width="2.2" stroke-opacity="0.4"/>
        <rect x="56" y="76" width="48" height="34" rx="10" fill="${soft}" fill-opacity="0.45" stroke="${ink}" stroke-width="2"/>
        <path d="M64 88h32" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
      `,
      chair: `
        <rect x="48" y="24" width="64" height="52" rx="18" fill="${primary}" stroke="${ink}" stroke-width="2.8"/>
        <path d="M36 74h88c4 0 8 3 8 8v6H28v-6c0-5 4-8 8-8Z" fill="${soft}" stroke="${ink}" stroke-width="2.6"/>
        <path d="M80 88v28M52 126l28-10 28 10" stroke="${ink}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="50" cy="128" r="4" fill="${ink}"/>
        <circle cx="80" cy="128" r="4" fill="${ink}"/>
        <circle cx="110" cy="128" r="4" fill="${ink}"/>
      `,
      lamp: `
        <path d="M46 66c0-22 15-38 34-38s34 16 34 38H46Z" fill="${primary}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M80 66v44" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="80" cy="116" rx="28" ry="8" fill="${soft}" stroke="${ink}" stroke-width="2.6"/>
        <circle cx="80" cy="74" r="6" fill="#fde68a"/>
      `,
      carafe: `
        <ellipse cx="80" cy="30" rx="18" ry="7" fill="${primary}" stroke="${ink}" stroke-width="2.4"/>
        <path d="M64 32 54 68c-4 14-8 24-8 34 0 14 15 24 34 24s34-10 34-24c0-10-4-20-8-34L96 32" fill="${soft}" fill-opacity="0.72" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M50 96c8 6 20 9 30 9s22-3 30-9c2 14-12 25-30 25s-32-11-30-25Z" fill="${primary}" fill-opacity="0.55"/>
        <path d="M66 54c-4 16-6 26-6 36" stroke="${soft}" stroke-width="4" stroke-linecap="round"/>
      `,
      diffuser: `
        <path d="M68 20v36M82 14v42M94 24v32" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M56 58h48l6 56a12 12 0 0 1-12 13H62a12 12 0 0 1-12-13l6-56Z" fill="${soft}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="59" y="82" width="42" height="26" rx="6" fill="${primary}" stroke="${ink}" stroke-width="1.6"/>
        <path d="M69 95h22" stroke="${soft}" stroke-width="2.6" stroke-linecap="round"/>
      `
    };
    const inner = artMap[artType] || artMap.lamp;
    return `<svg class="product-svg" viewBox="0 0 160 148" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  }

  global.SHOPLY = global.SHOPLY || {};
  global.SHOPLY.icon = icon;
  global.SHOPLY.productArt = productArt;
})(window);
