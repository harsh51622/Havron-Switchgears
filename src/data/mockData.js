// Import product images
import mcbImg from "../assets/IMAGES/items/transperent/IMG_6617 (1).png";
import doubleDoorImg from "../assets/IMAGES/items/dd/file_00000000624c61f68b901de05fa08dfb.png";
import capacitorImg from "../assets/IMAGES/items/transperent/IMG_6624 (1).png";
import changeoverImg from "../assets/IMAGES/items/changover/co.jpeg";
import switchgearImg from "../assets/IMAGES/items/PANEL/Screenshot_20251030_003156.jpg";
import rccbImg from "../assets/IMAGES/items/transperent/IMG_6626 (1).png";
import accImg from "../assets/IMAGES/items/transperent/IMG_6621.png";
import acc2Img from "../assets/IMAGES/items/transperent/IMG-20250412-WA0004 (1).png";
import mccbImg from "../assets/IMAGES/items/transperent/IMG_6622 (1).png";
import switch2Img from "../assets/IMAGES/items/changeover-switch-156.jpg";
import fuseImg from "../assets/IMAGES/items/rewirable-switch-fuse-unit.jpg";

// Import project images
import projCorp1 from "../assets/IMAGES/projects/corporate/1f851187-e8be-4d70-870b-fa4825547353.jpg";
import projCorp2 from "../assets/IMAGES/projects/corporate/33a5f717-a46f-420a-be34-b42daa6fd2b5.jpg";
import projRes1 from "../assets/IMAGES/why choose and why havron/europe-modern-complex-of-residential-buildings.jpg";
import projInd1 from "../assets/IMAGES/why choose and why havron/potential-threats-automated-factories-Blog-1024x598-1.png";

// Import factory images
import fact1 from "../assets/IMAGES/factory photos/All-Professional-Works-1.jpg";
import fact2 from "../assets/IMAGES/factory photos/All-Professional-Works-2.jpg";
import fact3 from "../assets/IMAGES/factory photos/All-Professional-Works-3.jpg";
import fact4 from "../assets/IMAGES/factory photos/All-Professional-Works-4.jpg";
import fact5 from "../assets/IMAGES/factory photos/igoye-factory-5.jpg";

export const categories = [
  "MCB",
  "MCCB",
  "RCCB",
  "Capacitors",
  "Distribution Boards",
  "Changeover Switches",
  "Switchgear",
  "Panel Accessories",
  "Electrical Accessories",
  "Industrial Products"
];

