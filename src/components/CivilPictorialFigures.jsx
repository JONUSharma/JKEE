import React from "react";

export const CIVIL_ARCHETYPE_CATALOG = [
  {
    key: "building",
    label: "Building (Control Room / GIS Hall / Admin / Pump House)",
    short: "Building Elevation",
    category: "Buildings & Enclosures",
    default_specs: "G+1 RCC Framed Structure · 1,685 Sqm · Anti-Static / Epoxy Floor & HVAC",
    description:
      "Multi-storey or single-storey RCC/PEB building with clickable Sub-Grade Excavation Bed (C1), Footing & Plinth Basement (C2), RCC Columns & Masonry Superstructure (C3), Roof Slab, Parapet & MEP Finishing (C4), QA/Snag Testing Badge [T] (C5), and Handover Star ★ (C6).",
    layer_labels: {
      C1: "C1: Site Clearing, Pit Excavation & Anti-Termite PCC Bed (15%)",
      C2: "C2: RCC Raft / Stepped Footings, Plinth Beam & Cable Basement (20%)",
      C3: "C3: RCC Columns, Portal Beams, Slab & Brick/Block Masonry Walls (25%)",
      C4: "C4: Roof Waterproofing, Epoxy/Vitrified Flooring, Doors, HVAC & MEP (20%)",
      C5: "C5: Lux, HVAC, Dampness, Earth Continuity & Joint Snag Audit [T] (10%)",
      C6: "C6: As-Built Drawings, Occupancy & Operational Handover ★ (10%)",
    },
  },
  {
    key: "transformer_foundation",
    label: "Transformer / Reactor Raft, Rail Track, Fire Wall & Oil Soak Pit",
    short: "ICT Raft & Fire Wall",
    category: "Heavy Equipment Foundations",
    default_specs: "M30 Heavy RCC Raft · Broad-Gauge Rail Track · 7.5m RCC Fire Baffle Wall & Burnt Oil Pit",
    description:
      "Heavy transformer/reactor foundation showing Pit Excavation & Dewatering (C1), Heavy RCC Raft & Burnt Oil Soak Pit (C2), Rail Track Pedestals & Blast-Resistant RCC Fire Wall (C3), Gravel Grating & NIFPES Piping (C4), Hydro/Level Test [T] (C5), and Plinth Release ★ (C6).",
    layer_labels: {
      C1: "C1: Deep Excavation, Shoring, Dewatering & PCC Mat (15%)",
      C2: "C2: Heavy M30 RCC Raft Slab & Underground Burnt-Oil Soak Pit (20%)",
      C3: "C3: Jacking Pads, Rail-cum-Road Track & 7.5m RCC Fire Baffle Wall (25%)",
      C4: "C4: 40mm Crushed Gravel Bed, Oil Drain Valves & NIFPES Pit Cover (20%)",
      C5: "C5: Rail Level Tolerance, Cube Strength & Oil Pit Hydro-Test [T] (10%)",
      C6: "C6: Released for 500MVA ICT / Reactor Plinth Placement ★ (10%)",
    },
  },
  {
    key: "equipment_foundation",
    label: "Switchyard Gantry Tower & Equipment Plinth Foundations",
    short: "Gantry & Equip Plinth",
    category: "Switchyard Foundations",
    default_specs: "M25/M30 Stepped RCC Footing · Twin Chimney Pedestals & M36 Anchor Bolt Template",
    description:
      "Switchyard gantry and bay equipment foundation showing Excavation & PCC (C1), Stepped Pyramidal RCC Footing (C2), Twin Chimney Pedestals & Anchor Bolt Cage (C3), Non-Shrink Grouting, Coping & Backfill (C4), Cube/NDT QA [T] (C5), and Erection Release ★ (C6).",
    layer_labels: {
      C1: "C1: Pit Marking, Soil/Rock Excavation & PCC Leveling Course (15%)",
      C2: "C2: Stepped RCC Footing Mat, Rebar Cage & Formwork (20%)",
      C3: "C3: Twin RCC Pedestal Chimneys & Anchor Bolt Template Casting (25%)",
      C4: "C4: Compacted Backfilling, Non-Shrink Grout & Coping Muffler (20%)",
      C5: "C5: 28-Day Cube Strength, Bolt Pitch & Diagonal Level Check [T] (10%)",
      C6: "C6: Foundation Released to Lattice / Equipment Erection Gang ★ (10%)",
    },
  },
  {
    key: "cable_trench",
    label: "RCC Cable Trenches, Duct Banks & Road Crossings",
    short: "RCC Cable Trench",
    category: "Trenches & Conduits",
    default_specs: "M25 RCC U-Trench · 3-Tier GI Cable Racks · Precast Heavy-Duty Covers & Sump Pit",
    description:
      "Switchyard and indoor RCC cable trench cross-section showing Trench Excavation & Bedding (C1), RCC Base Slab & Drainage Slope (C2), RCC Side Walls & Embedded GI Cable Tray Tiers (C3), Precast RCC Covers & Fire-Stop Sealing (C4), Slope/Load QA [T] (C5), and Cabling Handover ★ (C6).",
    layer_labels: {
      C1: "C1: Trench Alignment, Excavation & Sand/PCC Bedding (15%)",
      C2: "C2: RCC Base Raft Casting & Longitudinal Drainage Sump (20%)",
      C3: "C3: RCC Vertical Side Walls, MS Angle Inserts & GI Tray Racks (25%)",
      C4: "C4: Precast RCC Trench Covers, Chequered Plates & Road Crossings (20%)",
      C5: "C5: Water Drainage Flow, Tray Continuity & Cover Load Test [T] (10%)",
      C6: "C6: Released for Power, Control & FO Cable Pulling ★ (10%)",
    },
  },
  {
    key: "road_drainage",
    label: "Internal Concrete Roads, Culverts, Storm Drainage & Grading",
    short: "Road & Storm Drain",
    category: "Roads, Grading & Drainage",
    default_specs: "7.0m / 3.5m M30 PQC Carriageway · GSB/WMM Base · RCC Box Culverts & Storm Drains",
    description:
      "Layered road & storm-drainage section showing Grading & Subgrade (C1), Side RCC Storm Drains & Box Culverts (C2), GSB & WMM/DLC Granular Base (C3), M30 PQC Concrete / Bituminous Wearing Course & Kerbs (C4), Core/Camber QA [T] (C5), and Traffic Handover ★ (C6).",
    layer_labels: {
      C1: "C1: Site Grading, Embankment & Subgrade Compaction (98% MDD) (15%)",
      C2: "C2: RCC Box Culverts, Side Storm Water Drains & Harvesting Pits (20%)",
      C3: "C3: Granular Sub-Base (GSB), WMM & Dry Lean Concrete (DLC) Base (25%)",
      C4: "C4: M30 PQC Concrete / Bituminous Pavement, Kerbs & Joint Sealing (20%)",
      C5: "C5: Core-Cut Thickness, Camber Slope & Storm Runoff Test [T] (10%)",
      C6: "C6: Haulage Road & Switchyard Surfacing Handed Over ★ (10%)",
    },
  },
  {
    key: "boundary_wall",
    label: "Compound Boundary Wall, Security Fencing & Main Gate Complex",
    short: "Boundary Wall & Gate",
    category: "Perimeter & Security",
    default_specs: "2.4m High RCC/Brick Boundary Wall + 0.6m Y-Arm Concertina Coil & Security Gate",
    description:
      "Perimeter security elevation showing Trench/Pit Excavation (C1), Footings & Grade Plinth Beam (C2), RCC Columns & Masonry/Precast Wall Panels (C3), Plaster, Paint, Concertina Coil & Sliding Gate (C4), Alignment QA [T] (C5), and Security Handover ★ (C6).",
    layer_labels: {
      C1: "C1: Perimeter Survey Demarcation & Trench/Pit Excavation (15%)",
      C2: "C2: RCC Column Footings, Plinth Beam & Toe Retaining Wall (20%)",
      C3: "C3: RCC Columns, Brick/Precast Wall Panels & Expansion Joints (25%)",
      C4: "C4: Plastering, Weather Coat Paint, Y-Arm Concertina & Main Gate (20%)",
      C5: "C5: Wall Plumb, Coping Drainage & Gate Illumination Audit [T] (10%)",
      C6: "C6: Switchyard Perimeter Secured & Handed Over ★ (10%)",
    },
  },
  {
    key: "earthing_grid",
    label: "Main Earth Mat Grid (40mm MS Rod), Treated Earth Pits & DSLP",
    short: "Earth Grid & Pits",
    category: "Earthing & Lightning Protection",
    default_specs: "40mm MS Rod Earth Mat (600mm Depth) · Treated Bentonite Earth Pits · Grid <= 0.5 Ω",
    description:
      "Underground earthing mesh and treated earth pit showing Trenching & Bore Drilling (C1), 40mm MS Rod Grid Laying & Welding (C2), Treated Electrode Pipe & RCC Inspection Chamber (C3), Equipment Risers & Test Links (C4), Wenner 4-Point Soil/Grid Ω Test [T] (C5), and CEIG Sign-off ★ (C6).",
    layer_labels: {
      C1: "C1: 600mm Grid Trenching & Deep Treated Earth Pit Boring (15%)",
      C2: "C2: 40mm MS Rod Main Earth Grid Laying & Double-Lap Welding (20%)",
      C3: "C3: Treated Pipe Electrodes, Bentonite Backfill & RCC Chambers (25%)",
      C4: "C4: Anti-Corrosive Bitumen Coat, GI Risers & Disconnecting Links (20%)",
      C5: "C5: Wenner 4-Point Grid Resistance (<=0.5Ω) & Touch Potential [T] (10%)",
      C6: "C6: Statutory CEIG Earth Grid Certification & Approval ★ (10%)",
    },
  },
  {
    key: "fire_water",
    label: "Fire Fighting Pump House, 620 Cum Water Tank & Hydrant Deluge Ring",
    short: "Fire Water & Pump House",
    category: "Fire Protection & Utilities",
    default_specs: "620 Cum RCC Water Storage Tank · Main/Jockey/Diesel Fire Pumps & HVWS Deluge Ring",
    description:
      "Fire water tank & pump house complex showing Excavation & Sub-base (C1), RCC Tank Raft & Pump Foundations (C2), RCC Tank Walls & Pump House Superstructure (C3), Hydrant Ring Piping, Deluge Valves & Pumps (C4), Hydro/Pressure Drop Test [T] (C5), and TAC/Fire Commissioning ★ (C6).",
    layer_labels: {
      C1: "C1: Water Tank & Hydrant Trench Excavation & PCC Sub-Base (15%)",
      C2: "C2: Watertight M30 RCC Tank Base Raft & Pump Pedestals (20%)",
      C3: "C3: RCC Water Tank Walls, Roof Slab & Pump House Framing (25%)",
      C4: "C4: Diesel/Electric Fire Pumps, Hydrant Ring & Deluge Nozzles (20%)",
      C5: "C5: Tank 72h Hydro-Leakage Test & Hydrant Pressure Test [T] (10%)",
      C6: "C6: Auto-Deluge & Fire Fighting System Commissioned ★ (10%)",
    },
  },
  {
    key: "solar_aux",
    label: "Aux Power (DG Set / Battery Bank), High-Mast Lighting & Rooftop Solar",
    short: "Aux Power, Solar & Mast",
    category: "Auxiliary, Lighting & Solar",
    default_specs: "500kVA DG Acoustic Plinth · 30m High-Mast & 46m LM Foundations · Rooftop Solar",
    description:
      "Auxiliary systems and high-mast/solar structures showing Foundation Excavation (C1), RCC Plinths & Mast Pile Caps (C2), High-Mast / Lightning Mast & Solar Module Mounting (C3), LT Switchgear, DG, Battery & Cabling (C4), Lux & Backup Load Test [T] (C5), and Commissioning ★ (C6).",
    layer_labels: {
      C1: "C1: High-Mast, DG Plinth & Cable Trench Excavation (15%)",
      C2: "C2: RCC Mast Foundations, Anchor Bolts & DG Anti-Vibration Plinth (20%)",
      C3: "C3: 30m High-Mast / 46m Lightning Mast & Solar Structure Erection (25%)",
      C4: "C4: LED Luminaires, 500kVA DG, Battery Banks & Inverter Wiring (20%)",
      C5: "C5: Switchyard Lux Level Survey, DSLP Cone & DG Load Test [T] (10%)",
      C6: "C6: Auxiliary AC/DC, Illumination & Solar Net-Metering Active ★ (10%)",
    },
  },
];

