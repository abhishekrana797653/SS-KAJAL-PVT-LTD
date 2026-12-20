/**
 * SS KAJAL KRAFT PVT. LTD. — Main Interactive TypeScript Module
 * Strictly Vanilla TypeScript (ES2020) — zero frameworks or external libraries.
 */

                        
         
             
              
           
             
               
                 

                                                            

                     
                      
                         
                       
                         
                           
 

                       
                      
                          
                         
                                                       
                                    
                                    
                                           
                                 
                         
                       
 

                         
                      
                         
                                                       
                                 
                                           
                         
                               
                          
                               
                         
                       
 

                           
                        
                         
                         
                           
                           
 

                            
                            
                                                                  
 

const STUDIO_PHONE_RAW = '919337378421';
const STUDIO_NAME = 'SS KAJAL KRAFT PVT. LTD.';

const HERO_SLIDES                       = [
  {
    id: 1,
    image: 'assets/images/hero-exterior.jpg',
    alt: 'Grand warm ivory luxury villa exterior featuring decorative window mouldings, fluted pilasters, and deep sculpted cornices in golden-hour sunlight',
    label: 'Exterior Architecture',
    caption: 'Classical Facade & Decorative Window Surrounds',
  },
  {
    id: 2,
    image: 'assets/images/service-elevation-design.jpg',
    alt: 'Complete contemporary-classical villa front elevation illuminated at twilight with warm uplighting highlighting layered cornices and portico columns',
    label: 'Elevation Design',
    caption: 'Symmetrical Residence Elevation & Cornice Hierarchy',
  },
  {
    id: 3,
    image: 'assets/images/about-interior.jpg',
    alt: 'Serene luxury gallery salon interior with symmetrical boiserie wall mouldings, carved plaster arched doorway, and champagne-gold wall sconce',
    label: 'Interior Mouldings',
    caption: 'Tailored Boiserie Wall Panels & Plaster Archways',
  },
];

const SERVICES_DATA                         = [
  {
    id: 'window-mouldings',
    number: '01',
    title: 'Decorative Window Mouldings',
    category: 'windows',
    shortDescription:
      'Sculpted sills, arched pediments, keystones, and profiled surrounds engineered to frame every window with poised architectural depth.',
    detailedOverview:
      'Our decorative window mouldings transform plain openings into distinguished focal points on both classical and contemporary residences. Each sill, pilaster trim, header, and keystone is proportioned to the window scale and facade rhythm so daylight casts crisp, intentional shadow lines from morning to dusk.',
    applications: [
      'Arched & rectangular window architraves',
      'Central carved keystones & pediment hoods',
      'Profiled projecting sills with corbel brackets',
      'Double-height bay window continuous surrounds',
    ],
    finishPalette: 'Weather-ready exterior ivory stucco, matte limestone tones & custom facade shades',
    image: 'assets/images/service-window-mouldings.jpg',
    alt: 'Tall residential window framed by sculpted warm ivory classical architrave mouldings, central keystone, and profiled corbel sill',
  },
  {
    id: 'exterior-cornices',
    number: '02',
    title: 'Exterior Cornices & Architectural Details',
    category: 'cornices',
    shortDescription:
      'Multi-tier roofline cornices, dentil friezes, horizontal string courses, and parapet trims that crown facades with lasting poise.',
    detailedOverview:
      'Cornices define the skyline and horizontal grace of fine architecture. We produce and install crisp, structurally balanced exterior cornice systems, dentil bands, modillion brackets, and corner quoins that tie together multi-storey elevations while sheltering upper walls gracefully.',
    applications: [
      'Main roofline crown cornices & fascia mouldings',
      'Dentil friezes & decorative bracket modillions',
      'Inter-floor horizontal string courses & bands',
      'Parapet balustrades, finials & corner trims',
    ],
    finishPalette: 'Fine smooth plaster, warm limestone cream, off-white architectural matte coatings',
    image: 'assets/images/service-exterior-cornices.jpg',
    alt: 'Upward architectural detail of multi-tier projecting exterior crown cornice, dentil frieze, and carved bracket modillions',
  },
  {
    id: 'door-frames',
    number: '03',
    title: 'Door Frame Designs',
    category: 'doors',
    shortDescription:
      'Monumental fluted pilasters, tailored entablatures, and interior arched portals that turn every threshold into an architectural moment.',
    detailedOverview:
      'Whether framing a grand residential entrance or guiding transitions between gallery rooms, our door frames unite classical joinery proportions with clean contemporary precision. Every profile aligns flush with adjacent skirting, dado rails, and stone floors.',
    applications: [
      'Grand entrance door pilasters & pediment surrounds',
      'Sculpted interior arched plaster portals',
      'Double-door architectural casing & corner rosettes',
      'Lobby & courtyard transition gateway framing',
    ],
    finishPalette: 'Ivory & soft beige carved profiles paired naturally with timber, stone & brass hardware',
    image: 'assets/images/service-door-frames.jpg',
    alt: 'Grand dark charcoal double entrance door framed by tall fluted warm ivory pilasters and classical pediment moulding',
  },
  {
    id: 'wall-mouldings',
    number: '04',
    title: 'Wall Mouldings & Wall Decorations',
    category: 'mouldings',
    shortDescription:
      'Symmetrical boiserie panelling, dado chair rails, geometric feature frames, and deep skirting tailored for calm luxury interiors.',
    detailedOverview:
      'Wall mouldings bring quiet tactile luxury to living salons, master suites, dining rooms, and reception lobbies without visual clutter. From restrained contemporary single-line frames to layered European double boiserie panels, every layout is drawn to exact wall geometry before installation.',
    applications: [
      'Living room & foyer classical boiserie panelling',
      'Minimalist slim-profile contemporary wall frames',
      'Dado rails, wainscoting & tall architectural skirting',
      'Headboard feature walls & double-height stairwell rhythm',
    ],
    finishPalette: 'Warm ivory limewash, seamless matte emulsion, monochrome tonal painted reliefs',
    image: 'assets/images/service-wall-mouldings.jpg',
    alt: 'Double-height matte warm ivory interior wall adorned with crisp symmetrical geometric boiserie mouldings and warm cove lighting',
  },
  {
    id: 'interior-decor',
    number: '05',
    title: 'Interior Decorative Elements',
    category: 'mouldings',
    shortDescription:
      'Ceiling medallions, stepped cove crown mouldings, framed wall alcoves, and refined trims harmonising lighting and volume.',
    detailedOverview:
      'True interior richness lives in the graceful transitions where walls meet ceilings and where light meets sculpted form. Our interior decorative elements integrate effortlessly with chandeliers, concealed cove lighting, archways, and bespoke niches to create cohesive spaces.',
    applications: [
      'Ornate & minimalist central ceiling medallions',
      'Multi-stepped cornice & indirect LED cove profiles',
      'Decorative framed wall niches & archway crowns',
      'Corridor pilasters & refined coffered ceiling trims',
    ],
    finishPalette: 'Pure off-white, warm chalk ivory, subtle champagne-gold accent detailing',
    image: 'assets/images/service-interior-decor.jpg',
    alt: 'High-ceilinged luxury foyer featuring a sculpted plaster ceiling medallion, layered crown moulding, and champagne-gold chandelier',
  },
  {
    id: 'elevation-designs',
    number: '06',
    title: 'Architectural Elevation Designs',
    category: 'elevations',
    shortDescription:
      'End-to-end exterior facade concepts balancing symmetry, cornice hierarchy, column rhythm, and decorative detailing across storeys.',
    detailedOverview:
      'We approach an entire building exterior as a single unified composition. By coordinating window surrounds, roofline cornices, portico columns, balconies, and facade relief bands together, we deliver residences and commercial frontages with unmistakable architectural presence.',
    applications: [
      'Independent luxury villa & bungalow facades',
      'Contemporary-classical townhouse elevations',
      'Boutique hospitality & commercial frontage styling',
      'Exterior renovation & moulding upgrade concepts',
    ],
    finishPalette: 'Coordinated warm ivory, travertine beige, subtle charcoal glazing & warm uplighting',
    image: 'assets/images/service-elevation-design.jpg',
    alt: 'Full twilight front elevation of a contemporary-classical villa featuring symmetrical decorative mouldings and warm lighting',
  },
];