export const products = [
  {
    id: "p1",
    title: "Havron Optima MCB (C-Curve)",
    category: "MCB",
    price: 350,
    rating: 4.8,
    brand: "Havron Pro",
    inStock: true,
    image: mcbImg,
    description: "High-performance Miniature Circuit Breaker designed for superior short-circuit and overload protection in residential and commercial spaces. Engineered with a rapid response thermal-magnetic release mechanism.",
    specifications: {
      "Rated Current (In)": "6A - 63A",
      "Tripping Curve": "C Curve (5In to 10In)",
      "Breaking Capacity": "10 kA",
      "No. of Poles": "1P, 2P, 3P, 4P",
      "Rated Voltage": "240V/415V AC",
      "Standard": "IS/IEC 60898-1"
    },
    features: [
      "Mid-trip indication for immediate fault recognition",
      "Large, ergonomically designed toggle switch for easy manual operation",
      "Finger-proof terminals (IP20) for enhanced safety during maintenance",
      "Bi-connect terminals for dual termination options"
    ],
    benefits: [
      "Prevents electrical fires by isolating overcurrents instantly",
      "Extremely long mechanical and electrical service life",
      "Compact DIN-rail mounting makes installation swift and toolless"
    ]
  },
  {
    id: "p2",
    title: "Havron TPN Double Door DB",
    category: "Distribution Boards",
    price: 1850,
    rating: 4.9,
    brand: "Havron Prime",
    inStock: true,
    image: doubleDoorImg,
    description: "Premium class TPN (Three Phase Neutral) double door distribution board with structural rigidity, rust protection, and elegant look to match high-end architectures.",
    specifications: {
      "Material": "Heavy duty CRCA steel",
      "Poles Capacity": "4 Way - 12 Way",
      "Protection Class": "IP43",
      "Finish": "Powder-coated textured grey/white",
      "Mounting": "Flush / Surface mounted",
      "Door type": "Double Door (Metal / Acrylic)"
    },
    features: [
      "Fitted with busbars, neutral links, and earth bars",
      "Removable top and bottom gland plates for effortless cabling",
      "Pre-fitted masking sheets to guard against concrete splash during masonry works"
    ],
    benefits: [
      "Double door design acts as an additional layer of protection against accidental touch",
      "Scratch-resistant coating maintains premium look for years",
      "Spacious wire bend areas simplify complex TPN terminations"
    ]
  },
  {
    id: "p3",
    title: "Havron Ultra Capacitor bank",
    category: "Capacitors",
    price: 4500,
    rating: 4.7,
    brand: "Havron Power",
    inStock: true,
    image: capacitorImg,
    description: "Cylindrical heavy-duty power factor correction capacitors designed to optimize electrical grids, eliminate reactive charges, and lower power bills.",
    specifications: {
      "Rated Output": "5 kVAr - 25 kVAr",
      "Rated Voltage": "440V AC",
      "Frequency": "50/60 Hz",
      "Dielectric": "Metallized Polypropylene (MPP) film",
      "Discharge Resistor": "Pre-fitted, discharges under 50V in 1 min",
      "Overpressure Disconnector": "Built-in, failsafe protection"
    },
    features: [
      "Self-healing technology repairs local dielectric breakdowns instantly",
      "Housed in non-rusting lightweight aluminum cans",
      "Excellent thermal dissipation qualities"
    ],
    benefits: [
      "Substantially improves power factor, avoiding grid utility penalties",
      "Reduces line losses and voltage drops in transformers",
      "Protects downstream equipment from reactive power spikes"
    ]
  },
  {
    id: "p4",
    title: "Havron Off-Load Changeover Switch",
    category: "Changeover Switches",
    price: 2400,
    rating: 4.6,
    brand: "Havron Industrial",
    inStock: true,
    image: changeoverImg,
    description: "Heavy-duty off-load changeover switches engineered for transferring critical loads from main line utility to standby generators smoothly and securely.",
    specifications: {
      "Rated Current": "63A - 630A",
      "Poles": "4 Poles",
      "Operation Mode": "Manual off-load",
      "Rated Insulation Voltage": "1000V",
      "Enclosure": "Sheet steel powder coated with padlock facility"
    },
    features: [
      "Quick-make, quick-break contacts for reliable arcless operation",
      "Sturdy external operating handle with positive stop indicator",
      "Ample space for cable termination"
    ],
    benefits: [
      "Prevents hazardous back-feeding of emergency power into main grids",
      "Durable mechanical mechanism operates smoothly even in corrosive atmospheres",
      "Hassle-free backup connection for hospitals, server rooms, and apartments"
    ]
  },
  {
    id: "p5",
    title: "Havron Modular Switchgear Panel",
    category: "Switchgear",
    price: 12500,
    rating: 4.9,
    brand: "Havron Custom",
    inStock: true,
    image: switchgearImg,
    description: "Fully assembled and tested low-voltage switchgear distribution panel custom built for large industrial factories, residential hubs, and heavy setups.",
    specifications: {
      "Configuration": "Custom based on SLD (Single Line Diagram)",
      "Standard Compliance": "IEC 61439-1 & 2",
      "Busbar Material": "99.9% pure ETP copper / aluminum",
      "IP Rating": "IP54 / IP65 for outdoor setups",
      "Form Factor": "Form 2b / Form 4b configurations"
    },
    features: [
      "Compartment design isolates incoming, outgoing, and busbar units safely",
      "Equipped with advanced intelligent multi-function energy meters",
      "Pre-wired control terminals and LED status indication indicators"
    ],
    benefits: [
      "Reduces downtime through thermal monitoring and fast breaker replacement layouts",
      "Guarantees maximum operator safety during inspection and operations",
      "Saves floor footprint through optimized space-saving layouts"
    ]
  },
  {
    id: "p6",
    title: "Havron SafeShield RCCB",
    category: "RCCB",
    price: 1200,
    rating: 4.8,
    brand: "Havron Pro",
    inStock: true,
    image: rccbImg,
    description: "Highly sensitive Residual Current Circuit Breaker that instantly cuts off the supply when a leakage current or shock risk is detected, ensuring total life protection.",
    specifications: {
      "Sensitivities": "30mA (human shock), 100mA/300mA (fire safety)",
      "Poles": "2P, 4P",
      "Rated Current": "25A, 40A, 63A",
      "Type": "AC Type / A Type (pulsating DC)",
      "Standard": "IS 12640-1"
    },
    features: [
      "Test button to regularly verify the internal mechanical trip state",
      "Visual flag indicator representing ON/OFF status of current leakage",
      "High short-circuit withstand capacity up to 10kA"
    ],
    benefits: [
      "Protects humans from fatal electric shocks due to insulation failures",
      "Prevents fires caused by leakage currents traveling through wood or insulation",
      "Resilient to nuisance tripping caused by high voltage surges"
    ]
  },
  {
    id: "p7",
    title: "Havron Industrial Busbar Insulator",
    category: "Panel Accessories",
    price: 150,
    rating: 4.5,
    brand: "Havron Industrial",
    inStock: true,
    image: acc2Img,
    description: "DMC/SMC moulded busbar support insulators designed with high mechanical strength and electrical insulation properties for medium voltage switchgear panels.",
    specifications: {
      "Material": "Dough Moulding Compound (DMC)",
      "Height": "30mm - 100mm",
      "Thread Size": "M6 / M8 / M10 brass inserts",
      "Withstand Voltage": "15 kV",
      "Flame Retardancy": "UL94 V-0 certified"
    },
    features: [
      "Constructed from high impact resistance composite compounds",
      "Rust-proof brass threaded inserts for secure bolt connections",
      "Ribbed design reduces creeping current paths"
    ],
    benefits: [
      "Ensures stable support for heavy copper busbars during high short-circuit stresses",
      "Maintains excellent insulation integrity under extreme ambient heat",
      "Self-extinguishing material prevents panels from catching fire"
    ]
  },
  {
    id: "p8",
    title: "Havron Moulded Case Circuit Breaker (MCCB)",
    category: "MCCB",
    price: 6800,
    rating: 4.9,
    brand: "Havron Pro",
    inStock: true,
    image: mccbImg,
    description: "Industrial grade MCCB designed to manage massive loads and deliver thermal-magnetic overload protection. Essential for heavy machinery, sub-panels and solar farms.",
    specifications: {
      "Rated Current (In)": "100A - 800A",
      "Breaking Capacity (Icu)": "36 kA - 70 kA",
      "Release type": "Thermal-magnetic / Microprocessor based",
      "No. of Poles": "3P, 4P",
      "Operating Voltage": "415V/690V AC"
    },
    features: [
      "Adjustable overload thermal settings (0.8 to 1.0 x In)",
      "Accommodates shunt trip, undervoltage release, and auxiliary microswitches",
      "Double insulation barrier for high dielectric rating"
    ],
    benefits: [
      "Guarantees safety in heavy load operations and distribution boards",
      "Adapts to electrical load profile fluctuations with variable adjustment dials",
      "Easy maintenance checks using mechanical push-to-trip indicators"
    ]
  },
  {
    id: "p9",
    title: "Havron Heavy Duty Limit Switch",
    category: "Electrical Accessories",
    price: 450,
    rating: 4.6,
    brand: "Havron Industrial",
    inStock: true,
    image: accImg,
    description: "Precision limit switches for safety systems, conveyor belts, and automation machinery. Housed in robust metal housings to withstand high impact environments.",
    specifications: {
      "Contact Configuration": "1NO + 1NC snap action",
      "Actuator Type": "Roller lever, Plunger, Adjustable rod",
      "Enclosure rating": "IP67 dust and water resistant",
      "Mechanical Life": "10 million operations"
    },
    features: [
      "Double conduit entry points for versatile wiring configurations",
      "High repeat accuracy ensures consistent electrical triggers",
      "Vibration and shock resistant internals"
    ],
    benefits: [
      "Accurately controls machine travel limits, preventing damage",
      "Operates reliably in dusty, wet, and high oil concentration zones",
      "Compact footprint enables installation in confined machine spaces"
    ]
  },
  {
    id: "p10",
    title: "Havron Rotary Cam Switch",
    category: "Industrial Products",
    price: 850,
    rating: 4.7,
    brand: "Havron Prime",
    inStock: true,
    image: switch2Img,
    description: "Multi-step rotary cam switch designed for control panels, motor speed selection, instrument selection (Ammeter/Voltmeter), and custom automation sequences.",
    specifications: {
      "Rated Current": "16A, 25A, 32A",
      "Positions": "Off-On, 1-2-3-4, Selector modes",
      "Mounting type": "Front plate panel mount",
      "IP rating": "IP40 (IP65 with optional protective cover)"
    },
    features: [
      "High contact reliability with gold plated terminals",
      "Customizable step angles and contact diagrams",
      "Scratch-proof legendary markings on dial plates"
    ],
    benefits: [
      "Consolidates multiple relays into a single manual rotation dial",
      "Smooth indexing ensures positive selector engagement and locking",
      "Extremely long electrical endurance under reactive loads"
    ]
  },
  {
    id: "p11",
    title: "Havron Rewirable Switch Fuse Unit",
    category: "Industrial Products",
    price: 1550,
    rating: 4.5,
    brand: "Havron Classic",
    inStock: true,
    image: fuseImg,
    description: "Classic robust rewirable switch fuse unit in heavy sheet metal housing for agricultural pumps, small factories, and isolation distribution boxes.",
    specifications: {
      "Current Rating": "16A - 320A",
      "Poles": "DP, TP, TPN",
      "Voltage": "240V / 415V AC",
      "Enclosure": "Sheet steel with epoxy powder coating",
      "Contacts": "High grade electrolytic copper, silver plated"
    },
    features: [
      "Door interlocking mechanism prevents opening when the switch is ON",
      "Equipped with porcelain fuse carriers for extreme arc containment",
      "Quick contact make-and-break manual lever spring system"
    ],
    benefits: [
      "Provides extremely economical short-circuit backup protection",
      "Highly durable steel housing keeps dust and rust out in farms/sheds",
      "Porcelain base withstands temperature surges without degradation"
    ]
  }
];