export function detectCivilArchetype(pkg = {}) {
  if (pkg.civil_archetype && CIVIL_ARCHETYPE_CATALOG.some((a) => a.key === pkg.civil_archetype)) {
    return pkg.civil_archetype;
  }
  const text = `${pkg.code || ""} ${pkg.name || ""} ${pkg.category || ""}`.toLowerCase();
  if (
    text.includes("building") ||
    text.includes("control room") ||
    text.includes("gis") ||
    text.includes("admin") ||
    text.includes("quarters") ||
    text.includes("transit camp") ||
    text.includes("colony") ||
    text.includes("hall") ||
    text.includes("hut") ||
    text.includes("interlocking")
  ) {
    return "building";
  }
  if (
    text.includes("ict") ||
    text.includes("transformer") ||
    text.includes("reactor") ||
    text.includes("fire wall") ||
    text.includes("oil pit")
  ) {
    return "transformer_foundation";
  }
  if (text.includes("trench") || text.includes("cable") || text.includes("duct") || text.includes("ofc")) {
    return "cable_trench";
  }
  if (text.includes("boundary") || text.includes("compound wall") || text.includes("fencing") || text.includes("gate")) {
    return "boundary_wall";
  }
  if (
    text.includes("road") ||
    text.includes("drain") ||
    text.includes("grading") ||
    text.includes("earthwork") ||
    text.includes("culvert") ||
    text.includes("track") ||
    text.includes("ballast") ||
    text.includes("surfacing")
  ) {
    return "road_drainage";
  }
  if (text.includes("earth mat") || text.includes("earthing") || text.includes("earth grid") || text.includes("tfr")) {
    return "earthing_grid";
  }
  if (text.includes("fire") || text.includes("pump") || text.includes("water tank") || text.includes("hydrant")) {
    return "fire_water";
  }
  if (
    text.includes("lighting") ||
    text.includes("high-mast") ||
    text.includes("solar") ||
    text.includes("dg set") ||
    text.includes("battery") ||
    text.includes("aux") ||
    text.includes("sas") ||
    text.includes("telecom")
  ) {
    return "solar_aux";
  }
  return "equipment_foundation";
}

