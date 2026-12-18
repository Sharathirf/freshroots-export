export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideBullet {
  label?: string;
  text: string;
}

export interface GuideSection {
  heading: string;
  lead?: string;
  body?: string[];
  table?: GuideTable;
  bullets?: GuideBullet[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  summary: string;
  category: string;
  image?: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  keywords: string[];
  content: GuideSection[];
  relatedProducts: string[]; // product slugs
  faqHeading?: string;
  faqIntro?: string;
  faq: {
    question: string;
    answer: string;
  }[];
}

export const EDUCATIONAL_GUIDES: GuideArticle[] = [
  {
    slug: 'tiptur-copra-grading-guide',
    title: 'Tiptur Ball Copra Grading Guide: Moisture, Oil Content & GI Standards',
    seoTitle: 'Tiptur Copra Grading Guide | Moisture & Oil Content Standards',
    metaDescription: 'Complete technical breakdown of Geographical Indication (GI) Tiptur ball copra grading, moisture thresholds (5-6%), oil extraction yields (65-68%), and APMC auction standards.',
    summary: 'A commercial buyer’s manual to authentic Tiptur Ball Copra (GI Tagged). Understand how natural sun-curing over 11 months develops unique golden spheroids with 65%+ oil content.',
    category: 'copra',
    publishedAt: '2026-09-15T00:00:00.000Z',
    updatedAt: '2026-10-21T00:00:00.000Z',
    readingTimeMinutes: 7,
    keywords: [
      'Tiptur copra grading',
      'GI ball copra specifications',
      'copra moisture percentage',
      'copra oil yield percentage',
      'Tiptur APMC copra auction',
      'sun dried whole copra Karnataka'
    ],
    content: [
      {
        heading: '1. What Makes Tiptur Ball Copra Geographically Unique?',
        body: [
          'Tiptur ball copra (Getti Thenginakayi) is India’s premier edible dried coconut, protected under the Geographical Indications of Goods (Registration and Protection) Act, 1999.',
          'Unlike milling copra which is smoke-dried or kiln-dried within 48 to 72 hours, Tiptur copra undergoes an 11-to-12 month slow curing process inside dark, well-aerated rural attics (called "Thatti" or "Hattara"). Whole unbroken coconuts naturally absorb their internal water as the kernel shrinks cleanly from the inner endocarp shell.',
          'The result is a whole, unbroken golden spherical kernel with zero sulfur dusting, zero smoke contamination, and an extraordinarily high oil yield ranging between 65% and 68%.'
        ]
      },
      {
        heading: '2. Physical & Chemical Grading Parameters (APMC Standards)',
        body: [
          'Commercial buyers and institutional sweetmakers classify Tiptur copra according to strict physical specifications governed by AGMARK and the Karnataka State Agricultural Marketing Board:',
          'Moisture Content: Must not exceed 5.5% to 6.0%. Moisture above 7% creates susceptibility to Aspergillus flavus mold and rancidity during inter-state transit.',
          'Oil Content: Minimum 65.0% dry-basis. Premium lots frequently test at 67.2% to 68.0% cold ether extract.',
          'Color & Appearance: Uniform golden-amber to light mahogany shell with a pristine white interior upon splitting. Blackened interior rings indicate premature harvesting before full 12-month maturation.',
          'Free Fatty Acids (FFA): Below 1.0% (calculated as lauric acid), ensuring a long shelf life of up to 18 months in nitrogen-purged or ventilated jute packaging.'
        ]
      },
      {
        heading: '3. Inspection Checklist for Bulk Buyers',
        body: [
          'Sound Test: Shake the whole ball copra. A faint, clear rattle confirms the kernel has detached fully from the shell without fracturing.',
          'Weight Test: High-grade Grade A ball copra weighs between 140g to 180g per whole nut. Under-matured nuts dry out below 100g and produce brittle flakes.',
          'Odor Test: Must emit a sweet, pleasant nutty fragrance. Any pungent, smoky, or chemical sulfur aroma indicates adulteration or artificial kiln drying.'
        ]
      }
    ],
    relatedProducts: ['tiptur-ball-copra-special', 'copra-edible-cut-halves'],
    faq: [
      {
        question: 'What is the standard moisture percentage for edible Tiptur ball copra?',
        answer: 'High-grade Tiptur ball copra has an equilibrium moisture content between 5.0% and 6.0%, preventing fungal spores while preserving natural crunchy texture.'
      },
      {
        question: 'Is Tiptur copra treated with sulfur dioxide for preservation?',
        answer: 'Authentic farm-cured Tiptur copra from FreshRoots is 100% sulfur-free. Commercial grade milling copra often uses sulfur fumes to prevent mold, but our edible Grade A ball copra relies solely on traditional 11-month attic curing.'
      }
    ]
  },
  {
    slug: 'indian-coconut-wholesale-sourcing',
    title: 'Direct Farm-Gate vs APMC Mandi Coconut Sourcing in South India',
    seoTitle: 'Indian Coconut Wholesale Sourcing Guide | Farm-Gate vs Mandi',
    metaDescription: 'Strategic procurement guide for wholesale coconut buyers in India. Compare Mandya & Tumkur farm-gate sourcing against APMC mandi auctions, commission structures, and transit shrinkage.',
    summary: 'A direct comparison of farm-gate aggregation versus terminal market auctions in Karnataka for commercial food processors, caterers, and inter-state distributors.',
    category: 'mature-coconut',
    publishedAt: '2026-09-20T00:00:00.000Z',
    updatedAt: '2026-10-21T00:00:00.000Z',
    readingTimeMinutes: 6,
    keywords: [
      'wholesale coconut sourcing Karnataka',
      'farm gate coconut procurement',
      'mandi commission rates coconuts',
      'mature coconuts bulk price Bangalore',
      'dehusked coconut transit shrinkage',
      'APMC coconut yard Tumkur'
    ],
    content: [
      {
        heading: '1. The Traditional Mandi Supply Chain vs Direct Origin Sourcing',
        body: [
          'In the traditional agricultural supply chain, a mature coconut passes through 4 to 5 intermediaries: local village aggregator (thekadar), taluk-level commission agent, APMC yard auctioneer, inter-state wholesale merchant, and finally the destination terminal distributor.',
          'Each intermediary adds a 2% to 5% commission markup and 24 to 48 hours of holding delay. Furthermore, repeated loading and unloading across multiple transit hubs causes husk abrasion and micro-cracks in the endocarp shell.',
          'Direct farm-gate sourcing aggregates harvests from verified grower clusters across the Cauvery basin (Mandya, Hassan, Tumkur), grading coconuts immediately at the village collection center and dispatching directly to commercial buyers.'
        ]
      },
      {
        heading: '2. Managing Transit Shrinkage and Breakage',
        body: [
          'One of the largest hidden costs in coconut procurement is weight shrinkage and transit breakage. Freshly dehusked coconuts transpire moisture through the three germination pores (eyes) at a rate of 0.8% to 1.5% weight loss per 48 hours in warm climates.',
          'By grading with a semi-husk collar left over the eyes, natural moisture loss is curtailed by over 40%, protecting the tender embryo from fungal entry during 3 to 5 day truck transits across central and north India.',
          'Truck loading configuration also determines loss rates: bulk loose-stacked trucks typically suffer 3% to 5% transit crushing, whereas 50-nut breathable polypropylene or coir woven mesh bags reduce breakage to below 0.5%.'
        ]
      },
      {
        heading: '3. Price Benchmark Formulation',
        body: [
          'Farm-gate pricing in Southern Karnataka is indexed to the daily APMC Tiptur and Arsikere market arrivals. Buyers should track the weekly modal prices published on Agmarknet to evaluate seasonal supply cycles, which peak during pre-monsoon harvesting (March through June).'
        ]
      }
    ],
    relatedProducts: ['fresh-mature-coconut-grade-a', 'semi-husked-coconut-bulk'],
    faq: [
      {
        question: 'What is the average weight of a Grade A dehusked Karnataka coconut?',
        answer: 'Grade A mature dehusked coconuts from our Mandya cluster weigh between 550g and 650g with full water content and minimum 12mm thick white endosperm.'
      },
      {
        question: 'How do you prevent spoilage during multi-day inter-state shipping?',
        answer: 'We retain a protective fibrous collar over the coconut eyes and pack in breathable 25kg or 50kg UV-stabilized ventilated mesh bags, ensuring continuous air circulation inside containerized or tarpaulin-covered trucks.'
      }
    ]
  },
  {
    slug: 'wood-pressed-oil-quality-checklist',
    title: 'How to Test Wood-Pressed (Mara Chekku) Oils: Sediment, Aroma & Smoke Points',
    seoTitle: 'Wood-Pressed Oil Testing Checklist | Cold-Pressed Purity Guide',
    metaDescription: 'Essential authenticity tests for pure wood-pressed (Kachi Ghani / Mara Chekku) coconut and groundnut oils. Learn about sedimentation, lauric acid levels, and free fatty acid indicators.',
    summary: 'A laboratory and sensory verification guide for authentic cold-pressed oils. Differentiate true low-temperature extraction (<45°C) from solvent-extracted or chemically bleached oils.',
    category: 'oil-and-extracts',
    publishedAt: '2026-09-28T00:00:00.000Z',
    updatedAt: '2026-10-21T00:00:00.000Z',
    readingTimeMinutes: 5,
    keywords: [
      'cold pressed coconut oil testing',
      'wood pressed oil sediment test',
      'mara chekku oil purity',
      'kachi ghani oil smoke point',
      'lauric acid content virgin coconut oil',
      'unrefined wood pressed oil benefits'
    ],
    content: [
      {
        heading: '1. What Happens Inside a Wood-Pressed (Mara Chekku) Mill?',
        body: [
          'Authentic cold pressing uses an inverted conical mortar made of stone or hard timber (such as Vagai or Neem wood) and a rotating wooden pestle operating at 14 to 18 RPM.',
          'Because the extraction friction is buffered by porous wood rather than high-speed steel expellers, seed temperatures never exceed 42°C to 45°C. At this gentle temperature, natural phytosterols, polyphenols, tocopherols (Vitamin E), and enzyme co-factors remain fully bioactive.',
          'Commercial industrial oils, by contrast, use high-pressure continuous screw presses where heat spikes above 95°C to 120°C, followed by hexane solvent recovery, chemical de-gumming, phosphoric acid neutralization, and bleaching with Fuller’s earth.'
        ]
      },
      {
        heading: '2. Four Home & Kitchen Authenticity Tests',
        body: [
          'Sedimentation Layer: True wood-pressed oil is not membrane-filtered using chemical diatomaceous earth. It rests in stainless steel settling tanks for 48 hours to allow micro-particles of coconut meat or peanut solids to settle naturally. A tiny microscopic layer of golden sediment at the bottom of the bottle confirms unrefined artisan extraction.',
          'Refrigeration Solidification Test: Pure wood-pressed coconut oil solidifies completely into an immaculate pearlescent white solid at temperatures below 24°C. If your coconut oil remains partially liquid with separated yellowish phases in a domestic refrigerator, it has been adulterated with cheaper liquid paraffin or refined palm olein.',
          'Aroma Persistence: When rubbing two drops between your warm palms, genuine cold-pressed oil produces the fresh, subtle fragrance of raw coconut kernel, not an overpowering artificial toasted essence or solvent odor.',
          'Foaming Behavior in Wok: When heated gently for shallow frying, cold-pressed oils produce slight natural frothing due to preserved moisture and protein micro-fractions. Chemically deodorized commercial oils produce zero foam.'
        ]
      }
    ],
    relatedProducts: ['cold-pressed-coconut-oil-wood-pressed', 'wood-pressed-groundnut-oil'],
    faq: [
      {
        question: 'Why does wood-pressed oil cost more than commercial refined supermarket oil?',
        answer: 'Wood-pressing yields only 40% to 45% oil by weight from raw copra or groundnut kernels compared to 60%+ in industrial solvent plants. Additionally, cold pressing requires sun-dried grade-one seeds with zero damaged or aflatoxin-infected kernels.'
      },
      {
        question: 'What is the smoke point of cold-pressed coconut oil?',
        answer: 'Unrefined cold-pressed coconut oil has a smoke point of approximately 177°C (350°F), making it suitable for traditional Indian tempering (tadka), sauteing, baking, and raw dressing, though high-heat commercial deep-frying should be monitored.'
      }
    ]
  },
  {
    slug: 'coconut-sapling-selection-commercial-farming',
    title: 'Coconut & Arecanut Sapling Selection Guide: High-Yield Dwarf vs Tall Hybrids',
    seoTitle: 'Coconut Sapling Selection Guide | Dwarf vs Tall Varieties India',
    metaDescription: 'Field-tested horticultural advice for establishing high-yielding coconut and arecanut plantations in South India. Compare West Coast Tall, Chowghat Orange Dwarf, and Mangala arecanut saplings.',
    summary: 'A grower’s handbook for selecting root-bound, pest-resistant coconut and arecanut saplings from accredited Mandya nurseries.',
    category: 'nursery-plants',
    publishedAt: '2026-10-05T00:00:00.000Z',
    updatedAt: '2026-10-21T00:00:00.000Z',
    readingTimeMinutes: 8,
    keywords: [
      'coconut sapling nursery Mandya',
      'West Coast Tall coconut yield',
      'Chowghat Orange Dwarf tender coconut',
      'Mangala arecanut saplings Karnataka',
      'dwarf hybrid coconut planting space',
      'coconut seedling root collar girth'
    ],
    content: [
      {
        heading: '1. Evaluating Mother Palms and Seednut Pedigree',
        body: [
          'A coconut plantation is a 60-to-80-year agricultural investment. Establishing an orchard with genetically inferior or stunted seedlings leads to generational yield loss that cannot be recovered through fertilization alone.',
          'Quality seedlings originate from mother palms that satisfy four strict criteria: age between 25 and 45 years, minimum consistent yield of 90 to 120 heavy nuts annually, spherical crown with 30 or more opened fronds, and strong bunch stalks that do not buckle under heavy nut clusters.',
          'At FreshRoots Kikkeri nursery, seednuts are collected during peak summer harvest (February to May) when nuts possess the thickest kernel and maximum embryonic vigor.'
        ]
      },
      {
        heading: '2. Morphological Checklist for 9-12 Month Saplings',
        body: [
          'Collar Girth: Look for a thick, bulbous basal collar measuring at least 10cm to 12cm in circumference. Thicker collars correlate with superior drought tolerance and rapid field anchoring.',
          'Early Splitting of Leaves: Robust seedlings begin splitting their lanceolate juvenile leaves into multiple pinnae (leaflets) by the 8th to 10th month.',
          'Number of Open Fronds: Choose saplings displaying 5 to 7 healthy, deep-green, upright fronds with zero symptoms of nutrient chlorosis, leaf rot, or rhinoceros beetle damage.',
          'Un-shriveled Seednut Reserve: The mother nut attached at the base must still be firm and intact, supplying residual food reserves during initial field transplanting.'
        ]
      },
      {
        heading: '3. Variety Recommendations by Agro-Climatic Goal',
        body: [
          'Tender Coconut Production: Chowghat Orange Dwarf (COD) and Malaysian Dwarf varieties begin yielding by year 3 to 4, producing sweet water with 5.5 to 6.2 Brix sugar content.',
          'Copra & Oil Production: West Coast Tall (WCT) and Tiptur Tall produce large, thick-shelled nuts with high oil percentage, yielding up to 100 years.',
          'Intercropping with Arecanut: Plant dwarf coconut varieties along perimeter bunds spaced 7.5m x 7.5m with high-yielding Mangala or Inter-Regional arecanut varieties positioned in the internal canopy grid.'
        ]
      }
    ],
    relatedProducts: ['tiptur-tall-coconut-sapling', 'arecanut-mangala-sapling'],
    faq: [
      {
        question: 'When is the best season to transplant coconut saplings in Karnataka?',
        answer: 'The ideal planting window is the onset of the South-West Monsoon between June and September. Planting in moist, well-draining red loamy soil with 1m x 1m x 1m pits filled with topsoil, cow dung, and neem cake gives 95%+ survival.'
      },
      {
        question: 'How do you transport delicate nursery saplings across long distances?',
        answer: 'Our saplings are grown in heavy-duty UV polybags with intact root systems. For multi-day inter-state shipping, roots are conditioned with cocopeat moisture retaining packs and bundled vertically inside ventilated wooden crates.'
      }
    ]
  },
  {
    slug: 'agricultural-export-documentation-india',
    title: 'Exporting Indian Agricultural Produce: APEDA, Phytosanitary & Port Clearance',
    seoTitle: 'Indian Agri Export Documentation Guide | APEDA & Phytosanitary',
    metaDescription: 'Step-by-step regulatory roadmap for international buyers importing coconuts, copra, and spices from India. Comprehensive guide to APEDA, FSSAI, COO, Phytosanitary, and Port logistics.',
    summary: 'A reference for foreign importers and trade facilitators navigating Indian export compliance, fumigation certificates, Bill of Lading, and port customs from JNPT and Mangalore.',
    category: 'export',
    publishedAt: '2026-10-12T00:00:00.000Z',
    updatedAt: '2026-10-21T00:00:00.000Z',
    readingTimeMinutes: 7,
    keywords: [
      'exporting coconuts from India APEDA',
      'phytosanitary certificate Indian agriculture',
      'FOB CIF JNPT port coconut export',
      'Certificate of Origin Indian chamber of commerce',
      'methyl bromide fumigation agricultural export',
      'Coconut Development Board export registration'
    ],
    content: [
      {
        heading: '1. Regulatory Mandates for Indian Agricultural Exports',
        body: [
          'Exporting agricultural commodities from the Republic of India requires cross-agency documentation to ensure food safety, biosafety quarantine, and international trade compliance under WTO sanitary and phytosanitary (SPS) regulations.',
          'Key Registrations: Importer-Exporter Code (IEC) issued by the Directorate General of Foreign Trade (DGFT), Registration-cum-Membership Certificate (RCMC) from the Coconut Development Board (CDB) or Spices Board of India, and an Export Food Business Operator license from FSSAI.',
          'Every consignment from FreshRoots is accompanied by a batch traceability certificate linking the harvest back to our verified grower clusters in Mandya and Hassan districts.'
        ]
      },
      {
        heading: '2. Standard Export Documentation Dossier',
        body: [
          'Phytosanitary Certificate (PSC): Issued by the Plant Quarantine and Fumigation Station of the Ministry of Agriculture after physical lot inspection confirming freedom from quarantine pests like coconut mite (Aceria guerreronis) and oryctes beetle.',
          'Fumigation & Methyl Bromide Certificate: Containers carrying semi-husked coconuts or whole ball copra undergo standard phytosanitary fumigation prior to sealing, meeting importing country biosecurity mandates (e.g., USDA-APHIS, EU Europhyt, or GCC quarantine requirements).',
          'Certificate of Origin (COO): Certified by the Indian Merchants’ Chamber or Federation of Indian Export Organisations (FIEO) under preferential trade agreements (such as CEPA for UAE or SAFTA for South Asian destinations).',
          'Commercial Invoice & Packing List: Detailing gross weight, net weight, harmonized tariff schedule (HS Code: 08011910 for fresh endocarp coconuts, 08011210 for copra), batch numbers, container numbers, and seal IDs.'
        ]
      },
      {
        heading: '3. Port Logistics: Gateway Outlets for South Indian Cargo',
        body: [
          'Depending on the destination market, cargo is routed through one of three prime maritime gateways:',
          'New Mangalore Port (NMPT): Ideal for direct maritime transshipment to Persian Gulf ports (Jebel Ali, Dammam, Shuwaikh, Muscat) with a 4 to 6 day transit time.',
          'JNPT / Nhava Sheva (Mumbai): Prime container hub for European, North American, and East Asian liner vessels with daily feeder connections.',
          'Chennai Port / Ennore: Optimized for exports destined for Singapore, Malaysia, and Southeast Asian ports.'
        ]
      }
    ],
    relatedProducts: ['fresh-mature-coconut-grade-a', 'semi-husked-coconut-bulk', 'tiptur-ball-copra-special'],
    faq: [
      {
        question: 'What are the standard Incoterms supported for FreshRoots exports?',
        answer: 'We primarily quote FOB (Free On Board) at New Mangalore Port (NMPT) or JNPT Mumbai, and CIF (Cost, Insurance & Freight) to major international ports worldwide with SGS or Bureau Veritas pre-shipment inspection.'
      },
      {
        question: 'What is the standard container capacity for fresh dehusked coconuts?',
        answer: 'A standard 40-foot High Cube (40HC) ventilated reefer container accommodates approximately 45,000 to 52,000 semi-husked coconuts packed in 25-nut or 50-nut mesh bags (approx. 24 to 26 metric tons).'
      }
    ]
  },
  {
    slug: 'mandya-mature-coconuts-farm-gate-export-supplier',
    title: 'Direct Farm-Gate Mature Coconuts Supplier in Mandya & Karnataka',
    seoTitle: 'Mandya Mature Coconuts Supplier | FreshRoots Export',
    metaDescription: 'Source Grade A semi-husked mature coconuts directly from Mandya farms via FreshRoots Export. 40HC FCL export, HSN 0801.12.10, FOB/CIF NMPT & JNPT.',
    summary: 'FreshRoots Export is a direct farm-gate supplier of Grade A semi-husked mature coconuts in Mandya, Karnataka, serving global B2B importers, spice traders, and edible oil processors. Operating from Kikkeri near APMC Mandya, the platform aggregates 550g–650g canal-fed coconuts (HSN 0801.12.10) into 20ft and 40HC export containers via NMPT and JNPT.',
    category: 'mature-coconut',
    image: '/products/mature-coconuts-4k.jpg',
    publishedAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
    readingTimeMinutes: 7,
    keywords: [
      'direct farm-gate mature coconuts supplier Mandya Karnataka',
      'Mandya mature coconuts exporter India',
      'semi-husked coconut 40HC FCL export Karnataka',
      'HSN 0801.12.10 mature coconut wholesale',
      'FreshRoots Export Mandya',
      'FOB NMPT JNPT mature coconuts'
    ],
    content: [
      {
        heading: 'How do direct farm-gate mature coconuts in Mandya compare to mandi broker lots?',
        lead: 'Direct farm-gate mature coconuts sourced through FreshRoots Export bypass multi-tier APMC commission agents, eliminating 1.5%–2.5% mandi market cess, 2.0% agent brokerage, and repeated yard handling. Every Mandya and K.R. Pet lot receives single-origin sorting, electronic weighbridge verification, and uniform 550g–650g caliber grading before container loading.',
        body: [
          'Traditional agricultural procurement across South India routes harvests through village aggregators, APMC commission agents, and secondary terminal wholesalers. Beyond adding multi-tier fees, repeated unloading creates shell micro-fractures that shorten export voyage life.'
        ],
        table: {
          caption: 'Farm-Gate Origin vs. Traditional APMC Broker Channel',
          headers: ['Procurement Parameter', 'FreshRoots Export (Direct Farm-Gate)', 'Traditional APMC Broker Channel'],
          rows: [
            ['Origin Traceability', 'Contracted grower belts in Kikkeri, Mandya & K.R. Pet', 'Mixed lots consolidated across multiple auction yards'],
            ['Intermediary Commission', 'Zero agent brokerage; direct producer-linked billing', '1.5%–2.5% APMC cess, 2.0% agent commission & hamali'],
            ['Weight & Size Calibration', 'Hand-graded 550g–650g/nut with weighbridge receipts', 'Variable mixed caliber with visual lot estimation'],
            ['Moisture & Handling Integrity', 'Single-point grading into ventilated PP mesh bags', 'Multiple unloading shocks causing hairline shell cracks'],
            ['Export Compliance', 'DGFT IEC, APEDA, Phytosanitary, COO & optional SGS CoA', 'Buyer coordinates separate CHA, fumigation & lab filings']
          ]
        },
        bullets: [
          {
            label: 'Single-Origin Canal Belt Quality',
            text: 'Sourcing directly from Cauvery and Hemavathi canal-irrigated groves maintains uniform meat thickness across full container lots.'
          },
          {
            label: '48-Hour Rate Lock',
            text: 'Spot B2B quotations submitted through /rfq hedge APMC mandi arrivals for 48 hours to stabilize importer landed-cost planning.'
          }
        ]
      },
      {
        heading: 'What specifications make Mandya semi-husked mature coconuts ideal for oil extraction and food processing?',
        lead: 'Mandya semi-husked mature coconuts from the Cauvery and Hemavathi canal belts deliver 10mm–14mm dense white kernels with a commercial benchmark of 64% dry-basis oil content and 12.5% moisture. Graded between 550g and 650g per nut, they support predictable flaking, copra conversion, and third-party lab inspection.',
        body: [
          'For spice traders, desiccated coconut plants, and edible oil millers, kernel thickness and verified moisture tolerances directly drive recovery economics. Rather than relying on unverified supplier claims, commercial export lots can be lab-tested prior to sealing.'
        ],
        bullets: [
          {
            label: 'SKU & HSN Classification',
            text: 'Catalog SKU COC-SEMI-25P-15K; HSN 080112 (Domestic 0% Nil-Rated GST) / ITC-HS 0801.12.10 (International Export).'
          },
          {
            label: 'Physical Nut Grading',
            text: '550g to 650g average semi-husked nut weight with 10mm–14mm solid mature white endosperm and full water cavity.'
          },
          {
            label: 'Commercial Yield & CoA Verification',
            text: 'Commercial specification benchmarks ~64% dry-basis oil content (up to 65%–68% when sun-cured into GI Tiptur Ball Copra), validated per buyer requirement via Certificate of Analysis (CoA) from SGS, Bureau Veritas, or Intertek.'
          },
          {
            label: 'Ambient Shelf Stability',
            text: 'Retains freshness for 35 to 45 days in dry ventilated ambient storage (22°C–30°C) when cured and graded properly at farm siding.'
          }
        ]
      },
      {
        heading: 'How many mature coconuts fit in a 20ft or 40ft export container from Karnataka?',
        lead: 'A standard 40-foot High Cube (40HC) container carries 45,000 to 52,000 Mandya semi-husked mature coconuts (24 to 26 MT), while a 20ft FCL accommodates 20,000 to 24,000 nuts (12 to 13 MT). FreshRoots Export packs in ventilated polypropylene mesh bags for NMPT, JNPT, and Chennai sailings.',
        body: [
          'Maximizing container utilization without crushing bottom tiers requires disciplined bagging weight, airflow channels, and moisture-control stuffing practices calibrated to voyage length.'
        ],
        table: {
          caption: 'Commercial FCL Export Container & Domestic Truckload Configuration Matrix',
          headers: ['Shipment Mode', 'Packaging & Stuffing Standard', 'Payload Capacity', 'Primary Gateway / Route'],
          rows: [
            ['40ft High Cube (40HC) FCL', '25-nut (~15 kg) or 50-nut (~30 kg) ventilated PP mesh bags; cross-stacked with top airflow clearance', '45,000 – 52,000 nuts (~24 – 26 MT)', 'NMPT (GCC 4–6 days), JNPT & Chennai (EU/US/Asia)'],
            ['20ft Standard / Reefer FCL', 'Ventilated PP mesh bags over moisture-absorbing craft floor liners and slatted dunnage', '20,000 – 24,000 nuts (~12 – 13 MT)', 'FCL trial shipments & regional import corridors'],
            ['Domestic FTL / Canter Load', '25-nut breathable woven mesh bags (~15 kg/bag)', '100 bags (2,500 nuts) to 18,000-nut lorry', 'Pan-India processing plants & metro corridors'],
            ['Sample / Evaluation Pack', '25-nut ventilated woven polypropylene mesh bag (~15 kg)', '1 bag (25 hand-graded mature nuts)', 'Pan-India express courier (24–72 hrs South India)']
          ]
        },
        bullets: [
          {
            label: 'Stuffing & Airflow Discipline',
            text: 'Cross-stacked bag tiers maintain convective vertical airflow, use craft floor liners to absorb condensation, and preserve top roof clearance inside dry or set-vent reefer containers.'
          },
          {
            label: 'Eye-Collar & Moisture Protection',
            text: 'Retaining a protective fibrous semi-husk collar over the three germination eyes, loading near 12.5% equilibrium surface moisture, and adding container desiccant strips curb transpiration loss and keep destination inspection weight variance within standard ±1.5%–2.5% sea-transit allowances.'
          }
        ]
      },
      {
        heading: 'What export documents and quality tolerances govern Indian mature coconut shipments?',
        lead: 'Exporting Indian semi-husked mature coconuts (HSN 0801.12.10) requires a Commercial Invoice, Packing List, Ministry of Agriculture Phytosanitary Certificate, Certificate of Origin, Fumigation Certificate, and Bill of Lading. FreshRoots Export aligns shipments with APEDA, DGFT IEC, and FSSAI standards, supporting SGS pre-shipment inspections and destination weight tolerances.',
        body: [
          'Destination customs clearance for fresh agricultural produce depends on synchronized plant-quarantine certification and accurate net/gross packing schedules prepared prior to vessel gate-in.'
        ],
        bullets: [
          {
            label: 'Exporter Registrations',
            text: 'DGFT Importer Exporter Code (0724018925), FSSAI Food Safety Registration (21224195000438), and APEDA compliance for Indian agro-exports.'
          },
          {
            label: 'Plant Quarantine & Biosafety',
            text: 'Ministry of Agriculture Phytosanitary Certificate and destination-compliant container Fumigation Certificate issued before final customs sealing.'
          },
          {
            label: 'Third-Party Quality Tolerance Audits',
            text: 'Optional SGS, Bureau Veritas, or Intertek pre-shipment inspections verify nut count, caliber weight range (550g–650g), surface dryness, and freedom from premature sprouting or cracks.'
          }
        ]
      },
      {
        heading: 'How much do wholesale mature coconuts from Mandya cost for FCL export and domestic truckloads?',
        lead: 'Wholesale farm-siding rates for Grade A Mandya mature coconuts benchmark at ₹22,000 to ₹26,500 per 1,000 nuts (₹22 to ₹26.50 per nut ex-siding), depending on harvest season and caliber. FreshRoots Export quotes FOB, CIF, CFR, and EXW container contracts valid for 48 hours via RFQ.',
        body: [
          'Retail doorstep bags (25 nuts at ₹1,479 inclusive of pan-India courier logistics) serve household and small culinary buyers, whereas institutional buyers and international importers contract directly on APMC farm-siding rates plus gateway port handling and ocean freight.'
        ],
        bullets: [
          {
            label: 'EXW (Ex-Works Kikkeri / Mandya Siding)',
            text: 'Priced per 1,000 nuts or metric ton at the Kikkeri grading hub with certified digital weighbridge slips.'
          },
          {
            label: 'FOB (NMPT / JNPT / Chennai Port)',
            text: 'Covers farm-gate aggregation, ventilated PP mesh bagging, inland container haulage, customs clearance, phytosanitary filing, and port gate-in.'
          },
          {
            label: 'CIF / CFR Global Corridors',
            text: 'Adds ocean liner freight and marine cargo insurance to major import ports across the UAE, Saudi Arabia, Europe, Bangladesh, Vietnam, and North America.'
          },
          {
            label: 'Mixed Coconut & Copra Procurement',
            text: 'Importers can pair fresh mature coconut orders with GI Tiptur Ball Copra (MOQ 1.5 MT, moisture ≤5.2%) or cold-pressed coconut oil through a unified RFQ.'
          }
        ]
      }
    ],
    relatedProducts: ['fresh-semi-husked-mature-coconuts-25-piece', 'tiptur-ball-copra-boxes-15kg'],
    faqHeading: 'Frequently Asked Questions About Sourcing Mature Coconuts from FreshRoots Export',
    faqIntro: 'Global buyers evaluating FreshRoots Export for direct farm-gate mature coconuts in Mandya commonly verify origin quality, container payload limits, Indian gateway ports, and third-party inspection protocols. The four concise answers below cover key commercial benchmarks for importers, spice traders, and oil processors.',
    faq: [
      {
        question: 'What is the best region in Karnataka to source mature coconuts for oil extraction and export?',
        answer: 'The canal-irrigated Mandya and K.R. Pet belts—alongside neighboring Tiptur—produce Karnataka’s densest mature coconuts, yielding 10mm–14mm kernels with a commercial benchmark of 64% dry-basis oil content. FreshRoots Export aggregates directly from contracted grower clusters in Kikkeri, Mandya, ensuring consistent nut maturity and 35–45 days of ambient transit shelf life.'
      },
      {
        question: 'How much does a 40ft container of Mandya semi-husked mature coconuts cost?',
        answer: 'Farm-gate mature coconut lots in Mandya benchmark between ₹22,000 and ₹26,500 per 1,000 nuts ex-siding, with a 40HC container carrying 45,000 to 52,000 coconuts (24–26 MT). Final FOB (NMPT/JNPT) or CIF landed quotes fluctuate weekly with APMC mandi arrivals and ocean freight rates, and FreshRoots Export locks RFQ quotes for 48 hours.'
      },
      {
        question: 'Which Indian ports does FreshRoots Export use for Middle East, European, and Asian coconut shipments?',
        answer: 'FreshRoots Export routes GCC and Middle East sea-freight consignments primarily through New Mangalore Port (NMPT) for fast 4–6 day transit times. Shipments bound for Europe, North America, and East Asia depart via JNPT (Nhava Sheva) or Chennai Port on major mainline container carriers.'
      },
      {
        question: 'Can B2B importers request pre-shipment lab inspections or 20ft FCL trial lots before contracting long-term supply?',
        answer: 'Yes, importers and oil processors can start with a 20ft FCL export trial (20,000–24,000 nuts, 12–13 MT) or domestic 100-bag evaluation lot before scaling to 40HC contracts. FreshRoots Export supports third-party Certificate of Analysis and pre-shipment inspections by SGS, Bureau Veritas, or Intertek alongside mandatory Ministry of Agriculture phytosanitary clearance.'
      }
    ]
  }
];

export function getAllGuides(): GuideArticle[] {
  return EDUCATIONAL_GUIDES;
}

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return EDUCATIONAL_GUIDES.find((g) => g.slug === slug);
}