export const projects = [
  {
    id: "proj1",
    title: "Metro City Smart Grid",
    category: "Infrastructure",
    location: "Mumbai, Maharashtra",
    image: projCorp1,
    client: "Metro Transit Authority",
    date: "November 2025",
    description: "Successfully designed, manufactured, and installed complete low-voltage distribution boards and capacitor banks for 12 rapid transit stations, ensuring uninterruptible power."
  },
  {
    id: "proj2",
    title: "Technopark Corporate Hub",
    category: "Commercial",
    location: "Bengaluru, Karnataka",
    image: projCorp2,
    client: "Zenith Tech Parks",
    date: "March 2026",
    description: "Implemented smart switchgears, automatic power factor correction (APFC) panels, and overcurrent MCCBs for a large IT campus housing 25,000 employees."
  },
  {
    id: "proj3",
    title: "Royal Palms Premium Residency",
    category: "Residential",
    location: "Gurugram, Haryana",
    image: projRes1,
    client: "Emerald Homes Group",
    date: "January 2026",
    description: "Fitted 450 luxury flats with premium double door distribution boards, highly sensitive SafeShield RCCBs, and elegant modular switches to guarantee shock-proof safety."
  },
  {
    id: "proj4",
    title: "State Steel Rolling Mill",
    category: "Industrial",
    location: "Bhilai, Chhattisgarh",
    image: projInd1,
    client: "Vanguard Alloys Ltd",
    date: "May 2026",
    description: "Installed industrial grade changeover switches, heavy duty MCCBs, and heavy busbar insulator panels to secure 24/7 continuous operations of melting furnaces."
  }
];