export function getArchetypeMeta(archetypeKey) {
  return (
    CIVIL_ARCHETYPE_CATALOG.find((a) => a.key === archetypeKey) ||
    CIVIL_ARCHETYPE_CATALOG[0]
  );
}

function getStepStatus(steps, key) {
  const entry = steps?.[key];
  if (!entry) return "not_started";
  return typeof entry === "string" ? entry : entry.status || "not_started";
}

function getFill(status, doneHex, blankMode = false) {
  if (blankMode) return "#FFFFFF";
  if (status === "completed") return doneHex || "#16A34A";
  if (status === "in_progress") return "#FACC15";
  if (status === "hold") return "url(#civil-pictorial-hold-hatch)";
  if (status === "na") return "#F8FAFC";
  return "#FFFFFF";
}

const STATUS_LABELS = {
  not_started: "0% Not Started",
  in_progress: "50% Under Progress",
  completed: "100% Completed",
  hold: "HOLD / Obstructed",
  na: "N/A",
};

/**
 * Interactive Multi-Milestone Engineering Pictorial Tile for Buildings & All Civil Works.
 * Mirrors the Transmission Line (House-per-Tower) and Substation (Equipment House + Glyph + Badges)
 * visual grammar so every Building and Civil Structure is tracked via clickable anatomical shapes (C1-C6).
 */