const PORTFOLIO_DATA                           = [
  {
    id: 'plate-01',
    title: 'Signature Fluted Column Window Surround',
    category: 'windows',
    categoryLabel: 'Window Frames',
    orientation: 'landscape',
    style: 'Classical Exterior',
    application: 'Twin casement brick facade window',
    finish: 'Sculpted white dentil hood & central fluted column',
    description:
      'SS Kajal Kraft Pvt. Ltd. showcase window frame combining crisp white architrave profiles, a central fluted divider column, and a projecting dentil cornice over warm brickwork.',
    image: 'assets/images/portfolio-sskajal-window.jpg',
    alt: 'SS Kajal Kraft Pvt. Ltd. decorative white window moulding frame with dentil cornice header and central fluted column',
  },
  {
    id: 'plate-02',
    title: 'Residential Classical Facade Elevation',
    category: 'elevations',
    categoryLabel: 'Elevation Designs',
    orientation: 'portrait',
    style: 'Neoclassical Residential',
    application: 'Multi-storey residence front elevation',
    finish: 'Fluted pilasters, window trims & parapet balustrade',
    description:
      'A completed residential elevation unifying fluted corner pilasters, layered horizontal cornice bands, framed rectangular windows, and a classical rooftop balustrade.',
    image: 'assets/images/portfolio-residential-elevation.jpg',
    alt: 'Completed classical residential facade featuring fluted pilasters, profiled window trims, horizontal cornice bands, and parapet balustrade',
  },
  {
    id: 'plate-03',
    title: 'Symmetrical Classical Villa Elevation',
    category: 'elevations',
    categoryLabel: 'Elevation Designs',
    orientation: 'wide',
    style: 'Contemporary-Classical',
    application: 'Full residential front facade concept',
    finish: 'Warm ivory stucco & travertine trim bands',
    description:
      'A grand three-bay villa elevation study uniting symmetrical pedimented windows, a recessed arched entrance, fluted pilasters, and a continuous balustraded roofline.',
    image: 'assets/images/hero-exterior.jpg',
    alt: 'Grand three-bay warm ivory luxury villa elevation with symmetrical decorative windows, pilasters, and rooftop balustrade',
  },
  {
    id: 'plate-04',
    title: 'Classical Pilaster Profile Collection',
    category: 'columns',
    categoryLabel: 'Classical Columns',
    orientation: 'landscape',
    style: 'Classical Reference Catalog',
    application: 'Interior & exterior wall pilasters',
    finish: 'Plain, fluted, panelled & Corinthian-capital options',
    description:
      'A visual guide to five versatile classical pilaster proportions — spanning crisp stepped shafts, fluted channels, ornamental relief panels, and sculpted acanthus capitals.',
    image: 'assets/images/portfolio-column-catalog.jpg',
    alt: 'Five classical decorative pilaster and column moulding styles showing plain, fluted, panelled, Corinthian, and motif designs',
  },
  {
    id: 'plate-05',
    title: 'Neoclassical Fluted Portico Colonnade',
    category: 'columns',
    categoryLabel: 'Classical Columns',
    orientation: 'portrait',
    style: 'Corinthian-Inspired',
    application: 'Grand villa entry portico',
    finish: 'Fluted pale ivory carved stone finish',
    description:
      'Three stately fluted columns crowned by delicately carved capitals support a crisp dentil architrave, creating rhythmic shadow play in diagonal morning light.',
    image: 'assets/images/project-classical-columns.jpg',
    alt: 'Three soaring fluted neoclassical columns topped with carved Corinthian-inspired capitals supporting a dentil cornice',
  },
  {
    id: 'plate-06',
    title: 'Ornate Corner Wall Moulding Panels',
    category: 'mouldings',
    categoryLabel: 'Wall Mouldings',
    orientation: 'portrait',
    style: 'Classic European Boiserie',
    application: 'Living room & bedroom accent walls',
    finish: 'Fine white panel trims & carved corner motifs',
    description:
      'Crisp vertical rectangular wall frames accented with delicate symmetrical floral corner ornaments add timeless poise and relief across sunlit interior walls.',
    image: 'assets/images/portfolio-ornate-wall-panel.jpg',
    alt: 'Vertical white interior wall moulding panels adorned with ornate carved floral corner ornaments',
  },
  {
    id: 'plate-07',
    title: 'Arched Living Salon Pilaster Portal',
    category: 'doors',
    categoryLabel: 'Door Frames',
    orientation: 'landscape',
    style: 'Transitional Classical',
    application: 'Wide open-plan interior archway',
    finish: 'Paneled pilasters, curved trim & central keystone',
    description:
      'A generous rounded interior archway framed by panelled side pilasters and a refined central keystone elegantly separates reception spaces without blocking daylight.',
    image: 'assets/images/portfolio-arched-living.jpg',
    alt: 'Wide curved interior arched doorway framed by classical panelled pilasters and a central keystone opening into a living room',
  },
  {
    id: 'plate-08',
    title: 'Sculpted Gallery Arch Portal',
    category: 'doors',
    categoryLabel: 'Door Frames',
    orientation: 'portrait',
    style: 'Refined Neoclassical',
    application: 'Interior corridor & suite threshold',
    finish: 'Layered plaster trim with subtle brass inlay',
    description:
      'An interior arched doorway framed by fluted jambs, corner rosettes, and a slender champagne-gold accent strip opening onto honed travertine flooring.',
    image: 'assets/images/project-carved-doorway.jpg',
    alt: 'Bespoke sculpted warm ivory arched plaster portal doorway opening into a sunlit travertine gallery corridor',
  },
  {
    id: 'plate-09',
    title: 'Ornate Floral Ceiling Cornice & Arch',
    category: 'cornices',
    categoryLabel: 'Exterior Cornices',
    orientation: 'portrait',
    style: 'Classical Relief Craft',
    application: 'Double-height foyer & stair hall crowns',
    finish: 'Deep-relief sculpted floral white plaster',
    description:
      'Rich floral ceiling cornice detailing sweeps gracefully across an upper wall junction, meeting a fluted pilaster capital and curved interior arch opening.',
    image: 'assets/images/portfolio-floral-cornice.jpg',
    alt: 'Close-up of ornate floral carved white plaster ceiling cornice meeting a decorative pilaster capital and arched opening',
  },
  {
    id: 'plate-10',
    title: 'Corner Cornice & Parapet Balustrade',
    category: 'cornices',
    categoryLabel: 'Exterior Cornices',
    orientation: 'landscape',
    style: 'Estate Classical',
    application: 'Multi-storey facade roofline',
    finish: 'Warm limestone matte architectural profile',
    description:
      'Intersecting roofline cornices, frieze detailing, recessed window pediments, and balanced parapet balustrades resolved cleanly at the architectural corner.',
    image: 'assets/images/project-exterior-frieze.jpg',
    alt: 'Luxury villa corner elevation showing continuous decorative exterior cornice, frieze band, and parapet balustrade',
  },
  {
    id: 'plate-11',
    title: 'Double-Height Minimalist Wall Boiserie',
    category: 'mouldings',
    categoryLabel: 'Wall Mouldings',
    orientation: 'portrait',
    style: 'Modern European',
    application: 'Private suite & lounge feature wall',
    finish: 'Matte ivory slim-profile wall panels',
    description:
      'Symmetrical modern wall moulding frames paired with soft perimeter cove lighting demonstrate how restrained geometry brings quiet height to serene interiors.',
    image: 'assets/images/service-wall-mouldings.jpg',
    alt: 'Double-height matte warm ivory interior wall with crisp geometric wall mouldings and soft warm cove light',
  },
  {
    id: 'plate-12',
    title: 'Classical Pediment Window Elevation Study',
    category: 'windows',
    categoryLabel: 'Window Frames',
    orientation: 'portrait',
    style: 'Heritage Elevation Template',
    application: 'Statement exterior feature window',
    finish: 'Scroll crest pediment, dentil bar & fluted jambs',
    description:
      'An architectural elevation profile uniting a sculpted scroll-and-cartouche pediment crest, dentil frieze header, acanthus side corbels, and fluted pilaster surrounds.',
    image: 'assets/images/portfolio-window-frame-drawing.jpg',
    alt: 'Detailed classical window frame elevation study featuring ornate scroll pediment, dentil frieze, fluted jambs, and profiled sill',
  },
  {
    id: 'plate-13',
    title: 'Exterior Profiled Cornice Detail',
    category: 'cornices',
    categoryLabel: 'Exterior Cornices',
    orientation: 'landscape',
    style: 'Clean Contemporary Trim',
    application: 'Roofline overhang & fascia edge',
    finish: 'Smooth warm cream stepped moulding band',
    description:
      'A crisp close-up of a minimalist multi-stepped exterior cornice finished in warm ivory-cream, demonstrating smooth linear continuity against open sky.',
    image: 'assets/images/portfolio-exterior-cornice-closeup.jpg',
    alt: 'Close-up photograph of a smooth warm cream stepped exterior cornice moulding profile against clear sky',
  },
  {
    id: 'plate-14',
    title: 'Keystone Casement Window Frame',
    category: 'windows',
    categoryLabel: 'Window Frames',
    orientation: 'landscape',
    style: 'Timeless Classical',
    application: 'Exterior residential facade window',
    finish: 'Warm ivory stucco & charcoal frame contrast',
    description:
      'An arched pediment hood, carved central keystone, fluted side trims, and profiled corbel sill frame slim matte-charcoal glazing with enduring elegance.',
    image: 'assets/images/service-window-mouldings.jpg',
    alt: 'Close-up of a tall charcoal casement window framed by classical arched pediment moulding and keystone',
  },
  {
    id: 'plate-15',
    title: 'Fluted Pilaster & Wall Frame Installation',
    category: 'mouldings',
    categoryLabel: 'Wall Mouldings',
    orientation: 'portrait',
    style: 'On-Site Craftsmanship',
    application: 'Double-height feature wall execution',
    finish: 'Precision-aligned fluted pilasters & panel reliefs',
    description:
      'Hands-on installation highlighting how vertical fluted pilasters and ornamental panel reliefs are levelled seamlessly alongside concealed interior lighting provisions.',
    image: 'assets/images/portfolio-pilaster-installation.jpg',
    alt: 'Craftsman installing vertical fluted architectural wall pilasters alongside classical ornamental moulding panels',
  },
  {
    id: 'plate-16',
    title: 'Fluted Pilaster Grand Entrance Frame',
    category: 'doors',
    categoryLabel: 'Door Frames',
    orientation: 'landscape',
    style: 'Grand Residential',
    application: 'Main villa double entrance',
    finish: 'Ivory stone surround & deep charcoal doors',
    description:
      'Full-height fluted pilasters and a clean entablature surround anchor the main entrance, framing rich timber doors accented with understated champagne-brass pulls.',
    image: 'assets/images/service-door-frames.jpg',
    alt: 'Grand residential double entrance door framed by tall fluted warm ivory pilasters and sculpted pediment',
  },
  {
    id: 'plate-17',
    title: 'Multi-Tier Dentil Roofline Cornice',
    category: 'cornices',
    categoryLabel: 'Exterior Cornices',
    orientation: 'landscape',
    style: 'Classical Architectural',
    application: 'Upper facade crown detailing',
    finish: 'Precision-cast warm limestone profile',
    description:
      'Layered projecting crown bands, crisp dentil blocks, and modillion brackets create dramatic light-and-shadow contrast against clear morning skies.',
    image: 'assets/images/service-exterior-cornices.jpg',
    alt: 'Low-angle detail of multi-tier projecting crown cornice with dentil frieze and ornamental bracket modillions',
  },
  {
    id: 'plate-18',
    title: 'Twilight Residential Facade Illumination',
    category: 'elevations',
    categoryLabel: 'Elevation Designs',
    orientation: 'landscape',
    style: 'Modern Classical Estate',
    application: 'Complete exterior architectural lighting',
    finish: 'Warm ivory render & subtle facade uplights',
    description:
      'Thoughtfully layered cornices, arched openings, and portico columns glow quietly at dusk as warm architectural uplighting accentuates every sculptural relief.',
    image: 'assets/images/service-elevation-design.jpg',
    alt: 'Twilight view of a symmetrical luxury residence elevation illuminated with subtle warm architectural uplighting',
  },
];