export const blogs = [
  {
    id: "b1",
    title: "Understanding MCB Tripping Curves: B, C, and D",
    category: "Technical Guide",
    author: "Er. Ramesh Sharma (Chief Technical Officer)",
    date: "June 15, 2026",
    image: projInd1,
    readTime: "5 mins read",
    excerpt: "Confused about which MCB to choose for your project? Learn how tripping curves define current tolerance levels and prevent nuisance tripping.",
    content: "When selecting a Miniature Circuit Breaker (MCB) for electrical installations, understanding tripping curves is vital. MCBs are designed to trip instantly when current exceeds safe parameters. The curve determines the current threshold needed to trigger a magnetic trip. C-Curve breakers trip between 5 to 10 times the rated current and are standard for general lighting and motors. B-Curve breakers trip at 3 to 5 times current, ideal for sensitive home electronics. D-Curve breakers are built for heavy inductive loads like welding machines, tolerating 10 to 20 times the current to prevent nuisance tripping during initial power-up surges.",
    tags: ["MCB", "Electrical Safety", "Tripping Curves", "Engineering Guide"]
  },
  {
    id: "b2",
    title: "Why Power Factor Correction is Crucial for Industries",
    category: "Energy Management",
    author: "Ms. Divya Patel (Energy Auditor)",
    date: "May 28, 2026",
    image: capacitorImg,
    readTime: "7 mins read",
    excerpt: "Uncover how poor power factor drives up commercial electric bills and how capacitor banks optimize power utilization.",
    content: "Industries operate numerous inductive loads like motors, compressors, and transformers. These machines draw reactive power, which does not perform useful work but strains the electrical network, lowering the overall Power Factor (PF). A low PF translates to high utility penalties, increased line losses, and voltage fluctuations. Installing automated capacitor banks offsets reactive currents, bringing the power factor close to unity (1.0). This leads to lower electricity costs, improved system capacity, and longer lifespan for internal transformers.",
    tags: ["Capacitors", "Energy Audit", "Industrial Efficiency", "Power Factor"]
  },
  {
    id: "b3",
    title: "Preventing Shock Hazards: The Role of RCCBs",
    category: "Home Safety",
    author: "Mr. Alok Verma (Safety Coordinator)",
    date: "April 10, 2026",
    image: rccbImg,
    readTime: "4 mins read",
    excerpt: "MCBs alone cannot save you from direct human touch shocks. Here is why installing an RCCB is a lifesaving choice.",
    content: "Many homeowners believe that Miniature Circuit Breakers (MCBs) protect against electric shocks. However, MCBs only trip during massive overcurrents or short circuits, typically above 6 Amps. A current as low as 30 milliAmps (0.03 Amps) passing through the human heart can be fatal. This is where Residual Current Circuit Breakers (RCCBs) are indispensable. RCCBs continuously monitor the current balance between live and neutral wires. Any leakage to the ground—like when a human touches a live wire—triggers the RCCB to disconnect the entire circuit in under 30 milliseconds, preventing fatal shocks.",
    tags: ["RCCB", "Home Safety", "Shock Prevention", "Electrical Code"]
  }
];