export function CivilPictorialTileSvg({
  pkg,
  stepTemplates = [],
  blankMode = false,
  isSelected = false,
  spotlightStep = "all",
  onSelectStep,
}) {
  const archetype = detectCivilArchetype(pkg);
  const meta = getArchetypeMeta(archetype);

  const k1 = stepTemplates[0]?.key || "C1";
  const k2 = stepTemplates[1]?.key || "C2";
  const k3 = stepTemplates[2]?.key || "C3";
  const k4 = stepTemplates[3]?.key || "C4";
  const k5 = stepTemplates[4]?.key || "C5";
  const k6 = stepTemplates[5]?.key || "C6";

  const s1 = getStepStatus(pkg.steps, k1); // Site Prep & Excavation (Green #16A34A)
  const s2 = getStepStatus(pkg.steps, k2); // Substructure / Footing / Raft / Plinth (Blue #2563EB)
  const s3 = getStepStatus(pkg.steps, k3); // Superstructure / Columns / Walls / Frame (Red #DC2626)
  const s4 = getStepStatus(pkg.steps, k4); // Roof / Finishing / MEP / Surfacing (Amber/Orange #D97706)
  const s5 = getStepStatus(pkg.steps, k5); // Testing / QA / Snag Inspection Badge [T] (Teal #0D9488)
  const s6 = getStepStatus(pkg.steps, k6); // Handed Over & Operational Star/Beacon (Purple #7C3AED)

  const dim = (k) => (spotlightStep && spotlightStep !== "all" && spotlightStep !== k ? 0.25 : 1);

  const clickStep = (e, key) => {
    e.stopPropagation();
    if (onSelectStep) onSelectStep(pkg, key);
  };

  return (
    <div
      onClick={() => onSelectStep && onSelectStep(pkg, k3)}
      data-testid={`civil-pictorial-tile-${pkg.id}`}
      className={`cursor-pointer rounded-2xl border p-3 transition-all select-none flex flex-col justify-between ${
        isSelected
          ? "border-blue-600 bg-blue-50/40 ring-2 ring-blue-500/20"
          : pkg.has_hold
          ? "border-rose-300 bg-rose-50/40"
          : "border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-xs"
      }`}
    >
      {/* Top Header: Code + Archetype Badge + Percentage */}
      <div className="flex items-start justify-between gap-1.5 mb-1.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
              {pkg.code}
            </span>
            <span className="rounded bg-slate-100 border border-slate-200 px-1.5 py-0.5 text-[9.5px] font-bold text-slate-700">
              {meta.short}
            </span>
            {pkg.has_hold && !blankMode && (
              <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                HOLD
              </span>
            )}
          </div>
          <div className="text-xs font-bold text-slate-900 leading-snug mt-1 line-clamp-2" title={pkg.name}>
            {pkg.name}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div
            className={`text-base font-extrabold tabular-nums ${
              pkg.has_hold
                ? "text-rose-600"
                : (pkg.computed_pct ?? 0) >= 100
                ? "text-purple-700"
                : (pkg.computed_pct ?? 0) >= 50
                ? "text-emerald-700"
                : "text-slate-800"
            }`}
          >
            {blankMode ? "___%" : `${Math.round(pkg.computed_pct ?? 0)}%`}
          </div>
          {pkg.budget_cr > 0 && (
            <div className="text-[10px] font-bold text-slate-500 tabular-nums">
              ₹{pkg.budget_cr} Cr
            </div>
          )}
        </div>
      </div>

      {/* Center Interactive Architectural / Civil Pictorial SVG */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-1.5 my-1">
        <svg viewBox="0 0 240 148" className="w-full h-36 select-none">
          <defs>
            <pattern
              id="civil-pictorial-hold-hatch"
              width="6"
              height="6"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="6" fill="#FEE2E2" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="#DC2626" strokeWidth="2.2" />
            </pattern>
          </defs>

          {/* Ground Line GL ±0.00 Reference */}
          <line x1="8" y1="98" x2="188" y2="98" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="10" y="95" fontSize="6.5" fontWeight="700" fill="#64748B">
            GL ±0.00
          </text>

          {/* ==============================================================
              ARCHETYPE 1: BUILDING ELEVATION & SUBSTRUCTURE (Control Room / GIS / Admin)
              ============================================================== */}
          {archetype === "building" && (
            <g>
              {/* C1: Sub-grade Excavation & PCC Bed (Green #16A34A) */}
              <g opacity={dim(k1)} onClick={(e) => clickStep(e, k1)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C1}: ${STATUS_LABELS[s1]}`}</title>
                <rect
                  x="22"
                  y="116"
                  width="152"
                  height="16"
                  rx="2"
                  fill={getFill(s1, "#16A34A", blankMode)}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <text
                  x="98"
                  y="127"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="800"
                  fill={!blankMode && s1 === "completed" ? "#FFFFFF" : "#0F172A"}
                >
                  C1 · EXCAVATION & PCC BED
                </text>
              </g>

              {/* C2: RCC Raft / Footings, Plinth Beam & Cable Basement (Blue #2563EB) */}
              <g opacity={dim(k2)} onClick={(e) => clickStep(e, k2)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C2}: ${STATUS_LABELS[s2]}`}</title>
                <rect
                  x="28"
                  y="96"
                  width="140"
                  height="20"
                  fill={getFill(s2, "#2563EB", blankMode)}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                {/* Cable basement duct slots */}
                <rect x="38" y="101" width="16" height="9" rx="1" fill="#FFFFFF" fillOpacity="0.8" stroke="#0F172A" strokeWidth="1" />
                <rect x="142" y="101" width="16" height="9" rx="1" fill="#FFFFFF" fillOpacity="0.8" stroke="#0F172A" strokeWidth="1" />
                <text
                  x="98"
                  y="109"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="800"
                  fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}
                >
                  C2 · FOOTING & PLINTH
                </text>
              </g>

              {/* C3: RCC Framed Columns, Beams & Masonry Superstructure (Red #DC2626) */}
              <g opacity={dim(k3)} onClick={(e) => clickStep(e, k3)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C3}: ${STATUS_LABELS[s3]}`}</title>
                <rect
                  x="32"
                  y="42"
                  width="132"
                  height="54"
                  fill={getFill(s3, "#DC2626", blankMode)}
                  stroke="#0F172A"
                  strokeWidth="1.6"
                />
                {/* Architectural Control Room Windows, Structural Grid Columns & Bay Rolling Shutter */}
                <line x1="68" y1="42" x2="68" y2="96" stroke="#0F172A" strokeWidth="1.3" />
                <line x1="128" y1="42" x2="128" y2="96" stroke="#0F172A" strokeWidth="1.3" />
                <line x1="32" y1="68" x2="164" y2="68" stroke="#0F172A" strokeWidth="1.2" />
                {/* Upper story windows */}
                <rect x="40" y="48" width="20" height="13" rx="1" fill="#FFFFFF" fillOpacity="0.88" stroke="#0F172A" strokeWidth="1.1" />
                <rect x="76" y="48" width="44" height="13" rx="1" fill="#FFFFFF" fillOpacity="0.88" stroke="#0F172A" strokeWidth="1.1" />
                <rect x="136" y="48" width="20" height="13" rx="1" fill="#FFFFFF" fillOpacity="0.88" stroke="#0F172A" strokeWidth="1.1" />
                {/* Ground floor windows + Double Entry Door / GIS Rolling Shutter */}
                <rect x="40" y="74" width="20" height="14" rx="1" fill="#FFFFFF" fillOpacity="0.88" stroke="#0F172A" strokeWidth="1.1" />
                <rect x="85" y="73" width="26" height="23" rx="1" fill="#F8FAFC" fillOpacity="0.92" stroke="#0F172A" strokeWidth="1.2" />
                <line x1="98" y1="73" x2="98" y2="96" stroke="#0F172A" strokeWidth="1" />
                <rect x="136" y="74" width="20" height="14" rx="1" fill="#FFFFFF" fillOpacity="0.88" stroke="#0F172A" strokeWidth="1.1" />
                <text
                  x="98"
                  y="58"
                  textAnchor="middle"
                  fontSize="7"
                  fontWeight="900"
                  fill="#0F172A"
                >
                  C3 · SUPERSTRUCTURE
                </text>
              </g>

              {/* C4: Roof Slab, Parapet, Waterproofing & MEP/HVAC Crown (Amber #D97706) */}
              <g opacity={dim(k4)} onClick={(e) => clickStep(e, k4)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C4}: ${STATUS_LABELS[s4]}`}</title>
                <polygon
                  points="24,42 34,24 162,24 172,42"
                  fill={getFill(s4, "#D97706", blankMode)}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <text
                  x="98"
                  y="36"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="800"
                  fill={!blankMode && s4 === "completed" ? "#FFFFFF" : "#0F172A"}
                >
                  C4 · ROOF, MEP & FINISH
                </text>
              </g>
            </g>
          )}

          {/* ==============================================================
              ARCHETYPE 2: TRANSFORMER / REACTOR RAFT, RAIL TRACK & FIRE WALL
              ============================================================== */}
          {archetype === "transformer_foundation" && (
            <g>
              {/* C1: Deep Excavation & PCC Mat */}
              <g opacity={dim(k1)} onClick={(e) => clickStep(e, k1)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C1}: ${STATUS_LABELS[s1]}`}</title>
                <rect x="18" y="116" width="160" height="16" rx="2" fill={getFill(s1, "#16A34A", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="127" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s1 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C1 · PIT EXCAVATION & PCC
                </text>
              </g>
              {/* C2: Heavy RCC Raft & Burnt Oil Soak Pit */}
              <g opacity={dim(k2)} onClick={(e) => clickStep(e, k2)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C2}: ${STATUS_LABELS[s2]}`}</title>
                <rect x="24" y="95" width="148" height="21" fill={getFill(s2, "#2563EB", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="108" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C2 · RCC RAFT & OIL SOAK PIT
                </text>
              </g>
              {/* C3: Main Transformer Plinth + Rail Track + 7.5m RCC Fire Baffle Wall */}
              <g opacity={dim(k3)} onClick={(e) => clickStep(e, k3)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C3}: ${STATUS_LABELS[s3]}`}</title>
                {/* Transformer Main Pedestal Block */}
                <rect x="34" y="54" width="96" height="41" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                {/* Tall Blast-Resistant RCC Fire Baffle Wall on Right */}
                <rect x="142" y="24" width="18" height="71" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.6" />
                <text x="82" y="76" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s3 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C3 · PLINTH & FIRE WALL
                </text>
              </g>
              {/* C4: Gravel Grating Bed, Rail Sleepers & NIFPES Piping */}
              <g opacity={dim(k4)} onClick={(e) => clickStep(e, k4)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C4}: ${STATUS_LABELS[s4]}`}</title>
                <rect x="28" y="38" width="108" height="16" rx="2" fill={getFill(s4, "#D97706", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="82" y="49" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s4 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C4 · RAILS & GRAVEL BED
                </text>
              </g>
            </g>
          )}

          {/* ==============================================================
              ARCHETYPE 3: SWITCHYARD GANTRY & EQUIPMENT PLINTH FOUNDATIONS
              ============================================================== */}
          {archetype === "equipment_foundation" && (
            <g>
              {/* C1: Pit Excavation & PCC Mat */}
              <g opacity={dim(k1)} onClick={(e) => clickStep(e, k1)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C1}: ${STATUS_LABELS[s1]}`}</title>
                <rect x="20" y="117" width="156" height="15" rx="2" fill={getFill(s1, "#16A34A", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="127" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s1 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C1 · PIT EXCAVATION & PCC
                </text>
              </g>
              {/* C2: Stepped Pyramidal RCC Footing */}
              <g opacity={dim(k2)} onClick={(e) => clickStep(e, k2)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C2}: ${STATUS_LABELS[s2]}`}</title>
                <polygon
                  points="26,117 40,95 156,95 170,117"
                  fill={getFill(s2, "#2563EB", blankMode)}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <text x="98" y="109" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C2 · STEPPED RCC FOOTING
                </text>
              </g>
              {/* C3: Twin RCC Pedestal Chimneys & Anchor Bolt Templates */}
              <g opacity={dim(k3)} onClick={(e) => clickStep(e, k3)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C3}: ${STATUS_LABELS[s3]}`}</title>
                <rect x="46" y="48" width="36" height="47" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <rect x="114" y="48" width="36" height="47" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="64" y="74" textAnchor="middle" fontSize="7" fontWeight="800" fill={!blankMode && s3 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C3·CH1
                </text>
                <text x="132" y="74" textAnchor="middle" fontSize="7" fontWeight="800" fill={!blankMode && s3 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C3·CH2
                </text>
              </g>
              {/* C4: Coping, Non-Shrink Grout & Anchor Bolts */}
              <g opacity={dim(k4)} onClick={(e) => clickStep(e, k4)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C4}: ${STATUS_LABELS[s4]}`}</title>
                <polygon points="42,48 50,34 78,34 86,48" fill={getFill(s4, "#D97706", blankMode)} stroke="#0F172A" strokeWidth="1.4" />
                <polygon points="110,48 118,34 146,34 154,48" fill={getFill(s4, "#D97706", blankMode)} stroke="#0F172A" strokeWidth="1.4" />
                {/* Anchor bolts protruding */}
                <line x1="56" y1="25" x2="56" y2="34" stroke="#0F172A" strokeWidth="2" />
                <line x1="72" y1="25" x2="72" y2="34" stroke="#0F172A" strokeWidth="2" />
                <line x1="124" y1="25" x2="124" y2="34" stroke="#0F172A" strokeWidth="2" />
                <line x1="140" y1="25" x2="140" y2="34" stroke="#0F172A" strokeWidth="2" />
                <text x="98" y="30" textAnchor="middle" fontSize="7" fontWeight="800" fill="#0F172A">
                  C4 · GROUT & ANCHORS
                </text>
              </g>
            </g>
          )}

          {/* ==============================================================
              ARCHETYPE 4: RCC CABLE TRENCHES, RACKS & PRECAST COVERS
              ============================================================== */}
          {archetype === "cable_trench" && (
            <g>
              {/* C1: Trench Excavation & Sand Bedding */}
              <g opacity={dim(k1)} onClick={(e) => clickStep(e, k1)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C1}: ${STATUS_LABELS[s1]}`}</title>
                <rect x="20" y="117" width="156" height="15" rx="2" fill={getFill(s1, "#16A34A", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="127" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s1 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C1 · TRENCH EXCAVATION
                </text>
              </g>
              {/* C2: RCC Trench Base Slab & Sump */}
              <g opacity={dim(k2)} onClick={(e) => clickStep(e, k2)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C2}: ${STATUS_LABELS[s2]}`}</title>
                <rect x="26" y="100" width="144" height="17" fill={getFill(s2, "#2563EB", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="111" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C2 · RCC BASE SLAB
                </text>
              </g>
              {/* C3: U-Channel RCC Walls & 3-Tier GI Cable Trays */}
              <g opacity={dim(k3)} onClick={(e) => clickStep(e, k3)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C3}: ${STATUS_LABELS[s3]}`}</title>
                <rect x="26" y="48" width="22" height="52" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <rect x="148" y="48" width="22" height="52" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                {/* 3-Tier Cable Racks inside trench */}
                {[58, 72, 86].map((ry, idx) => (
                  <g key={ry}>
                    <line x1="48" y1={ry} x2="82" y2={ry} stroke="#0F172A" strokeWidth="2.2" />
                    <line x1="114" y1={ry} x2="148" y2={ry} stroke="#0F172A" strokeWidth="2.2" />
                    <circle cx="58" cy={ry - 3} r="2.5" fill="#DC2626" />
                    <circle cx="68" cy={ry - 3} r="2.5" fill="#2563EB" />
                    <circle cx="128" cy={ry - 3} r="2.5" fill="#16A34A" />
                    <circle cx="138" cy={ry - 3} r="2.5" fill="#7C3AED" />
                    {idx === 1 && (
                      <text x="98" y={ry + 3} textAnchor="middle" fontSize="7" fontWeight="800" fill="#0F172A">
                        C3·WALLS & TRAYS
                      </text>
                    )}
                  </g>
                ))}
              </g>
              {/* C4: Precast Heavy-Duty RCC Covers */}
              <g opacity={dim(k4)} onClick={(e) => clickStep(e, k4)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C4}: ${STATUS_LABELS[s4]}`}</title>
                <rect x="22" y="33" width="152" height="15" rx="2" fill={getFill(s4, "#D97706", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <line x1="98" y1="33" x2="98" y2="48" stroke="#0F172A" strokeWidth="1.2" />
                <text x="98" y="43" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s4 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C4 · PRECAST RCC COVERS
                </text>
              </g>
            </g>
          )}

          {/* ==============================================================
              ARCHETYPE 5: ROADS, STORM DRAINAGE, CULVERTS & TRACK
              ============================================================== */}
          {archetype === "road_drainage" && (
            <g>
              {/* C1: Embankment & Compacted Subgrade */}
              <g opacity={dim(k1)} onClick={(e) => clickStep(e, k1)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C1}: ${STATUS_LABELS[s1]}`}</title>
                <rect x="16" y="114" width="164" height="18" rx="2" fill={getFill(s1, "#16A34A", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="126" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s1 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C1 · SUBGRADE & EMBANKMENT
                </text>
              </g>
              {/* C2: Side Storm Drains & Box Culvert */}
              <g opacity={dim(k2)} onClick={(e) => clickStep(e, k2)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C2}: ${STATUS_LABELS[s2]}`}</title>
                <rect x="16" y="68" width="24" height="46" fill={getFill(s2, "#2563EB", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <rect x="156" y="68" width="24" height="46" fill={getFill(s2, "#2563EB", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <rect x="21" y="73" width="14" height="26" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1" />
                <rect x="161" y="73" width="14" height="26" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1" />
                <text x="28" y="109" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C2·DRN
                </text>
                <text x="168" y="109" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C2·DRN
                </text>
              </g>
              {/* C3: GSB / WMM / DLC Base Course */}
              <g opacity={dim(k3)} onClick={(e) => clickStep(e, k3)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C3}: ${STATUS_LABELS[s3]}`}</title>
                <rect x="40" y="84" width="116" height="30" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="102" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s3 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C3 · GSB / WMM BASE
                </text>
              </g>
              {/* C4: M30 PQC Concrete / Bituminous Carriageway */}
              <g opacity={dim(k4)} onClick={(e) => clickStep(e, k4)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C4}: ${STATUS_LABELS[s4]}`}</title>
                <polygon
                  points="40,84 44,62 98,58 152,62 156,84"
                  fill={getFill(s4, "#D97706", blankMode)}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <line x1="52" y1="72" x2="144" y2="72" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="6 4" />
                <text x="98" y="80" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s4 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C4 · PQC PAVEMENT
                </text>
              </g>
            </g>
          )}

          {/* ==============================================================
              ARCHETYPE 6: COMPOUND BOUNDARY WALL & SECURITY FENCING
              ============================================================== */}
          {archetype === "boundary_wall" && (
            <g>
              {/* C1: Trench Excavation */}
              <g opacity={dim(k1)} onClick={(e) => clickStep(e, k1)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C1}: ${STATUS_LABELS[s1]}`}</title>
                <rect x="18" y="116" width="160" height="16" rx="2" fill={getFill(s1, "#16A34A", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="127" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s1 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C1 · TRENCH EXCAVATION
                </text>
              </g>
              {/* C2: RCC Footings & Continuous Plinth Beam */}
              <g opacity={dim(k2)} onClick={(e) => clickStep(e, k2)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C2}: ${STATUS_LABELS[s2]}`}</title>
                <rect x="22" y="96" width="152" height="20" fill={getFill(s2, "#2563EB", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="109" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C2 · FOOTING & PLINTH BEAM
                </text>
              </g>
              {/* C3: RCC Pillars & Precast / Masonry Wall Panels */}
              <g opacity={dim(k3)} onClick={(e) => clickStep(e, k3)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C3}: ${STATUS_LABELS[s3]}`}</title>
                <rect x="26" y="48" width="144" height="48" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                {/* 4 RCC Pillars */}
                {[26, 70, 114, 158].map((px) => (
                  <rect key={px} x={px} y="44" width="12" height="52" fill="#0F172A" fillOpacity="0.18" stroke="#0F172A" strokeWidth="1.2" />
                ))}
                <text x="98" y="76" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s3 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C3 · COLUMNS & WALL PANELS
                </text>
              </g>
              {/* C4: Coping, Y-Arm Concertina Coil & Finish */}
              <g opacity={dim(k4)} onClick={(e) => clickStep(e, k4)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C4}: ${STATUS_LABELS[s4]}`}</title>
                <rect x="22" y="34" width="152" height="12" rx="2" fill={getFill(s4, "#D97706", blankMode)} stroke="#0F172A" strokeWidth="1.4" />
                {[48, 72, 96, 120, 144].map((cx) => (
                  <circle key={cx} cx={cx} cy="25" r="6" fill="none" stroke="#0F172A" strokeWidth="1.3" />
                ))}
                <text x="98" y="43" textAnchor="middle" fontSize="7" fontWeight="800" fill={!blankMode && s4 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C4 · COPING & CONCERTINA
                </text>
              </g>
            </g>
          )}

          {/* ==============================================================
              ARCHETYPE 7, 8, 9: EARTHING GRID / FIRE WATER / SOLAR & AUX
              ============================================================== */}
          {(archetype === "earthing_grid" || archetype === "fire_water" || archetype === "solar_aux") && (
            <g>
              {/* C1: Trenching / Pit Excavation */}
              <g opacity={dim(k1)} onClick={(e) => clickStep(e, k1)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C1}: ${STATUS_LABELS[s1]}`}</title>
                <rect x="20" y="116" width="156" height="16" rx="2" fill={getFill(s1, "#16A34A", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="127" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s1 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  C1 · TRENCH & BORE EXCAVATION
                </text>
              </g>
              {/* C2: Underground Grid / Tank Base Raft / Mast Plinth */}
              <g opacity={dim(k2)} onClick={(e) => clickStep(e, k2)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C2}: ${STATUS_LABELS[s2]}`}</title>
                <rect x="26" y="94" width="144" height="22" fill={getFill(s2, "#2563EB", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                <text x="98" y="108" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s2 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  {archetype === "earthing_grid"
                    ? "C2 · 40mm MS EARTH MAT"
                    : archetype === "fire_water"
                    ? "C2 · 620m³ TANK RAFT"
                    : "C2 · RCC PLINTH & PILE CAP"}
                </text>
              </g>
              {/* C3: Main Chamber / Tank Superstructure / High-Mast & Solar Frame */}
              <g opacity={dim(k3)} onClick={(e) => clickStep(e, k3)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C3}: ${STATUS_LABELS[s3]}`}</title>
                <rect x="34" y="48" width="128" height="46" fill={getFill(s3, "#DC2626", blankMode)} stroke="#0F172A" strokeWidth="1.5" />
                {archetype === "earthing_grid" && (
                  <polyline
                    points="46,60 58,70 70,60 82,70 94,60 106,70 118,60 130,70 142,60"
                    fill="none"
                    stroke={!blankMode && s3 === "completed" ? "#FFFFFF" : "#0F172A"}
                    strokeWidth="2.2"
                  />
                )}
                <text x="98" y="82" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s3 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  {archetype === "earthing_grid"
                    ? "C3 · EARTH PITS & CHAMBERS"
                    : archetype === "fire_water"
                    ? "C3 · TANK WALLS & PUMP HOUSE"
                    : "C3 · MAST & SOLAR STRUCTURE"}
                </text>
              </g>
              {/* C4: Risers / Hydrant Ring / Panels & Luminaires */}
              <g opacity={dim(k4)} onClick={(e) => clickStep(e, k4)}>
                <title>{`${pkg.code} · ${meta.layer_labels.C4}: ${STATUS_LABELS[s4]}`}</title>
                <polygon
                  points="30,48 42,28 154,28 166,48"
                  fill={getFill(s4, "#D97706", blankMode)}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <text x="98" y="41" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={!blankMode && s4 === "completed" ? "#FFFFFF" : "#0F172A"}>
                  {archetype === "earthing_grid"
                    ? "C4 · RISERS & TEST LINKS"
                    : archetype === "fire_water"
                    ? "C4 · PUMPS & DELUGE RING"
                    : "C4 · DG, BATTERY & PANELS"}
                </text>
              </g>
            </g>
          )}

          {/* ==============================================================
              RIGHT-HAND ENGINEERING BADGES: C5 [T/QA] & C6 [★/H]
              (Identical visual grammar to Substation R/J/K/P/⚡ & Line T/C/★)
              ============================================================== */}
          {/* C6 Peak Star above structure */}
          <g opacity={dim(k6)} onClick={(e) => clickStep(e, k6)}>
            <title>{`${pkg.code} · ${meta.layer_labels.C6}: ${STATUS_LABELS[s6]}`}</title>
            <polygon
              points="98,3 101,10 109,11 103,16 105,23 98,19 91,23 93,16 87,11 95,10"
              fill={getFill(s6, "#7C3AED", blankMode)}
              stroke="#0F172A"
              strokeWidth="1.3"
            />
          </g>

          {/* Right Column Status Badges for C1..C6 quick click */}
          {[
            { key: k6, code: "C6", short: "H★", status: s6, hex: "#7C3AED", y: 12, label: meta.layer_labels.C6 },
            { key: k5, code: "C5", short: "QA", status: s5, hex: "#0D9488", y: 34, label: meta.layer_labels.C5 },
            { key: k4, code: "C4", short: "FN", status: s4, hex: "#D97706", y: 56, label: meta.layer_labels.C4 },
            { key: k3, code: "C3", short: "ST", status: s3, hex: "#DC2626", y: 78, label: meta.layer_labels.C3 },
            { key: k2, code: "C2", short: "FD", status: s2, hex: "#2563EB", y: 100, label: meta.layer_labels.C2 },
            { key: k1, code: "C1", short: "EX", status: s1, hex: "#16A34A", y: 122, label: meta.layer_labels.C1 },
          ].map((b) => (
            <g
              key={b.code}
              transform={`translate(192, ${b.y})`}
              opacity={dim(b.key)}
              onClick={(e) => clickStep(e, b.key)}
            >
              <title>{`${pkg.code} · ${b.label}: ${STATUS_LABELS[b.status]}`}</title>
              <rect
                width="40"
                height="18"
                rx="3.5"
                fill={getFill(b.status, b.hex, blankMode)}
                stroke="#0F172A"
                strokeWidth="1.2"
              />
              <text
                x="20"
                y="12"
                textAnchor="middle"
                fontSize="8"
                fontWeight="800"
                fill={!blankMode && b.status === "completed" ? "#FFFFFF" : "#0F172A"}
              >
                {b.code}·{b.short}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Bottom Mini 6-Step Progress Strip & Specs */}
      <div className="space-y-1.5 pt-1">
        <div className="grid grid-cols-6 gap-1">
          {[
            { key: k1, code: "C1", st: s1, hex: "#16A34A" },
            { key: k2, code: "C2", st: s2, hex: "#2563EB" },
            { key: k3, code: "C3", st: s3, hex: "#DC2626" },
            { key: k4, code: "C4", st: s4, hex: "#D97706" },
            { key: k5, code: "C5", st: s5, hex: "#0D9488" },
            { key: k6, code: "C6", st: s6, hex: "#7C3AED" },
          ].map((m) => (
            <button
              key={m.code}
              type="button"
              onClick={(e) => clickStep(e, m.key)}
              className="rounded px-1 py-0.5 text-[9.5px] font-extrabold border border-slate-300 text-center transition-transform hover:scale-105"
              style={{
                backgroundColor: blankMode
                  ? "#FFFFFF"
                  : m.st === "completed"
                  ? m.hex
                  : m.st === "in_progress"
                  ? "#FACC15"
                  : m.st === "hold"
                  ? "#FECDD3"
                  : "#F8FAFC",
                color: !blankMode && m.st === "completed" ? "#FFFFFF" : "#0F172A",
              }}
            >
              {m.code}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-500 truncate">
          <span className="truncate">{pkg.specs || meta.default_specs}</span>
          {pkg.dpr_ref && <span className="font-mono font-bold text-slate-700 ml-1">{pkg.dpr_ref}</span>}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Visual Grammar & Anatomy Card for Civil Buildings & Substation Civil Works
 */
export function CivilBuildingAnatomyGuideSvg({ onSpotlightCivilStep }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div>
          <div className="text-xs font-bold text-slate-900">
            3. Civil Buildings & Substation Civil Works — &ldquo;Architectural Elevation + Substructure + QA/Handover&rdquo; Grammar (C1–C6 = 100%)
          </div>
          <div className="text-[11px] text-slate-500">
            Every Building, ICT Raft, Equipment Plinth, Cable Trench, Road, Boundary Wall & Earth Grid has 6 clickable anatomical milestone zones
          </div>
        </div>
        <span className="text-[11px] font-mono font-bold text-slate-700 tabular-nums">
          9 Civil Archetypes · 6 Milestones · 16 Sub-Tasks
        </span>
      </div>

      <svg viewBox="0 0 920 155" className="w-full h-36 select-none">
        {/* Left: Annotated Control Room Building Elevation */}
        <g transform="translate(20, 8)">
          <polygon points="110,2 113,9 121,10 115,15 117,22 110,18 103,22 105,15 99,10 107,9" fill="#7C3AED" stroke="#0F172A" strokeWidth="1.3" />
          <polygon points="40,36 50,22 170,22 180,36" fill="#D97706" stroke="#0F172A" strokeWidth="1.4" />
          <rect x="46" y="36" width="128" height="46" fill="#DC2626" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="54" y="42" width="24" height="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
          <rect x="88" y="42" width="44" height="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
          <rect x="142" y="42" width="24" height="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
          <rect x="96" y="61" width="28" height="21" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.1" />
          <rect x="42" y="82" width="136" height="18" fill="#2563EB" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="36" y="100" width="148" height="15" fill="#16A34A" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="190" y="36" width="38" height="18" rx="3" fill="#0D9488" stroke="#0F172A" strokeWidth="1.2" />
          <text x="209" y="48" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
            C5·QA
          </text>
          <rect x="190" y="58" width="38" height="18" rx="3" fill="#7C3AED" stroke="#0F172A" strokeWidth="1.2" />
          <text x="209" y="70" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FFFFFF">
            C6·H★
          </text>
          <text x="110" y="132" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">
            Building Pictorial Elevation (Control Room / GIS Hall)
          </text>
        </g>

        {/* Center: Callout Legend for C1-C6 */}
        <g transform="translate(275, 16)" fontSize="9.5" fontWeight="700" fill="#0F172A">
          <text x="0" y="14" className="cursor-pointer" onClick={() => onSpotlightCivilStep?.("C6")}>
            ★ C6 Handed Over & Operational (Purple · 10% wt · HC6) — As-Built & Occupancy
          </text>
          <text x="0" y="34" className="cursor-pointer" onClick={() => onSpotlightCivilStep?.("C5")}>
            [QA] C5 Testing & Snag Audit (Teal · 10% wt · HC5) — Cube/Hydro/Earth/Lux QA
          </text>
          <text x="0" y="54" className="cursor-pointer" onClick={() => onSpotlightCivilStep?.("C4")}>
            ▲ C4 Roof, Finishing & MEP (Amber · 20% wt · HC4) — Waterproofing, Epoxy, HVAC, Covers
          </text>
          <text x="0" y="74" className="cursor-pointer" onClick={() => onSpotlightCivilStep?.("C3")}>
            ■ C3 Superstructure & Framing (Red · 25% wt · HC3) — RCC Columns, Walls, Chimneys, Trays
          </text>
          <text x="0" y="94" className="cursor-pointer" onClick={() => onSpotlightCivilStep?.("C2")}>
            ▬ C2 Substructure, Raft & Plinth (Blue · 20% wt · HC2) — Footings, Plinth Beam, Oil Pit
          </text>
          <text x="0" y="114" className="cursor-pointer" onClick={() => onSpotlightCivilStep?.("C1")}>
            ▬ C1 Site Prep, Excavation & PCC (Green · 15% wt · HC1) — AFC Drawing, Pit Excavation, PCC
          </text>
        </g>

        {/* Right: Mini Preview of Other Civil Pictorial Archetypes */}
        <g transform="translate(690, 12)">
          <rect x="0" y="0" width="215" height="125" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="107" y="16" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0F172A">
            All 9 Civil Pictorial Archetypes Supported
          </text>
          <g fontSize="8" fontWeight="600" fill="#334155">
            <text x="12" y="34">1. Control Room / GIS / Admin Buildings</text>
            <text x="12" y="48">2. ICT / Reactor Raft, Track & Fire Wall</text>
            <text x="12" y="62">3. Switchyard Gantry & Equip Plinths</text>
            <text x="12" y="76">4. RCC Cable Trenches & Precast Covers</text>
            <text x="12" y="90">5. Concrete Roads, Culverts & Drains</text>
            <text x="12" y="104">6. Boundary Wall, Earth Mat & Fire Tank</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