const SERVICE_FILTER_MAP                                   = {
  'window-mouldings': 'Decorative Window Mouldings',
  'exterior-cornices': 'Exterior Cornices & Architectural Details',
  'door-frames': 'Door Frame Designs',
  'wall-mouldings': 'Wall Mouldings & Wall Decorations',
  'interior-decor': 'Interior Decorative Elements',
  'elevation-designs': 'Architectural Elevation Designs',
};

function prefersReducedMotion()          {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getElement                       (selector        , root             = document)           {
  return root.querySelector   (selector);
}

function escapeHtml(raw        )         {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildWhatsAppUrl(message        )         {
  return `https://wa.me/${STUDIO_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

/** Smoothly scrolls to a section ID while compensating for the fixed header height. */
function scrollToSection(sectionId        )       {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const header = getElement             ('.site-header');
  const offset = header ? header.offsetHeight : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - offset + 2;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

/** Pre-selects a service in the consultation form and scrolls to #contact. */
function navigateToInquiry(serviceLabel        , notePrefix         )       {
  const select = getElement                   ('#contact-service');
  const details = getElement                     ('#contact-details');
  const nameInput = getElement                  ('#contact-name');

  if (select) {
    const matchedOption = Array.from(select.options).find(
      (opt) => opt.value === serviceLabel || opt.textContent?.trim() === serviceLabel
    );
    if (matchedOption) {
      select.value = matchedOption.value;
    }
  }

  if (details && notePrefix && details.value.trim().length === 0) {
    details.value = notePrefix;
    details.dispatchEvent(new Event('input', { bubbles: true }));
  }

  scrollToSection('contact');

  if (nameInput) {
    window.setTimeout(() => {
      nameInput.focus({ preventScroll: true });
    }, prefersReducedMotion() ? 0 : 650);
  }
}

/** 1. Navigation Bar, Active Links & Mobile Drawer */
class NavigationController {
                   header                    ;
                   toggleBtn                          ;
                   drawer                    ;
                   overlay                    ;
                   closeBtn                          ;
                   navLinks                               ;
                   floatingBar                    ;
          isOpen = false;

  constructor() {
    this.header = getElement             ('.site-header');
    this.toggleBtn = getElement                   ('#nav-toggle');
    this.drawer = getElement             ('#mobile-drawer');
    this.overlay = getElement             ('#drawer-overlay');
    this.closeBtn = getElement                   ('#drawer-close');
    this.navLinks = document.querySelectorAll                   ('.nav-link');
    this.floatingBar = getElement             ('#floating-actions');
    this.init();
  }

          init()       {
    this.handleScroll();
    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

    this.toggleBtn?.addEventListener('click', () => this.toggleDrawer());
    this.closeBtn?.addEventListener('click', () => this.closeDrawer());
    this.overlay?.addEventListener('click', () => this.closeDrawer());

    document.addEventListener('keydown', (event               ) => {
      if (event.key === 'Escape' && this.isOpen) {
        this.closeDrawer();
      }
    });

    const allAnchorLinks = document.querySelectorAll                   ('a[href^="#"]');
    allAnchorLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const targetId = href.slice(1);
      link.addEventListener('click', (event            ) => {
        if (!document.getElementById(targetId)) return;
        event.preventDefault();
        if (this.isOpen) {
          this.closeDrawer();
        }
        scrollToSection(targetId);
      });
    });

    this.initActiveSectionObserver();
  }

          handleScroll()       {
    const scrollY = window.scrollY;
    if (this.header) {
      this.header.classList.toggle('is-scrolled', scrollY > 48);
    }
    if (this.floatingBar) {
      this.floatingBar.classList.toggle('is-visible', scrollY > 480);
    }
  }

          toggleDrawer()       {
    if (this.isOpen) {
      this.closeDrawer();
    } else {
      this.openDrawer();
    }
  }

          openDrawer()       {
    this.isOpen = true;
    this.drawer?.classList.add('is-open');
    this.overlay?.classList.add('is-open');
    this.drawer?.setAttribute('aria-hidden', 'false');
    this.toggleBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => {
      this.closeBtn?.focus();
    }, 60);
  }

          closeDrawer()       {
    this.isOpen = false;
    this.drawer?.classList.remove('is-open');
    this.overlay?.classList.remove('is-open');
    this.drawer?.setAttribute('aria-hidden', 'true');
    this.toggleBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    this.toggleBtn?.focus();
  }

          initActiveSectionObserver()       {
    const sections = document.querySelectorAll             ('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          if (!id) return;
          this.navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
            if (matches) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/** 2. Cinematic Full-Screen Hero Slideshow */
class HeroSliderController {
                   slidesContainer                    ;
                   captionEl                    ;
                   labelEl                    ;
                   indexEl                    ;
                   progressFill                    ;
                   dotsContainer                    ;
                   prevBtn                          ;
                   nextBtn                          ;
          currentIndex = 0;
          timerId                = null;
                   intervalMs = 6800;

  constructor() {
    this.slidesContainer = getElement             ('#hero-slides');
    this.captionEl = getElement             ('#hero-slide-caption');
    this.labelEl = getElement             ('#hero-slide-label');
    this.indexEl = getElement             ('#hero-slide-index');
    this.progressFill = getElement             ('#hero-progress-fill');
    this.dotsContainer = getElement             ('#hero-dots');
    this.prevBtn = getElement                   ('#hero-prev');
    this.nextBtn = getElement                   ('#hero-next');
    this.init();
  }

          init()       {
    if (!this.slidesContainer || !HERO_SLIDES.length) return;

    this.slidesContainer.innerHTML = HERO_SLIDES.map((slide, idx) => {
      const loadingAttr = idx === 0 ? 'eager' : 'lazy';
      const fetchAttr = idx === 0 ? ' fetchpriority="high"' : '';
      return `
        <div class="hero-slide ${idx === 0 ? 'is-active' : ''}" data-slide-index="${idx}" aria-hidden="${idx !== 0}">
          <img src="${slide.image}" alt="${escapeHtml(slide.alt)}" loading="${loadingAttr}"${fetchAttr} decoding="async" />
        </div>
      `;
    }).join('');

    if (this.dotsContainer) {
      this.dotsContainer.innerHTML = HERO_SLIDES.map(
        (slide, idx) => `
          <button
            type="button"
            class="hero-dot ${idx === 0 ? 'is-active' : ''}"
            data-target="${idx}"
            aria-label="Show hero slide ${idx + 1}: ${escapeHtml(slide.label)}"
            aria-pressed="${idx === 0}"
          ></button>
        `
      ).join('');

      this.dotsContainer.addEventListener('click', (event            ) => {
        const target = (event.target                      )?.closest                   ('.hero-dot');
        if (!target) return;
        const idx = Number(target.dataset['target']);
        if (!Number.isNaN(idx)) {
          this.goTo(idx);
          this.restartAutoPlay();
        }
      });
    }

    this.prevBtn?.addEventListener('click', () => {
      this.goTo(this.currentIndex - 1);
      this.restartAutoPlay();
    });

    this.nextBtn?.addEventListener('click', () => {
      this.goTo(this.currentIndex + 1);
      this.restartAutoPlay();
    });

    this.updateMeta();

    const heroSection = getElement             ('#home');
    heroSection?.addEventListener('mouseenter', () => this.stopAutoPlay());
    heroSection?.addEventListener('mouseleave', () => this.startAutoPlay());
    heroSection?.addEventListener('focusin', () => this.stopAutoPlay());
    heroSection?.addEventListener('focusout', () => this.startAutoPlay());

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stopAutoPlay();
      } else {
        this.startAutoPlay();
      }
    });

    this.startAutoPlay();
  }

          goTo(index        )       {
    const total = HERO_SLIDES.length;
    this.currentIndex = ((index % total) + total) % total;

    const slides = document.querySelectorAll             ('.hero-slide');
    slides.forEach((slide, idx) => {
      const active = idx === this.currentIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });

    const dots = document.querySelectorAll                   ('.hero-dot');
    dots.forEach((dot, idx) => {
      const active = idx === this.currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    this.updateMeta();
  }

          updateMeta()       {
    const slide = HERO_SLIDES[this.currentIndex];
    if (!slide) return;

    if (this.captionEl) this.captionEl.textContent = slide.caption;
    if (this.labelEl) this.labelEl.textContent = slide.label;
    if (this.indexEl) {
      const formattedCurrent = String(this.currentIndex + 1).padStart(2, '0');
      const formattedTotal = String(HERO_SLIDES.length).padStart(2, '0');
      this.indexEl.textContent = `${formattedCurrent} / ${formattedTotal}`;
    }

    if (this.progressFill && !prefersReducedMotion()) {
      this.progressFill.style.transition = 'none';
      this.progressFill.style.transform = 'scaleX(0)';
      void this.progressFill.offsetWidth;
      this.progressFill.style.transition = `transform ${this.intervalMs}ms linear`;
      this.progressFill.style.transform = 'scaleX(1)';
    } else if (this.progressFill) {
      this.progressFill.style.transform = `scaleX(${(this.currentIndex + 1) / HERO_SLIDES.length})`;
    }
  }

          startAutoPlay()       {
    if (prefersReducedMotion() || this.timerId !== null) return;
    this.timerId = window.setInterval(() => {
      this.goTo(this.currentIndex + 1);
    }, this.intervalMs);
  }

          stopAutoPlay()       {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

          restartAutoPlay()       {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}

/** 3. Scroll Reveal Animations, Subtle Parallax & Process Timeline Progress */
class ScrollEffectsController {
                   processSection                    ;
                   processTrack                    ;
                   parallaxEl                    ;
          ticking = false;

  constructor() {
    this.processSection = getElement             ('#process');
    this.processTrack = getElement             ('#process-progress-line');
    this.parallaxEl = getElement             ('[data-parallax]');
    this.init();
  }

          init()       {
    this.initReveals();
    if (!prefersReducedMotion()) {
      this.updateScrollTransforms();
      window.addEventListener('scroll', () => this.onScroll(), { passive: true });
      window.addEventListener('resize', () => this.onScroll(), { passive: true });
    } else if (this.processTrack) {
      this.processTrack.style.setProperty('--progress', '1');
    }
  }

          initReveals()       {
    const targets = document.querySelectorAll             ('.reveal');
    if (!targets.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target               ;
          el.classList.add('is-revealed');
          obs.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -48px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

          onScroll()       {
    if (this.ticking) return;
    this.ticking = true;
    window.requestAnimationFrame(() => {
      this.updateScrollTransforms();
      this.ticking = false;
    });
  }

          updateScrollTransforms()       {
    const vh = window.innerHeight;

    if (this.parallaxEl) {
      const rect = this.parallaxEl.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        const progress = (vh - rect.top) / (vh + rect.height);
        const shift = (progress - 0.5) * -36;
        this.parallaxEl.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
    }

    if (this.processSection && this.processTrack) {
      const rect = this.processSection.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.25;
      const ratio = (start - rect.top) / (start - end + rect.height * 0.35);
      const clamped = Math.max(0, Math.min(1, ratio));
      this.processTrack.style.setProperty('--progress', clamped.toFixed(3));
    }
  }
}

/** 4. Services Grid & Detail Modal Controller */
class ServicesController {
                   grid                    ;
                   modal                    ;
                   backdrop                    ;
                   closeBtn                          ;
                   imgEl                         ;
                   numEl                    ;
                   titleEl                    ;
                   descEl                    ;
                   listEl                    ;
                   finishEl                    ;
                   viewWorksBtn                          ;
                   inquireBtn                          ;
          activeService                     = null;
          lastTrigger                     = null;
                   onFilterPortfolio                                                       ;

  constructor(onFilterPortfolio                                                       ) {
    this.onFilterPortfolio = onFilterPortfolio;
    this.grid = getElement             ('#services-grid');
    this.modal = getElement             ('#service-modal');
    this.backdrop = getElement             ('#service-modal-backdrop');
    this.closeBtn = getElement                   ('#service-modal-close');
    this.imgEl = getElement                  ('#service-modal-img');
    this.numEl = getElement             ('#service-modal-number');
    this.titleEl = getElement             ('#service-modal-title');
    this.descEl = getElement             ('#service-modal-desc');
    this.listEl = getElement             ('#service-modal-apps');
    this.finishEl = getElement             ('#service-modal-finish');
    this.viewWorksBtn = getElement                   ('#service-modal-works');
    this.inquireBtn = getElement                   ('#service-modal-inquire');
    this.init();
  }

          init()       {
    this.renderCards();

    document.addEventListener('click', (event            ) => {
      const trigger = (event.target                      )?.closest             ('[data-service-id]');
      if (!trigger) return;
      const serviceId = trigger.dataset['serviceId'];
      if (!serviceId) return;
      const service = SERVICES_DATA.find((item) => item.id === serviceId);
      if (!service) return;
      event.preventDefault();
      this.openModal(service, trigger);
    });

    this.closeBtn?.addEventListener('click', () => this.closeModal());
    this.backdrop?.addEventListener('click', () => this.closeModal());

    document.addEventListener('keydown', (event               ) => {
      if (event.key === 'Escape' && this.modal?.classList.contains('is-open')) {
        this.closeModal();
      }
    });

    this.viewWorksBtn?.addEventListener('click', () => {
      if (!this.activeService) return;
      const cat = this.activeService.category;
      this.closeModal(false);
      this.onFilterPortfolio(cat);
      scrollToSection('portfolio');
    });

    this.inquireBtn?.addEventListener('click', () => {
      if (!this.activeService) return;
      const serviceTitle = this.activeService.title;
      this.closeModal(false);
      navigateToInquiry(
        serviceTitle,
        `Hello ${STUDIO_NAME}, I would like to discuss ${serviceTitle} for my project.`
      );
    });
  }

          renderCards()       {
    if (!this.grid) return;

    this.grid.innerHTML = SERVICES_DATA.map(
      (service, idx) => `
        <article class="service-card reveal reveal-delay-${(idx % 3) + 1}">
          <div class="service-media">
            <img
              src="${service.image}"
              alt="${escapeHtml(service.alt)}"
              loading="lazy"
              decoding="async"
              width="800"
              height="600"
            />
            <span class="service-number" aria-hidden="true">${service.number}</span>
          </div>
          <div class="service-body">
            <h3 class="service-title">${escapeHtml(service.title)}</h3>
            <p class="service-desc">${escapeHtml(service.shortDescription)}</p>
            <button
              type="button"
              class="btn-text-arrow service-explore-btn"
              data-service-id="${service.id}"
              aria-haspopup="dialog"
              aria-controls="service-modal"
            >
              <span>Explore More</span>
              <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
                <path d="M1 5H16.5M16.5 5L12.5 1M16.5 5L12.5 9" stroke="currentColor" stroke-width="1.2" stroke-linecap="square"/>
              </svg>
            </button>
          </div>
        </article>
      `
    ).join('');
  }

          openModal(service             , trigger             )       {
    if (!this.modal) return;
    this.activeService = service;
    this.lastTrigger = trigger;

    if (this.imgEl) {
      this.imgEl.src = service.image;
      this.imgEl.alt = service.alt;
    }
    if (this.numEl) this.numEl.textContent = `Discipline ${service.number}`;
    if (this.titleEl) this.titleEl.textContent = service.title;
    if (this.descEl) this.descEl.textContent = service.detailedOverview;
    if (this.finishEl) this.finishEl.textContent = service.finishPalette;
    if (this.listEl) {
      this.listEl.innerHTML = service.applications
        .map((app) => `<li>${escapeHtml(app)}</li>`)
        .join('');
    }

    this.modal.classList.add('is-open');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => {
      this.closeBtn?.focus();
    }, 60);
  }

          closeModal(restoreFocus = true)       {
    if (!this.modal) return;
    this.modal.classList.remove('is-open');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (restoreFocus && this.lastTrigger) {
      this.lastTrigger.focus();
    }
  }
}

/** 5. Masonry Portfolio Gallery, Filters & Accessible Lightbox */
class PortfolioLightboxController {
                   galleryGrid                    ;
                   filterBar                    ;
                   countEl                    ;
                   lightbox                    ;
                   lbBackdrop                    ;
                   lbClose                          ;
                   lbPrev                          ;
                   lbNext                          ;
                   lbImg                         ;
                   lbTitle                    ;
                   lbCategory                    ;
                   lbDesc                    ;
                   lbStyle                    ;
                   lbApplication                    ;
                   lbFinish                    ;
                   lbCounter                    ;
                   lbInquireBtn                          ;

          activeCategory                    = 'all';
          filteredItems                  = [...PORTFOLIO_DATA];
          currentLightboxIndex = 0;
          lastFocusedCard                     = null;
          touchStartX = 0;

  constructor() {
    this.galleryGrid = getElement             ('#portfolio-grid');
    this.filterBar = getElement             ('#portfolio-filters');
    this.countEl = getElement             ('#portfolio-count');
    this.lightbox = getElement             ('#lightbox');
    this.lbBackdrop = getElement             ('#lightbox-backdrop');
    this.lbClose = getElement                   ('#lightbox-close');
    this.lbPrev = getElement                   ('#lightbox-prev');
    this.lbNext = getElement                   ('#lightbox-next');
    this.lbImg = getElement                  ('#lightbox-img');
    this.lbTitle = getElement             ('#lightbox-title');
    this.lbCategory = getElement             ('#lightbox-category');
    this.lbDesc = getElement             ('#lightbox-desc');
    this.lbStyle = getElement             ('#lightbox-style');
    this.lbApplication = getElement             ('#lightbox-application');
    this.lbFinish = getElement             ('#lightbox-finish');
    this.lbCounter = getElement             ('#lightbox-counter');
    this.lbInquireBtn = getElement                   ('#lightbox-inquire');
    this.init();
  }

          init()       {
    this.renderGallery(this.filteredItems, false);

    this.filterBar?.addEventListener('click', (event            ) => {
      const btn = (event.target                      )?.closest                   ('.filter-btn');
      if (!btn) return;
      const category = (btn.dataset['filter'] ?? 'all')                     ;
      this.applyFilter(category);
    });

    this.galleryGrid?.addEventListener('click', (event            ) => {
      const card = (event.target                      )?.closest             ('.portfolio-card');
      if (!card) return;
      const id = card.dataset['projectId'];
      if (!id) return;
      const index = this.filteredItems.findIndex((item) => item.id === id);
      if (index !== -1) {
        this.openLightbox(index, card);
      }
    });

    this.lbClose?.addEventListener('click', () => this.closeLightbox());
    this.lbBackdrop?.addEventListener('click', () => this.closeLightbox());
    this.lbPrev?.addEventListener('click', () => this.stepLightbox(-1));
    this.lbNext?.addEventListener('click', () => this.stepLightbox(1));

    this.lbInquireBtn?.addEventListener('click', () => {
      const item = this.filteredItems[this.currentLightboxIndex];
      if (!item) return;
      this.closeLightbox(false);
      const serviceOption = this.mapCategoryToService(item.category);
      navigateToInquiry(
        serviceOption,
        `Hello ${STUDIO_NAME}, I am inspired by "${item.title}" (${item.categoryLabel}) from your portfolio and would like a consultation.`
      );
    });

    document.addEventListener('keydown', (event               ) => {
      if (!this.lightbox?.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        this.closeLightbox();
      } else if (event.key === 'ArrowRight') {
        this.stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        this.stepLightbox(-1);
      }
    });

    this.lightbox?.addEventListener(
      'touchstart',
      (event            ) => {
        const touch = event.changedTouches[0];
        if (touch) this.touchStartX = touch.clientX;
      },
      { passive: true }
    );

    this.lightbox?.addEventListener(
      'touchend',
      (event            ) => {
        const touch = event.changedTouches[0];
        if (!touch) return;
        const delta = touch.clientX - this.touchStartX;
        if (Math.abs(delta) > 52) {
          this.stepLightbox(delta < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

         applyFilter(category                   )       {
    this.activeCategory = category;

    const buttons = this.filterBar?.querySelectorAll                   ('.filter-btn') ?? [];
    buttons.forEach((btn) => {
      const isActive = (btn.dataset['filter'] ?? 'all') === category;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    this.filteredItems =
      category === 'all'
        ? [...PORTFOLIO_DATA]
        : PORTFOLIO_DATA.filter((item) => item.category === category);

    this.renderGallery(this.filteredItems, true);
  }

          renderGallery(items                          , animateTransition         )       {
    if (!this.galleryGrid) return;

    const renderMarkup = ()       => {
      if (!this.galleryGrid) return;
      this.galleryGrid.innerHTML = items
        .map(
          (item) => `
            <figure class="portfolio-item is-${item.orientation}">
              <button
                type="button"
                class="portfolio-card"
                data-project-id="${item.id}"
                aria-label="Inspect ${escapeHtml(item.title)} — ${escapeHtml(item.categoryLabel)}"
              >
                <div class="portfolio-image-wrap">
                  <img
                    src="${item.image}"
                    alt="${escapeHtml(item.alt)}"
                    loading="lazy"
                    decoding="async"
                  />
                  <div class="portfolio-overlay" aria-hidden="true">
                    <span class="portfolio-expand">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M9.5 2H14V6.5M6.5 14H2V9.5M14 2L9.5 6.5M2 14L6.5 9.5" stroke="currentColor" stroke-width="1.2"/>
                      </svg>
                      View Plate
                    </span>
                    <span class="portfolio-meta-cat">${escapeHtml(item.categoryLabel)}</span>
                    <h3 class="portfolio-meta-title">${escapeHtml(item.title)}</h3>
                    <span class="portfolio-meta-style">${escapeHtml(item.style)}</span>
                  </div>
                </div>
                <figcaption class="portfolio-caption">
                  <span class="portfolio-cap-title">${escapeHtml(item.title)}</span>
                  <span class="portfolio-cap-cat">${escapeHtml(item.categoryLabel)}</span>
                </figcaption>
              </button>
            </figure>
          `
        )
        .join('');

      this.galleryGrid.classList.remove('is-switching');
    };

    if (this.countEl) {
      const noun = items.length === 1 ? 'Design Study' : 'Design Studies';
      const suffix = this.activeCategory === 'all' ? '' : ` · Filtered`;
      this.countEl.textContent = `Showing ${items.length} of ${PORTFOLIO_DATA.length} ${noun}${suffix}`;
    }

    if (animateTransition && !prefersReducedMotion()) {
      this.galleryGrid.classList.add('is-switching');
      window.setTimeout(renderMarkup, 180);
    } else {
      renderMarkup();
    }
  }

          openLightbox(index        , trigger             )       {
    if (!this.lightbox) return;
    this.currentLightboxIndex = index;
    this.lastFocusedCard = trigger;
    this.updateLightboxContent();

    this.lightbox.classList.add('is-open');
    this.lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => {
      this.lbClose?.focus();
    }, 60);
  }

          closeLightbox(restoreFocus = true)       {
    if (!this.lightbox) return;
    this.lightbox.classList.remove('is-open');
    this.lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (restoreFocus && this.lastFocusedCard) {
      this.lastFocusedCard.focus();
    }
  }

          stepLightbox(delta        )       {
    const total = this.filteredItems.length;
    if (total === 0) return;
    this.currentLightboxIndex = ((this.currentLightboxIndex + delta) % total + total) % total;
    this.updateLightboxContent();
  }

          updateLightboxContent()       {
    const item = this.filteredItems[this.currentLightboxIndex];
    if (!item) return;

    if (this.lbImg) {
      this.lbImg.classList.add('is-loading');
      this.lbImg.onload = () => {
        this.lbImg?.classList.remove('is-loading');
      };
      this.lbImg.src = item.image;
      this.lbImg.alt = item.alt;
    }

    if (this.lbCategory) this.lbCategory.textContent = item.categoryLabel;
    if (this.lbTitle) this.lbTitle.textContent = item.title;
    if (this.lbDesc) this.lbDesc.textContent = item.description;
    if (this.lbStyle) this.lbStyle.textContent = item.style;
    if (this.lbApplication) this.lbApplication.textContent = item.application;
    if (this.lbFinish) this.lbFinish.textContent = item.finish;

    if (this.lbCounter) {
      const idxStr = String(this.currentLightboxIndex + 1).padStart(2, '0');
      const totalStr = String(this.filteredItems.length).padStart(2, '0');
      this.lbCounter.textContent = `${idxStr} / ${totalStr}`;
    }

    const disableArrows = this.filteredItems.length <= 1;
    if (this.lbPrev) this.lbPrev.disabled = disableArrows;
    if (this.lbNext) this.lbNext.disabled = disableArrows;
  }

          mapCategoryToService(category                                   )         {
    switch (category) {
      case 'windows':
        return SERVICE_FILTER_MAP['window-mouldings'] ?? 'Decorative Window Mouldings';
      case 'cornices':
        return SERVICE_FILTER_MAP['exterior-cornices'] ?? 'Exterior Cornices & Architectural Details';
      case 'doors':
        return SERVICE_FILTER_MAP['door-frames'] ?? 'Door Frame Designs';
      case 'mouldings':
        return SERVICE_FILTER_MAP['wall-mouldings'] ?? 'Wall Mouldings & Wall Decorations';
      case 'elevations':
        return SERVICE_FILTER_MAP['elevation-designs'] ?? 'Architectural Elevation Designs';
      case 'columns':
        return 'Complete Interior & Exterior Package';
    }
  }
}

/** 6. Contact Form Validation & WhatsApp Inquiry Integration */
class ContactFormController {
                   form                        ;
                   nameInput                         ;
                   phoneInput                         ;
                   emailInput                         ;
                   serviceSelect                          ;
                   detailsInput                            ;
                   charCountEl                    ;
                   successPanel                    ;
                   summaryEl                    ;
                   whatsappSendBtn                          ;
                   resetBtn                          ;

  constructor() {
    this.form = getElement                 ('#contact-form');
    this.nameInput = getElement                  ('#contact-name');
    this.phoneInput = getElement                  ('#contact-phone');
    this.emailInput = getElement                  ('#contact-email');
    this.serviceSelect = getElement                   ('#contact-service');
    this.detailsInput = getElement                     ('#contact-details');
    this.charCountEl = getElement             ('#details-char-count');
    this.successPanel = getElement             ('#form-success-panel');
    this.summaryEl = getElement             ('#form-summary-text');
    this.whatsappSendBtn = getElement                   ('#form-whatsapp-send');
    this.resetBtn = getElement                   ('#form-reset-btn');
    this.init();
  }

          init()       {
    if (!this.form) return;

    this.detailsInput?.addEventListener('input', () => {
      const length = this.detailsInput?.value.length ?? 0;
      if (this.charCountEl) {
        this.charCountEl.textContent = `${length} / 600 characters`;
      }
      this.clearFieldError('details');
    });

    this.nameInput?.addEventListener('input', () => this.clearFieldError('name'));
    this.phoneInput?.addEventListener('input', () => this.clearFieldError('phone'));
    this.emailInput?.addEventListener('input', () => this.clearFieldError('email'));
    this.serviceSelect?.addEventListener('change', () => this.clearFieldError('service'));

    this.form.addEventListener('submit', (event             ) => {
      event.preventDefault();
      this.handleSubmit();
    });

    this.resetBtn?.addEventListener('click', () => this.resetFormView());
  }

          collectData()                  {
    return {
      name: this.nameInput?.value.trim() ?? '',
      phone: this.phoneInput?.value.trim() ?? '',
      email: this.emailInput?.value.trim() ?? '',
      service: this.serviceSelect?.value.trim() ?? '',
      details: this.detailsInput?.value.trim() ?? '',
    };
  }

          validate(data                 )                   {
    const errors                                                 = {};

    if (data.name.length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = data.phone.replace(/\D/g, '');
    const phonePattern = /^[+\d][\d\s()-]{8,19}$/;
    if (!data.phone) {
      errors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (!phonePattern.test(data.phone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
      errors.phone = 'Please enter a valid 10-digit mobile number (with or without +91).';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!data.email) {
      errors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(data.email)) {
      errors.email = 'Please enter a valid email address (for example: name@domain.com).';
    }

    if (!data.service) {
      errors.service = 'Please select the architectural service you are interested in.';
    }

    if (data.details.length < 10) {
      errors.details = 'Please share a brief overview of your project (at least 10 characters).';
    } else if (data.details.length > 600) {
      errors.details = 'Please keep project details concise (under 600 characters).';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

          setFieldError(field                       , message                    )       {
    const errorEl = getElement             (`#error-${field}`);
    const inputMap                                                    = {
      name: this.nameInput,
      phone: this.phoneInput,
      email: this.emailInput,
      service: this.serviceSelect,
      details: this.detailsInput,
    };
    const inputEl = inputMap[field];

    if (errorEl) {
      errorEl.textContent = message ?? '';
    }
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
      inputEl.closest('.form-field')?.classList.toggle('has-error', Boolean(message));
    }
  }

          clearFieldError(field                       )       {
    this.setFieldError(field, undefined);
  }

          handleSubmit()       {
    const data = this.collectData();
    const result = this.validate(data);

    const fields                                     = ['name', 'phone', 'email', 'service', 'details'];
    let firstInvalidField                               = null;

    for (const field of fields) {
      const msg = result.errors[field];
      this.setFieldError(field, msg);
      if (msg && firstInvalidField === null) {
        firstInvalidField = field;
      }
    }

    if (!result.isValid) {
      switch (firstInvalidField) {
        case 'name':
          this.nameInput?.focus();
          break;
        case 'phone':
          this.phoneInput?.focus();
          break;
        case 'email':
          this.emailInput?.focus();
          break;
        case 'service':
          this.serviceSelect?.focus();
          break;
        case 'details':
          this.detailsInput?.focus();
          break;
      }
      return;
    }

    const whatsappMessage = [
      `Hello ${STUDIO_NAME},`,
      '',
      'I would like to request a consultation:',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      `Project Details: ${data.details}`,
    ].join('\n');

    if (this.whatsappSendBtn) {
      this.whatsappSendBtn.href = buildWhatsAppUrl(whatsappMessage);
    }

    if (this.summaryEl) {
      this.summaryEl.innerHTML = `
        Thank you, <strong>${escapeHtml(data.name)}</strong>. Your inquiry for
        <strong>${escapeHtml(data.service)}</strong> has been prepared and validated.
        Because this website operates directly without an automated email server, please
        send your message instantaneously via WhatsApp below or call us on
        <a href="tel:+${STUDIO_PHONE_RAW}">+91 9337378421</a>.
      `;
    }

    if (this.form && this.successPanel) {
      this.form.hidden = true;
      this.successPanel.hidden = false;
      this.successPanel.focus();
    }
  }

          resetFormView()       {
    if (!this.form || !this.successPanel) return;
    this.form.reset();
    if (this.charCountEl) this.charCountEl.textContent = '0 / 600 characters';
    const fields                                     = ['name', 'phone', 'email', 'service', 'details'];
    fields.forEach((field) => this.clearFieldError(field));
    this.successPanel.hidden = true;
    this.form.hidden = false;
    this.nameInput?.focus();
  }
}

/** Application Bootstrap */
function initializeSite()       {
  const yearEl = getElement             ('#copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const backToTopBtn = getElement                   ('#back-to-top');
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  const portfolioController = new PortfolioLightboxController();
  new ServicesController((category) => portfolioController.applyFilter(category));
  new NavigationController();
  new HeroSliderController();
  new ContactFormController();
  new ScrollEffectsController();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeSite, { once: true });
} else {
  initializeSite();
}