export const team = [
  {
    name: "Vikramjit Singh",
    role: "Managing Director",
    image: fact1,
    bio: "Over 25 years of electrical industry leadership, steering Havron towards global manufacturing excellence.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://twitter.com" }
  },
  {
    name: "Dr. K. Raghavan",
    role: "Head of R&D",
    image: fact2,
    bio: "Ph.D. in Power Electronics, driving innovation in smart switchgears, self-healing capacitors, and IoT integrations.",
    socials: { linkedin: "https://linkedin.com", email: "raghavan@havron.com" }
  },
  {
    name: "Anjali Mehta",
    role: "VP of Quality Assurance",
    image: fact3,
    bio: "Ex-Siemens auditor, ensuring all product batches meet international IEC standards and ASTA guidelines.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://twitter.com" }
  },
  {
    name: "Sanjay Singhal",
    role: "Operations Manager",
    image: fact4,
    bio: "Maintains high throughput at our multi-acre manufacturing facilities with lean production systems.",
    socials: { linkedin: "https://linkedin.com", email: "sanjay@havron.com" }
  }
];

export const careers = [
  {
    id: "job1",
    title: "Senior Switchgear Design Engineer",
    department: "Research & Development",
    location: "Jaipur, Rajasthan (R&D Centre)",
    type: "Full-Time",
    experience: "5 - 8 Years",
    description: "We are seeking a senior designer to lead the engineering of our next-generation smart Air Circuit Breakers (ACBs) and MCCBs, integrating IoT capabilities.",
    responsibilities: [
      "Create detailed 3D CAD designs and perform simulation studies for electrical contacts.",
      "Collaborate with electronic engineers to integrate microprocessors and current sensors.",
      "Oversee prototype fabrication and lead standard compliance type-testing."
    ],
    requirements: [
      "B.Tech/M.Tech in Electrical/Mechanical Engineering.",
      "Proficient in SolidWorks, AutoCAD, and FEA simulation packages.",
      "Thorough understanding of IS/IEC 60947 switchgear standards."
    ]
  },
  {
    id: "job2",
    title: "Quality Control Officer",
    department: "Quality & Compliance",
    location: "Mumbai Plant, Maharashtra",
    type: "Full-Time",
    experience: "2 - 4 Years",
    description: "Responsible for routine testing of MCB batches, calibration of laboratory machinery, and documentation of test results.",
    responsibilities: [
      "Conduct thermal and magnetic tripping routine tests on production lines.",
      "Verify raw material incoming checks for copper contacts and DMC compounds.",
      "Maintain ISO 9001 quality registers and log non-compliance items."
    ],
    requirements: [
      "Diploma/B.E. in Electrical Engineering.",
      "Experience operating high current injection testers and dielectric testers.",
      "Strong attention to detail and structural record keeping."
    ]
  },
  {
    id: "job3",
    title: "Territory Sales Executive",
    department: "Sales & Marketing",
    location: "Delhi NCR",
    type: "Full-Time",
    experience: "3 - 5 Years",
    description: "Help expand our distributor network and build project sales relationships with builders, contractors, and MEP consultants.",
    responsibilities: [
      "Engage with builders and contractors to get Havron products specified in project tenders.",
      "Achieve monthly territory sales quotas and collect timely market dues.",
      "Conduct dealer/distributor meets and coordinate promotional activities."
    ],
    requirements: [
      "MBA in Sales or B.E. Electrical with business experience.",
      "Excellent communication, pitch, and negotiation skills.",
      "Proven history of project sales in electrical building products."
    ]
  }
];

