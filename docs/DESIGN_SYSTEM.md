# Portfolio V2 design system

Stage B brings the wide editorial shell, fixed navigation and portrait-led hero
to the existing static portfolio. The implementation uses original copy and
the approved Shivam Deshwal portrait.

## Foundations

- The CSS token layer uses charcoal canvas and surface colors, off-white text,
  cool-blue accents and a corresponding light palette. Visitors can choose
  Dark, Light or System. The portrait is treated as a consistently dark media
  band to keep foreground contrast predictable.
- Inter Variable is self-hosted as a 48 KB Latin WOFF2 with an accompanying SIL
  Open Font License. Body text uses system fallback where needed.
- Layout primitives support a 90 rem wide shell, a 69 rem standard shell and a
  52 rem reading shell, with 32 px desktop and 16–20 px smaller-screen gutters.
- The header is 82 px above 760 px and 70 px at smaller widths. The full-screen
  menu is used at 1100 px and below. The fixed header and the menu share the
  same navigation links. Native disclosure keeps them available with JavaScript
  disabled.
- Primary and secondary pills use consistent focus states and 250 ms motion.
  The SD entrance sits over the already available hero for 410 ms. Reduced
  motion removes the intro and transition effects.
- The hero photo source and dimensions are configured in the hero component.
  Desktop and mobile focus positions are CSS values. Replace the approved
  square preview image when the landscape portrait and crop are ready.

## Stage A baseline

The reference measured 82/82/82/70 px header heights at 1440, 1280, 768 and
390 px, respectively. Headline sizes were approximately 104, 92, 61 and 55 px.
Hero heights were approximately 930, 800, 1024 and 940 px. Stage B uses these
targets with content-driven growth available for zoomed or short viewports.

Reference browser captures and measurements are retained in the local Stage A
review archive outside the public repository. The archive is the comparison
baseline for future stages.

## Stage C editorial homepage

- The homepage adds wide section headings, a split column composition, warm
  portrait colour and dark editorial bands. Capabilities and About use a light
  paper surface in both site themes. Site navigation and content routes retain
  the selected theme.
- The hero media uses responsive WebP variants and independently configurable
  width, focal point, scale, colour and edge overlay. A full-width mobile crop
  fades into the body of the hero.
- The chapter rail uses sticky positioning and a native scroll-to-transform
  mapping only where the full content fits. Focus on an offscreen chapter link
  scrolls it into view. The initial HTML, smaller viewports and reduced motion
  all use a vertical reading layout.
- Reveals move slightly as sections enter the viewport and keep text at full
  contrast. Native disclosures provide keyboard access. The two-line marquee
  supports pausing and becomes a static wrapping list under reduced motion.

## Stage D secondary pages

- The editorial hero shares the full-width background, split introduction and
  large typography across directories and articles. Content bands use a 74 rem
  shell. The long-form case study places the contents rail on the right on
  wide screens and above the article on smaller screens.
- System diagrams share typography and colour tokens. Each chapter defines its
  own nodes, positions and paths. Dashed paths distinguish conceptual
  asynchronous, alternate and recovery flows as appropriate.
- The desktop chapter rail gives its panels more of the available visual
  height. Its final alignment leaves the case-study directory link and next
  homepage section available through normal scrolling.
- The navigation links to the implemented directories. Existing homepage
  anchors still resolve. Theme foreground and header background update
  together whenever a visitor switches themes.

## Stage E credibility and architecture

- Engineering Impact is an editorial ledger between the marquee and
  professional chapters. Values carry nearby labels for platform scale,
  reporting scope or reported savings, along with case-study links.
- The archival explorer uses a native radio group with three views, static SVG
  and CSS highlighting. The same component appears on the homepage and in
  `/architecture/#explorer`. Native keyboard selection works with JavaScript
  disabled. Each visible explanation is also a text alternative to the graphic.
- Chapter alignment preserves visible panel edges at the first and last
  desktop positions. The existing scroll mapping traverses the horizontal
  distance over approximately 87% of that distance vertically. Narrow, short,
  reduced-motion and no-script layouts continue to stack the panels.
- The marquee control keeps the native checkbox semantics with a styled pause
  indicator. The approved hero composition and responsive preload are retained.