export const testimonials = [
  {
    name: "Rajesh Goel",
    role: "Senior Project Manager",
    company: "Apex Infrastructures",
    rating: 5,
    image: fact1,
    quote: "We switched to Havron MCBs and distribution boards for our high-rise luxury towers in Gurgaon. The product quality matches Schneider, but their customer support and turnaround times are far superior!"
  },
  {
    name: "Vikram Malhotra",
    role: "Founder & Architect",
    company: "VM Design Studios",
    rating: 5,
    image: fact2,
    quote: "Havron's double door DBs are very clean and look great on walls. Usually DBs are hidden in corridors, but these boards are elegant enough to be left in open spaces."
  },
  {
    name: "Manoj Chawla",
    role: "Electrical Consultant",
    company: "Chawla MEP Advisors",
    rating: 4,
    image: fact3,
    quote: "We regularly specify Havron's MPP capacitor banks for our industrial factory layouts. Their self-healing dielectric and overpressure safety switch provide absolute peace of mind."
  }
];

export const faqs = [
  {
    question: "Do Havron products comply with international standards?",
    answer: "Yes, absolutely. All Havron products are manufactured in ISO 9001:2015 certified plants. Our MCBs, MCCBs, and RCCBs hold CPRI, ERDA, and CE certification marks, complying fully with relevant IS/IEC standards.",
    category: "General"
  },
  {
    question: "Can I customize the switchgear panels according to our site SLD?",
    answer: "Yes, we specialize in tailor-made electrical solutions. Our engineering team designs panels (like APFC, AMF, VFD, and Main Distribution boards) based on your custom Single Line Diagrams (SLDs) and spacing layout constraints.",
    category: "Products"
  },
  {
    question: "What is the warranty period on Havron Miniature Circuit Breakers?",
    answer: "All our residential and commercial range MCBs and RCCBs come with a standard replacement warranty of 24 months from the date of purchase. For heavy industrial MCCBs and special assemblies, custom warranties apply.",
    category: "Products"
  },
  {
    question: "How can I become an authorized distributor of Havron Switchgears?",
    answer: "We are actively expanding our sales network. Please submit the distributor inquiry form on our Contact Us page, or email partners@havron.com with details of your office setup, warehouse size, and financial background.",
    category: "General"
  },
  {
    question: "Do you offer on-site maintenance contracts?",
    answer: "Yes, we provide Annual Maintenance Contracts (AMC) for commercial spaces and factories. Our certified field engineers perform routine checking, thermal scanning, and breaker calibration to prevent unexpected outages.",
    category: "Services"
  }
];

export const timelineEvents = [
  {
    year: "2015",
    title: "Foundation of Havron",
    description: "Began operations in a small facility, manufacturing quality rewirable switches and basic electrical components."
  },
  {
    year: "2018",
    title: "First R&D Lab Setup",
    description: "Inaugurated dedicated testing laboratory to develop state-of-the-art circuit breakers, earning local ISI marks."
  },
  {
    year: "2020",
    title: "Automated MCB Production",
    description: "Upgraded our production lines with automatic testing rigs and robot-assisted assembly lines to boost volume."
  },
  {
    year: "2023",
    title: "National Reach & Exports",
    description: "Expanded our distributor presence across 20+ states in India and successfully shipped first exports to South-East Asia."
  },
  {
    year: "2026",
    title: "Smart Grid Integration",
    description: "Pioneered smart IoT-connected breakers and self-healing heavy-duty capacitors for intelligent energy grids."
  }
];

export const manufacturingSteps = [
  {
    step: "01",
    title: "Precision Design",
    description: "Components are detailed using CAD/FEA simulation to analyze mechanical stress and electrical tolerances."
  },
  {
    step: "02",
    title: "Sourcing & Pressing",
    description: "ETP grade copper, UL94 certified DMC compounds, and structural steel are processed using high-precision tooling."
  },
  {
    step: "03",
    title: "Robotic Assembly",
    description: "Sensors and components are assembled in cleanrooms by robotic Pick & Place arms to maintain extreme precision."
  },
  {
    step: "04",
    title: "Double-Stage Calibration",
    description: "Every single MCB undergoes routine thermal and magnetic trip testing calibration on computerized testers."
  },
  {
    step: "05",
    title: "Final Audit & Packing",
    description: "Random batches undergo destruction tests and lifetime endurance audits before high-quality vacuum sealing."
  }
];

export const industries = [
  {
    name: "Commercial Spaces",
    description: "Lighting controls, backup panels, and shock prevention for smart corporate parks and luxury malls.",
    image: projCorp1
  },
  {
    name: "Industrial Factories",
    description: "Heavy-duty MCCBs, custom distribution switchgears, and power factor filters for smooth machine operation.",
    image: projInd1
  },
  {
    name: "Infrastructure Networks",
    description: "Grid integration switchgears for railways, airports, water treatment setups, and rapid metro stations.",
    image: projCorp2
  },
  {
    name: "Residential Townships",
    description: "Secure consumer units, sleek distribution boards, and shock-prevention RCCBs for modern urban homes.",
    image: projRes1
  }
];

export const certificates = [
  {
    title: "ISO 9001:2015",
    authority: "International Quality Standards",
    code: "Registration Q-2023/4401"
  },
  {
    title: "CPRI Tripping Certificate",
    authority: "Central Power Research Institute",
    code: "Tested for 10kA Breaking Rating"
  },
  {
    title: "ERDA Heat Run Test",
    authority: "Electrical Research & Dev Association",
    code: "Certified for Low Watts Loss Limits"
  },
  {
    title: "CE Marking",
    authority: "European Conformity Certification",
    code: "Compliant with Low Voltage Directive"
  }
];

export const factoryGallery = [
  { id: "fg1", image: fact1, title: "Automated Assembly Line", category: "Assembly" },
  { id: "fg2", image: fact2, title: "Precision Drilling Unit", category: "Machinery" },
  { id: "fg3", image: fact3, title: "Routine Tripping Calibration", category: "Testing" },
  { id: "fg4", image: fact4, title: "High-Voltage Proof Testing Room", category: "Testing" },
  { id: "fg5", image: fact5, title: "Warehouse and Dispatch Dock", category: "Logistics" }
];
