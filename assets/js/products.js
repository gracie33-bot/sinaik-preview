/* Sin Aik Hardware — product catalogue data (English + Simplified Chinese).
   Source of truth: SA Product Specs.xlsx in the project folder.
   Photos live in assets/img/ (listed without .jpg). `shape` picks the 3D icon and measuring diagram. */

window.SA_CATEGORIES = [
  { id: 'plate', en: 'Plates', zh: '钢板' },
  { id: 'bar', en: 'Bars & Sections', zh: '钢条与型钢' },
  { id: 'pipe', en: 'Pipes & Tubes', zh: '钢管' }
];

const BLACK = { en: 'Black face', zh: '黑皮' };
const BRIGHT = { en: 'Bright face', zh: '光亮面' };
const HOT = { en: 'Hot rolled', zh: '热轧' };
const MS = { en: 'Mild steel', zh: '软钢' };
const ERW = { en: 'Electric Resistance Welded (ERW)', zh: '电阻焊（ERW）' };
const THICK = { en: 'Thickness', zh: '厚度' };
const DIA = { en: 'Diameter', zh: '直径' };

window.SA_PRODUCTS = [
  /* ---------------- PLATES ---------------- */
  {
    slug: 'mild-steel-plate', cat: 'plate', shape: 'plate', images: ['mild-steel-plate'],
    name: { en: 'Mild Steel Plate', zh: '软钢板' },
    alt: { en: 'Low carbon steel, cold and hot rolled', zh: '低碳钢，冷轧与热轧' },
    tag: { en: 'S275JR · S355', zh: 'S275JR · S355' },
    intro: { en: 'Mild steel plate, cold rolled or hot rolled, in grades S275JR and S355. Every plate can be cut to the size you need.', zh: '软钢板，冷轧或热轧，牌号 S275JR 与 S355。每块钢板都可按您需要的尺寸切割。' },
    variants: [
      { grade: 'S275JR (EN 10025-2)', tech: { en: 'Cold rolled', zh: '冷轧' }, surface: { en: 'Bright, smooth face', zh: '光亮平滑面' }, size: '0.5mm – 1.2mm' },
      { grade: 'S275JR (EN 10025-2)', tech: HOT, surface: BLACK, size: '1.2mm – 200mm' },
      { grade: 'S355 (EN 10025-2)', tech: HOT, surface: BLACK, size: '1.2mm – 200mm' }
    ],
    sizeLabel: THICK,
    desc: {
      en: [
        'Cold-rolled S275JR plates are processed at room temperature after hot rolling, giving better dimensional accuracy, a smoother surface and improved mechanical properties. They suit precision fabrication, bending and jobs that need a clean finish.',
        'Hot-rolled S275JR plates are processed above 1000°C, making them easy to shape, cut and weld. Known for good strength, toughness and workability, they are the everyday choice for structural, industrial and fabrication work.',
        'Hot-rolled S355 plates are high-strength, low-alloy structural plates with higher yield strength, better toughness and greater resistance to impact and fatigue than S235/S275, built for heavy-duty structures.'
      ],
      zh: [
        '冷轧 S275JR 钢板在热轧后于常温下再加工，尺寸精度更高、表面更平滑、机械性能更好，适合精密加工、折弯及需要洁净表面的用途。',
        '热轧 S275JR 钢板在 1000°C 以上加工，易于成形、切割与焊接，强度、韧性与加工性良好，是结构、工业与加工制造的常用之选。',
        '热轧 S355 钢板为高强度低合金结构钢，与 S235/S275 相比屈服强度更高、韧性更好、抗冲击与抗疲劳性能更强，适用于重型结构。'
      ]
    },
    apps: {
      en: 'Precision components, automotive parts, appliances, metal furniture, structural beams, brackets, road plates, bridges, buildings, columns, heavy-load bearing structures, machinery parts, platforms, frames, flanges, washers, rail parts, bending, stamping',
      zh: '精密零件、汽车零件、家电、金属家具、结构梁、支架、路面钢板、桥梁、建筑、立柱、重载结构、机械零件、平台、框架、法兰、垫片、铁路零件、折弯、冲压'
    }
  },
  {
    slug: 'chequered-plate', cat: 'plate', shape: 'chequer', images: ['checkered-plate'],
    name: { en: 'Chequered Plate', zh: '花纹钢板' },
    alt: { en: 'Floor, tread or diamond plate', zh: '防滑板／菱形板' },
    tag: { en: 'Mild Steel', zh: '软钢' },
    grade: MS, tech: HOT, surface: BLACK, size: '2mm – 72mm', sizeLabel: THICK,
    desc: {
      en: ['Chequered plate, also called floor, tread or diamond plate, is a mild steel plate with a raised diamond pattern on its surface. The texture gives extra grip and slip resistance for floors, steps and high-traffic areas. It is often galvanised or painted for outdoor or humid environments.'],
      zh: ['花纹钢板（又称防滑板、踏板或菱形板）是表面带凸起菱形花纹的软钢板，具备额外的抓地力与防滑性能，适用于地板、楼梯及人流密集区域。户外或潮湿环境中常镀锌或喷漆以加强防锈。']
    },
    apps: {
      en: 'Truck beds, staircases, walkways, loading docks, construction sites, trailers, heavy-duty platforms, scaffolding, bridges',
      zh: '货车车斗、楼梯、走道、装卸平台、工地、拖车、重型平台、脚手架、桥梁'
    }
  },
  {
    slug: 'stainless-steel-plate', cat: 'plate', shape: 'sheet', images: ['stainless-steel-plate'],
    name: { en: 'Stainless Steel Plate', zh: '不锈钢板' },
    alt: { en: 'SS304', zh: 'SS304' },
    tag: { en: 'SS304', zh: 'SS304' },
    grade: { en: 'Austenitic 304 / SS304', zh: '奥氏体 304 / SS304' },
    tech: { en: 'Hot rolled / cold rolled', zh: '热轧 / 冷轧' },
    surface: { en: '1B (mill finish) & 2B (bright annealed)', zh: '1B（轧制面）及 2B（光亮退火面）' },
    size: '0.9mm – 16mm', sizeLabel: THICK,
    desc: {
      en: ['Grade 304 is the most widely used stainless steel, known for excellent corrosion resistance, durability and ease of fabrication. It resists rust and oxidation far better than mild steel while keeping good mechanical properties.'],
      zh: ['304 是最常用的不锈钢牌号，耐腐蚀性优异、经久耐用且易于加工，抗锈蚀与抗氧化能力远胜软钢，同时保持良好的机械性能。']
    },
    apps: {
      en: 'Food processing equipment, kitchen sinks, countertops, tanks, facades, storage vessels, cladding, handrails, outdoor installations, cookware',
      zh: '食品加工设备、厨房水槽、台面、储罐、外墙、储存容器、包覆板、扶手、户外装置、炊具'
    }
  },

  /* ---------------- BARS & SECTIONS ---------------- */
  {
    slug: 'round-bar', cat: 'bar', shape: 'round', images: ['round-bar', 'polished-shaft'],
    imageLabels: [{ en: 'Black · 709 Alloy · EN', zh: '黑皮 · 709 合金 · EN' }, { en: 'Polished', zh: '光亮' }],
    name: { en: 'Round Bar', zh: '圆钢' },
    alt: { en: 'Black, polished, 709 alloy and EN medium carbon', zh: '黑皮、光亮、709 合金与 EN 中碳' },
    tag: { en: 'S20C · 4140 · S45C', zh: 'S20C · 4140 · S45C' },
    sizeLabel: DIA,
    desc: {
      en: ['Solid round bar in four types, from rough black bar for general fabrication to bright polished bar and heat-treatable grades for machined parts. Every type can be cut to the length you need.'],
      zh: ['实心圆钢共四种类型，从适合一般加工的黑皮圆钢，到用于机加工零件的光亮圆钢与可热处理牌号。每种都可按您需要的长度切割。']
    },
    types: [
      {
        img: 'round-bar', name: { en: 'Black Round Bar', zh: '黑皮圆钢' }, grade: 'S20C', tech: HOT, surface: BLACK, size: '12mm – 200mm (±5mm)',
        desc: { en: 'Rough, unpolished surface from hot rolling, with slight variations in diameter. Best where surface finish is not a priority and the bar will be machined, welded or coated afterwards.', zh: '因热轧而表面粗糙未抛光，直径可能略有差异。适用于对表面要求不高、之后会再加工、焊接或涂装的用途。' },
        apps: { en: 'Automotive spare parts, rods, conveyor rollers, support bars, machined parts, welded assemblies, brackets', zh: '汽车配件、杆件、输送滚筒、支撑杆、机加工件、焊接组件、支架' }
      },
      {
        img: 'polished-shaft', name: { en: 'Polished Round Bar', zh: '光亮圆钢' }, grade: 'Mild steel', tech: { en: 'Cold drawn, polished', zh: '冷拔、抛光' }, surface: BRIGHT, size: '7.93mm (5/16") – 139.7mm (5½")',
        desc: { en: 'A precision bar with a smooth, bright finish from cold drawing and polishing. Without mill scale it resists corrosion better than black bar, and suits jobs needing high accuracy and smooth running.', zh: '经冷拔与抛光的精密圆钢，表面光滑明亮。无氧化皮，耐腐蚀性优于黑皮圆钢，适用于要求精度高、运转顺畅的场合。' },
        apps: { en: 'Automotive spare parts, steering components, suspension parts, linear motion shafts, rotary shafts', zh: '汽车配件、转向零件、悬挂零件、直线运动轴、旋转轴' }
      },
      {
        img: 'round-bar', name: { en: '709 Alloy Steel Round Bar', zh: '709 合金钢圆钢' }, grade: 'AISI 4140', tech: HOT, surface: BLACK, size: '16mm – 40mm',
        desc: { en: 'High strength, toughness and wear resistance, with good machinability and weldability (preheat before welding to prevent cracking). For heavy-duty machinery and parts facing stress, shock and wear.', zh: '强度高、韧性好、耐磨，切削与焊接性能良好（焊接前建议预热以防开裂），适用于承受应力、冲击与磨损的重型机械与零件。' },
        apps: { en: 'Hydraulic shafts, motor shafts, pump shafts, spindles, gears, sprockets, conveyor rollers', zh: '液压轴、电机轴、泵轴、主轴、齿轮、链轮、输送滚筒' }
      },
      {
        img: 'round-bar', name: { en: 'EN Medium Carbon Round Bar', zh: 'EN 中碳钢圆钢' }, grade: 'S45C / AISI 1045', tech: HOT, surface: BLACK, size: '16mm – 160mm (±5mm)',
        desc: { en: 'Good strength, toughness and wear resistance for automotive, general engineering and machinery. It can be hardened and tempered to raise hardness for high-load, wear-resistant parts.', zh: '强度、韧性与耐磨性良好，适用于汽车、一般工程及机械，可经淬火回火提高硬度，用于高负载耐磨零件。' },
        apps: { en: 'Gears, axles, sprockets, automotive spare parts, crankshafts, propeller shafts, hydraulic shafts, conveyor rollers, bolts, machine parts', zh: '齿轮、车轴、链轮、汽车配件、曲轴、传动轴、液压轴、输送滚筒、螺栓、机械零件' }
      }
    ]
  },
  {
    slug: 'angle-bar', cat: 'bar', shape: 'angle', images: ['angle-bar'],
    name: { en: 'Angle Bar', zh: '角钢' },
    alt: { en: 'L bar, equal and unequal angle', zh: 'L 型钢，等边与不等边' },
    tag: { en: 'Mild Steel', zh: '软钢' },
    grade: MS, tech: HOT, surface: BLACK,
    desc: {
      en: ['Steel bar with an L-shaped cross-section, commonly S235 or S275 mild steel, offering good strength, weldability and machinability. Its 90° shape provides reinforcement, support and framing. Available as equal angle (both legs the same length) or unequal angle (one leg longer, for specific load requirements).'],
      zh: ['截面呈 L 形的钢材，常用 S235 或 S275 软钢，强度、焊接性与加工性良好，90° 的形状提供加固、支撑与框架作用。有等边角钢（两边等长）与不等边角钢（一边较长，满足特定承载需求）。']
    },
    apps: {
      en: 'Frames, bridges, towers, warehouse & factory structures, brackets, racks, shelving, conveyor supports, fencing, gates, handrails, DIY metalwork',
      zh: '框架、桥梁、铁塔、仓库与厂房结构、支架、货架、层架、输送机支架、围栏、大门、扶手、DIY 金属制品'
    }
  },
  {
    slug: 'flat-bar', cat: 'bar', shape: 'flat', images: ['flat-bar'],
    name: { en: 'Flat Bar', zh: '扁钢' },
    alt: { en: 'Mild steel flat', zh: '软钢扁条' },
    tag: { en: 'Mild Steel', zh: '软钢' },
    grade: MS, tech: HOT, surface: BLACK,
    desc: {
      en: ['A rectangular mild steel bar with a flat cross-section. Good strength, a versatile shape and easy welding and machining make it a staple for fabrication, engineering and structural work. Can be cut, drilled, bent or welded to suit.'],
      zh: ['截面为扁平矩形的软钢条，强度良好、形状多用、易焊接与加工，是加工制造、工程与结构工作的常用材料，可切割、钻孔、折弯或焊接。']
    },
    apps: {
      en: 'Frames, structural supports, walkway grating, drain grating, brackets, braces, DIY metalwork',
      zh: '框架、结构支撑、走道格栅、排水格栅、支架、斜撑、DIY 金属制品'
    }
  },
  {
    slug: 'square-bar', cat: 'bar', shape: 'square', images: ['square-bar'],
    name: { en: 'Square Bar', zh: '方钢' },
    alt: { en: 'Solid square', zh: '实心方钢' },
    tag: { en: 'Mild Steel', zh: '软钢' },
    grade: MS, tech: HOT, surface: BLACK,
    desc: {
      en: ['Hot-rolled mild steel bar with a square cross-section. Good strength, weldability and machinability for structural and engineering work, and easy to cut, drill, weld or machine, making it a versatile choice for fabrication, machinery, construction and manufacturing.'],
      zh: ['截面为正方形的热轧软钢条，强度、焊接性与加工性良好，易于切割、钻孔、焊接或机加工，是加工、机械、建筑与制造业的多用途选择。']
    },
    apps: {
      en: 'Frames, brackets, fencing, gates, handrails, welding work, shafts',
      zh: '框架、支架、围栏、大门、扶手、焊接件、轴'
    }
  },
  {
    slug: 'hex-bar', cat: 'bar', shape: 'hex', images: ['hexagon-bar'],
    name: { en: 'Hexagon Bar', zh: '六角钢' },
    alt: { en: 'Hex bar', zh: '六角棒' },
    tag: { en: 'Mild Steel', zh: '软钢' },
    grade: MS, tech: HOT, surface: BLACK,
    desc: {
      en: ['A solid steel bar with a six-sided cross-section, typically made from mild steel (S235/S275) or carbon steel (S45C), offering good machinability, weldability and strength. Common in engineering, manufacturing and machining, especially where high precision and a uniform shape are needed.'],
      zh: ['截面为六边形的实心钢棒，一般采用软钢（S235/S275）或碳钢（S45C），切削性、焊接性与强度良好，常用于工程、制造与机加工，特别适合需要高精度与统一外形的场合。']
    },
    apps: {
      en: 'Bolts, nuts, shafts, gears, metalwork, support rods, braces, automotive parts, frameworks',
      zh: '螺栓、螺母、轴、齿轮、金属制品、支撑杆、斜撑、汽车零件、框架'
    }
  },
  {
    slug: 'rebar', cat: 'bar', shape: 'rebar', images: ['rebar'],
    name: { en: 'Rebar', zh: '螺纹钢' },
    alt: { en: 'Reinforcing bar', zh: '钢筋' },
    tag: { en: 'Ribbed', zh: '带肋' },
    tech: HOT, surface: { en: 'Black face, ribbed', zh: '黑皮、带肋' },
    desc: {
      en: ['A ribbed steel bar used to reinforce concrete. Concrete is strong in compression but weak in tension; rebar supplies the tensile strength, and its ribbed surface improves the bond with the concrete.'],
      zh: ['用于加强混凝土的带肋钢筋。混凝土抗压强但抗拉弱，钢筋提供抗拉强度，其带肋表面可增强与混凝土的粘结。']
    },
    apps: {
      en: 'Bridges, tunnels, wall foundations, dams, power plants, buildings, roads, railways, flooring, pavements, metalwork',
      zh: '桥梁、隧道、墙基、水坝、发电厂、建筑、道路、铁路、地坪、路面、金属制品'
    }
  },

  {
    slug: 'channel-bar', cat: 'bar', shape: 'channel', images: ['c-channel', 'u-channel'],
    name: { en: 'Channel', zh: '槽钢' },
    alt: { en: 'C channel and U channel', zh: 'C 型与 U 型槽钢' },
    tag: { en: 'Mild Steel', zh: '软钢' },
    grade: MS, tech: HOT, surface: BLACK,
    desc: {
      en: ['Channel bar (often called U channel or C channel) is a steel section with a C-shaped cross-section, commonly S235 or S275 mild steel, with good strength, rigidity and weldability. Its shape is ideal for structural support and load-bearing work in construction, framing and machinery. Available in a range of sizes and thicknesses.'],
      zh: ['槽钢（常称 U 型或 C 型槽钢）为截面呈 C 形的型钢，常用 S235 或 S275 软钢，强度、刚性与焊接性良好，适合建筑、框架及机械中的结构支撑与承重用途，有多种尺寸与厚度可选。']
    },
    apps: {
      en: 'Frames, roofing structures, bridges, towers, heavy equipment, conveyor supports, shelving, racks, warehouse & factory structures, custom fabrication',
      zh: '框架、屋顶结构、桥梁、铁塔、重型设备、输送机支架、层架、货架、仓库与厂房结构、定制加工'
    }
  },
  {
    slug: 'beam', cat: 'bar', shape: 'beam', images: ['i-beam', 'h-beam'],
    name: { en: 'Beam', zh: '钢梁' },
    short: { en: 'Beam', zh: '钢梁' },
    alt: { en: 'Universal beam and column', zh: '通用梁与柱' },
    tag: { en: 'UB · UC', zh: 'UB · UC' },
    grade: MS, tech: HOT, surface: BLACK,
    desc: {
      en: ['Structural steel sections designed to carry heavy loads with excellent stability. The I-beam (Universal Beam, UB) is shaped like a capital "I" with narrower flanges; the H-beam (Universal Column, UC) has wider flanges for better load distribution.'],
      zh: ['用于承受重载、稳定性极佳的结构型钢。工字钢（通用梁 UB）形如大写字母 "I"，翼缘较窄；H 型钢（通用柱 UC）翼缘较宽，载荷分布更佳。']
    },
    apps: {
      en: 'Warehouse & factory structures, heavy equipment, frameworks, bridges, highways, roof trusses, mezzanine floors, chassis reinforcement',
      zh: '仓库与厂房结构、重型设备、框架、桥梁、高速公路、屋架、夹层楼板、底盘加固'
    }
  },

  /* ---------------- PIPES & TUBES ---------------- */
  {
    slug: 'mild-steel-pipe', cat: 'pipe', shape: 'pipe', images: ['api'],
    name: { en: 'Mild Steel Pipe', zh: '软钢管' },
    alt: { en: 'Black welded pipe / round tube', zh: '黑焊管／圆管' },
    tag: { en: 'ERW', zh: 'ERW' },
    grade: MS, tech: { en: 'Electric Resistance Welding (ERW) / hot rolled', zh: '电阻焊（ERW）/ 热轧' }, surface: BLACK,
    desc: {
      en: ['Carbon steel pipe formed from steel strip and welded along a longitudinal seam (ERW), keeping its natural black mill finish. Typically thin-walled (up to 12mm wall thickness) with tolerances of about ±0.5mm on outside diameter and wall thickness, a cost-effective choice for structural, fabrication and low-pressure work where high precision isn\'t critical.'],
      zh: ['由钢带成形并沿纵缝电阻焊（ERW）制成的碳钢管，保留天然黑色轧制表面。壁厚一般较薄（最厚 12mm），外径与壁厚公差约 ±0.5mm，是对精度要求不高的结构、加工与低压用途的经济之选。']
    },
    apps: {
      en: 'Scaffolding, fencing, frameworks, handrails, conveyor rollers, automotive parts, furniture',
      zh: '脚手架、围栏、框架、扶手、输送滚筒、汽车零件、家具'
    }
  },
  {
    slug: 'api-pipe', cat: 'pipe', shape: 'pipe', images: ['api'],
    name: { en: 'API Pipe', zh: 'API 钢管' },
    alt: { en: 'API 5L line pipe', zh: 'API 5L 管线管' },
    tag: { en: 'API 5L', zh: 'API 5L' },
    grade: { en: 'API 5L', zh: 'API 5L' },
    tech: HOT, surface: BLACK,
    desc: {
      en: ['Steel pipe manufactured to API (American Petroleum Institute) standards for demanding work where mechanical strength, consistency and safety are critical, such as oil and gas lines, industrial pipelines and structures that need certified quality.'],
      zh: ['按 API（美国石油学会）标准制造，适用于对机械强度、一致性与安全性要求严格的场合，如油气管线、工业管道及需要认证品质的结构。']
    },
    apps: {
      en: 'Oil pipelines, gas pipelines, structural applications, water systems, rigs, piling',
      zh: '石油管线、天然气管线、结构用途、供水系统、钻井平台、打桩'
    }
  },
  {
    slug: 'hollow-bar', cat: 'pipe', shape: 'hollow', images: ['hollow-bar'],
    name: { en: 'Hollow Bar', zh: '空心棒' },
    alt: { en: 'Hollow bar', zh: '空心棒' },
    tag: { en: 'STKM 13A', zh: 'STKM 13A' },
    grade: { en: 'STKM 13A', zh: 'STKM 13A' }, tech: HOT, surface: BLACK,
    desc: {
      en: ['Made by piercing a solid round billet and rolling it into a uniform tube with no weld seam. Hollow bars handle pressure, machining and heavy loads better than welded pipe, and come in thick walls, many over 20mm. Good formability, weldability and machinability.'],
      zh: ['由实心圆坯穿孔后轧制成均匀无焊缝的管材。空心棒在承压、机加工与重载方面优于焊管，壁厚可选范围大，许多超过 20mm，成形、焊接与切削性能良好。']
    },
    apps: {
      en: 'Automotive parts, structural supports, tooling, frames, CNC machining, engineering fabrications, hydraulic systems, spacers, jack & lift systems, rollers',
      zh: '汽车零件、结构支撑、工装、框架、CNC 加工、工程加工件、液压系统、垫圈、千斤顶与升降系统、滚筒'
    }
  },
  {
    slug: 'shs', cat: 'pipe', shape: 'shs', images: ['shs'],
    name: { en: 'Square Tube (SHS)', zh: '方管（SHS）' },
    alt: { en: 'Square hollow section', zh: '方形空心型材' },
    tag: { en: 'ERW', zh: 'ERW' },
    grade: MS, tech: ERW, surface: BLACK,
    desc: {
      en: ['Structural steel tube with a square cross-section, welded by ERW, valued for strength, durability and uniform shape. Supplied in a black mill-scale finish (not galvanised), suited to indoor, structural and general fabrication work.'],
      zh: ['截面为正方形的 ERW 结构钢管，强度高、耐用且外形规整。黑色轧制表面（未镀锌），适用于室内、结构及一般加工用途。']
    },
    apps: {
      en: 'Frames, columns, trusses, support structures, shelving, furniture, conveyor systems, handrails, fencing',
      zh: '框架、立柱、桁架、支撑结构、层架、家具、输送系统、扶手、围栏'
    }
  },
  {
    slug: 'rhs', cat: 'pipe', shape: 'rhs', images: ['rhs'],
    name: { en: 'Rectangular Tube (RHS)', zh: '矩形管（RHS）' },
    alt: { en: 'Rectangular hollow section', zh: '矩形空心型材' },
    tag: { en: 'ERW', zh: 'ERW' },
    grade: MS, tech: ERW, surface: BLACK,
    desc: {
      en: ['Structural steel tube with a rectangular cross-section, welded by ERW, offering high strength, durability and load-bearing capacity. Supplied in a black mill-scale finish (not galvanised), suited to indoor, structural and general fabrication work.'],
      zh: ['截面为矩形的 ERW 结构钢管，强度高、耐用、承载能力强。黑色轧制表面（未镀锌），适用于室内、结构及一般加工用途。']
    },
    apps: {
      en: 'Frameworks, columns, trusses, furniture, shelving units, structural supports, handrails, conveyor systems, display racks',
      zh: '框架、立柱、桁架、家具、层架、结构支撑、扶手、输送系统、展示架'
    }
  }
];

/* ======================================================================
   3D steel drawings
   Each shape is a 2D cross-section (u right, v down) extruded along E (up-right).
   saIcon(shape)        -> shaded steel icon (cards, shape strip)
   saMeasure(shape, t)  -> light line drawing with dimension arrows ("how to measure")
   ====================================================================== */
(function () {
  const ring = (n, r) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const ribbed = (n, r1, r2) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, r = i % 4 < 2 ? r1 : r2;
    return [r * Math.cos(a), r * Math.sin(a)];
  });

  /* Profiles and what to measure on each. a/b = profile points; off = px offset of the
     dimension line; side = px offset of the label from the line's middle. len = where the
     length arrow starts. */
  const D = (a, b, label, side, extra) => Object.assign({ a, b, label, side }, extra || {});
  const SH = {
    round: { outer: ring(48, 20), round: true, len: [0, -20],
      dims: [D([0, -20], [0, 20], 'dim.d', [-94, 0], { anchor: 'end' })] },
    polished: { outer: ring(48, 20), round: true, polished: true, len: [0, -20],
      dims: [D([0, -20], [0, 20], 'dim.d', [-94, 0], { anchor: 'end' })] },
    rebar: { outer: ribbed(48, 18, 19.5), round: true, ribs: true, len: [0, -19.5],
      dims: [D([0, -19.5], [0, 19.5], 'dim.d', [-92, 0], { anchor: 'end' })] },
    pipe: { outer: ring(48, 20), holes: [ring(48, 15.5)], round: true, len: [0, -20],
      dims: [D([-20, 0], [20, 0], 'dim.od', [0, 20], { off: [0, 104] }),
             D([15.5, 0], [20, 0], 'dim.wt', [26, -22], { anchor: 'start' })] },
    hollow: { outer: ring(48, 20), holes: [ring(48, 9)], round: true, len: [0, -20],
      dims: [D([-20, 0], [20, 0], 'dim.od', [0, 20], { off: [0, 104] }),
             D([-9, 0], [9, 0], 'dim.id', [0, -14])] },
    square: { outer: rect(36, 36), len: [-18, -18],
      dims: [D([-18, 18], [18, 18], 'dim.side', [0, 20], { off: [0, 26] })] },
    flat: { outer: rect(46, 10), len: [-23, -5],
      dims: [D([-23, 5], [23, 5], 'dim.w', [0, 20], { off: [0, 26] }),
             D([-23, -5], [-23, 5], 'dim.t', [-12, 0], { off: [-26, 0], anchor: 'end' })] },
    hex: { outer: ring(6, 21), len: [-10.5, -18.19],
      dims: [D([0, -18.19], [0, 18.19], 'dim.af', [-98, 0], { anchor: 'end' })] },
    angle: { outer: [[-20, -20], [-13, -20], [-13, 13], [20, 13], [20, 20], [-20, 20]], len: [-20, -20],
      dims: [D([-20, -20], [-20, 20], 'dim.a', [-12, 0], { off: [-26, 0], anchor: 'end' }),
             D([-20, 20], [20, 20], 'dim.b', [0, 20], { off: [0, 26] }),
             D([20, 13], [20, 20], 'dim.t', [12, 0], { off: [24, 0], anchor: 'start' })] },
    channel: { outer: [[-12, -22], [12, -22], [12, -16], [-6, -16], [-6, 16], [12, 16], [12, 22], [-12, 22]], len: [-12, -22],
      dims: [D([-12, -22], [-12, 22], 'dim.h', [-12, 0], { off: [-26, 0], anchor: 'end' }),
             D([-12, 22], [12, 22], 'dim.fw', [0, 20], { off: [0, 26] }),
             D([12, 16], [12, 22], 'dim.t', [12, 0], { off: [24, 0], anchor: 'start' })] },
    beam: { outer: [[-16, -22], [16, -22], [16, -17], [2.5, -17], [2.5, 17], [16, 17], [16, 22], [-16, 22], [-16, 17], [-2.5, 17], [-2.5, -17], [-16, -17]], len: [-16, -22],
      dims: [D([-16, -22], [-16, 22], 'dim.h', [-12, 0], { off: [-26, 0], anchor: 'end' }),
             D([-16, 22], [16, 22], 'dim.fw', [0, 20], { off: [0, 26] })] },
    shs: { outer: rect(36, 36), holes: [rect(29, 29)], len: [-18, -18],
      dims: [D([-18, 18], [18, 18], 'dim.side', [0, 20], { off: [0, 26] }),
             D([14.5, 0], [18, 0], 'dim.wt', [26, -22], { anchor: 'start' })] },
    rhs: { outer: rect(46, 28), holes: [rect(39, 21)], len: [-23, -14],
      dims: [D([-23, 14], [23, 14], 'dim.w', [0, 20], { off: [0, 26] }),
             D([-23, -14], [-23, 14], 'dim.h', [-12, 0], { off: [-26, 0], anchor: 'end' }),
             D([19.5, 0], [23, 0], 'dim.wt', [26, -22], { anchor: 'start' })] },
    plate: { outer: rect(54, 6), slab: true, len: [-27, -3],
      dims: [D([-27, 3], [27, 3], 'dim.w', [0, 20], { off: [0, 26] }),
             D([-27, -3], [-27, 3], 'dim.t', [-12, 0], { off: [-26, 0], anchor: 'end' })] },
    sheet: { outer: rect(54, 3), slab: true, len: [-27, -1.5],
      dims: [D([-27, 1.5], [27, 1.5], 'dim.w', [0, 20], { off: [0, 26] }),
             D([-27, -1.5], [-27, 1.5], 'dim.t', [-12, 0], { off: [-26, 0], anchor: 'end' })] },
    chequer: { outer: rect(54, 5), slab: true, chequer: true, len: [-27, -2.5],
      dims: [D([-27, 2.5], [27, 2.5], 'dim.w', [0, 20], { off: [0, 26] }),
             D([-27, -2.5], [-27, 2.5], 'dim.t', [-12, 0], { off: [-26, 0], anchor: 'end' })] }
  };

  const area = (p) => p.reduce((s, [x, y], i) => { const [x2, y2] = p[(i + 1) % p.length]; return s + x * y2 - x2 * y; }, 0) / 2;
  const LIGHT = (() => { const l = [-0.35, -1], m = Math.hypot(...l); return [l[0] / m, l[1] / m]; })();
  const f = (n) => +n.toFixed(2);
  let clipId = 0;
  const pathOf = (pts) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z';

  /* Visible side faces of the extrusion, painted back to front. */
  function faces(s, E) {
    const out = [];
    const add = (poly, isHole) => {
      const sign = area(poly) > 0 ? 1 : -1;
      for (let i = 0; i < poly.length; i++) {
        const p = poly[i], q = poly[(i + 1) % poly.length];
        const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy) || 1;
        let n = [sign * dy / len, -sign * dx / len];
        if (isHole) n = [-n[0], -n[1]];
        if (n[0] * E[0] + n[1] * E[1] <= 1e-6) continue;
        const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        out.push({ p, q, n, hole: isHole, depth: mid[0] * E[0] + mid[1] * E[1], lit: Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1]) });
      }
    };
    (s.holes || []).forEach((h) => add(h, true));
    add(s.outer, false);
    out.sort((a, b) => (a.hole === b.hole ? a.depth - b.depth : a.hole ? -1 : 1));
    return out;
  }

  /* Visible arc of a ring (points whose outward normal faces E), in order. */
  function visibleArc(pts, E) {
    const vis = pts.map(([x, y]) => x * E[0] + y * E[1] > 0);
    const start = vis.findIndex((v, i) => v && !vis[(i - 1 + vis.length) % vis.length]);
    if (start < 0) return [];
    const arc = [];
    for (let i = 0; i < pts.length; i++) { const j = (start + i) % pts.length; if (!vis[j]) break; arc.push(pts[j]); }
    return arc;
  }

  /* style 'icon' = shaded steel; 'red' = red line icon; 'line' = light drawing for measuring diagrams */
  function draw(s, style, k, E) {
    const P = ([x, y]) => [x * k, y * k];
    const Ek = [E[0] * k, E[1] * k];
    const fs = faces(s, E);
    const icon = style === 'icon', red = style === 'red';
    const base = icon ? (s.polished ? [190, 197, 203] : [138, 147, 155]) : [236, 238, 236];
    const shade = (lit, hole) => {
      if (red) return '#FFFFFF';
      const t = icon ? 0.45 + 0.55 * lit : 0.9 + 0.1 * lit;
      return `rgb(${base.map((c) => Math.round(Math.min(255, c * t * (hole ? 0.7 : 1)))).join(',')})`;
    };
    const ink = red ? '#D0000E' : icon ? '#454E55' : '#2A3036';
    const sw = red ? 2.2 : icon ? 0.9 : 1.5;
    let g = '', inner = '', innerLines = '';
    fs.forEach((fc) => {
      const a = P(fc.p), b = P(fc.q), c = shade(fc.lit, fc.hole);
      const quad = `<path d="${pathOf([a, b, [b[0] + Ek[0], b[1] + Ek[1]], [a[0] + Ek[0], a[1] + Ek[1]]])}" fill="${c}" stroke="${c}" stroke-width="0.6" stroke-linejoin="round"/>`;
      if (fc.hole) inner += quad; else g += quad;
    });
    /* outline: far ends of visible faces, plus long edges at sharp corners or round silhouettes */
    let lines = '';
    fs.forEach((fc) => {
      const a = P(fc.p), b = P(fc.q), seg = `M${f(a[0] + Ek[0])} ${f(a[1] + Ek[1])}L${f(b[0] + Ek[0])} ${f(b[1] + Ek[1])}`;
      if (fc.hole) innerLines += seg; else lines += seg;
    });
    /* red line icons: paint each visible face back to front with its own edges, so nearer
       faces hide the edges behind them (no see-through lines on beams and channels) */
    if (red && !s.round) {
      const sharp = (poly, v) => {
        const i = poly.indexOf(v), pr = poly[(i - 1 + poly.length) % poly.length], nx = poly[(i + 1) % poly.length];
        const d1 = [v[0] - pr[0], v[1] - pr[1]], d2 = [nx[0] - v[0], nx[1] - v[1]];
        return (d1[0] * d2[0] + d1[1] * d2[1]) / (Math.hypot(...d1) * Math.hypot(...d2)) <= 0.9;
      };
      let outerG = '', holeG = '';
      fs.forEach((fc) => {
        const poly = fc.hole ? s.holes.find((h) => h.includes(fc.p)) : s.outer;
        const a = P(fc.p), b = P(fc.q), a2 = [a[0] + Ek[0], a[1] + Ek[1]], b2 = [b[0] + Ek[0], b[1] + Ek[1]];
        let d = `M${f(a2[0])} ${f(a2[1])}L${f(b2[0])} ${f(b2[1])}`;
        if (sharp(poly, fc.p)) d += `M${f(a[0])} ${f(a[1])}L${f(a2[0])} ${f(a2[1])}`;
        if (sharp(poly, fc.q)) d += `M${f(b[0])} ${f(b[1])}L${f(b2[0])} ${f(b2[1])}`;
        const part = `<path d="${pathOf([a, b, b2, a2])}" fill="#FFFFFF"/><path d="${d}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>`;
        if (fc.hole) holeG += part; else outerG += part;
      });
      g = outerG;
      if (s.holes) {
        const id = 'h' + (++clipId);
        g += `<clipPath id="${id}"><path d="${s.holes.map((h) => pathOf(h.map(P))).join('')}"/></clipPath><g clip-path="url(#${id})">${holeG}</g>`;
      }
      lines = ''; innerLines = '';
    } else if (s.round) {
      const R = Math.max(...s.outer.map(([x, y]) => Math.hypot(x, y)));
      const el = Math.hypot(...E), nE = [-E[1] / el, E[0] / el];
      [1, -1].forEach((sg) => { const a = P([nE[0] * R * sg, nE[1] * R * sg]); lines += `M${f(a[0])} ${f(a[1])}l${f(Ek[0])} ${f(Ek[1])}`; });
    } else {
      [s.outer].concat(s.holes || []).forEach((poly, pi) => poly.forEach((v, i) => {
        const pr = poly[(i - 1 + poly.length) % poly.length], nx = poly[(i + 1) % poly.length];
        const d1 = [v[0] - pr[0], v[1] - pr[1]], d2 = [nx[0] - v[0], nx[1] - v[1]];
        const cos = (d1[0] * d2[0] + d1[1] * d2[1]) / (Math.hypot(...d1) * Math.hypot(...d2));
        if (cos > 0.9 || !fs.some((fc) => fc.p === v || fc.q === v)) return;
        const a = P(v), seg = `M${f(a[0])} ${f(a[1])}l${f(Ek[0])} ${f(Ek[1])}`;
        if (pi === 0) lines += seg; else innerLines += seg;
      }));
    }
    const redFaces = red && !s.round;
    if (!redFaces) g += `<path d="${lines}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
    /* inside of hollow sections: only visible through the opening, so clip to it */
    if (s.holes && !redFaces) {
      const id = 'h' + (++clipId);
      const holePath = s.holes.map((h) => pathOf(h.map(P))).join('');
      g += `<clipPath id="${id}"><path d="${holePath}"/></clipPath><g clip-path="url(#${id})">${inner}<path d="${innerLines}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/></g>`;
    }

    if (s.ribs) {
      const arc = visibleArc(ring(36, 19.5), E);
      let r = '';
      for (let t = 0.1; t < 0.97; t += 0.1) r += 'M' + arc.map(([x, y]) => P([x + E[0] * t, y + E[1] * t])).map(([x, y]) => `${f(x)} ${f(y)}`).join('L');
      g += `<path d="${r}" fill="none" stroke="${ink}" stroke-width="${red ? 1.6 : sw}" opacity="${red ? 1 : 0.7}"/>`;
    }
    if (s.polished && !red) {
      const a = P([-9, -17.8]);
      g += `<path d="M${f(a[0])} ${f(a[1])}l${f(Ek[0])} ${f(Ek[1])}" stroke="#fff" stroke-width="${2.4 * k}" stroke-linecap="round" opacity="0.85"/>`;
    }
    if (s.chequer) {
      const tl = s.outer[0], tr = s.outer[1], w = [tr[0] - tl[0], tr[1] - tl[1]];
      let d = '';
      for (let i = 1; i < 9; i++) for (let j = 1; j < 6; j++) {
        const c = [tl[0] + w[0] * i / 9 + E[0] * j / 6, tl[1] + w[1] * i / 9 + E[1] * j / 6];
        const sgn = (i + j) % 2 ? 1 : -1;
        const dir = [E[0] * 0.05 + sgn * w[0] * 0.025, E[1] * 0.05 + sgn * w[1] * 0.025];
        const p1 = P([c[0] - dir[0], c[1] - dir[1]]), p2 = P([c[0] + dir[0], c[1] + dir[1]]);
        d += `M${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}`;
      }
      g += `<path d="${d}" stroke="${red ? ink : icon ? '#D5DADE' : '#7A838A'}" stroke-width="${red ? 1.6 : icon ? 1.6 : 2.4}" stroke-linecap="round"/>`;
    }
    const front = pathOf(s.outer.map(P)) + (s.holes || []).map((h) => pathOf(h.map(P))).join('');
    g += `<path d="${front}" fill="${icon ? (s.polished ? '#E6E9EB' : '#C9CED2') : '#FFFFFF'}" fill-rule="evenodd" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
    return { g, P, Ek };
  }

  function box(pts, pad) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
    return `${f(x0)} ${f(y0)} ${f(Math.max(...xs) + pad - x0)} ${f(Math.max(...ys) + pad - y0)}`;
  }
  const outlinePts = (s, k, Ek) => s.outer.flatMap(([x, y]) => [[x * k, y * k], [x * k + Ek[0], y * k + Ek[1]]]);
  const shapeOf = (name) => SH[name] || SH.square;
  const iconE = (s) => (s.slab ? [44, -30] : [54, -32]);

  /* Product icons are red line drawings (owner's choice). Set window.SA_ICON_STYLE = 'icon'
     before this runs to get the older shaded-steel icons back. */
  window.saIcon = function (name) {
    const s = shapeOf(name), E = iconE(s);
    const { g, Ek } = draw(s, window.SA_ICON_STYLE === 'icon' ? 'icon' : 'red', 1, E);
    return `<svg class="sa-icon" viewBox="${box(outlinePts(s, 1, Ek), 3)}" aria-hidden="true" focusable="false">${g}</svg>`;
  };

  /* The measurements to send for a shape, as text keys, in quote order: flat pieces (plates, flat bar) as
     Thickness × Length × Width (owner's wording); everything else as the drawing's dimensions, then Length. */
  window.saMeasureKeys = function (name) {
    const keys = shapeOf(name).dims.map((dm) => dm.label);
    if (keys.includes('dim.t') && keys.includes('dim.w') && keys.length === 2) return ['dim.t', 'dim.l', 'dim.w'];
    return keys.concat('dim.l');
  };
  window.saMeasure = function (name, t) {
    const s = shapeOf(name), k = 4, E = s.slab ? [50, -34] : [62, -36];
    const { g, P, Ek } = draw(s, 'line', k, E);
    const pts = outlinePts(s, k, Ek);
    const red = '#D0000E';
    const label = (x, y, txt, anchor, rot) =>
      `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor || 'middle'}" dominant-baseline="middle"${rot ? ` transform="rotate(${f(rot)} ${f(x)} ${f(y)})"` : ''} class="m-label">${txt}</text>`;
    const ext = (from, to, o) => `<path d="M${f(from[0])} ${f(from[1])}L${f(to[0] + Math.sign(o[0]) * 6)} ${f(to[1] + Math.sign(o[1]) * 6)}" stroke="#8C959C" stroke-width="1" stroke-dasharray="3 3"/>`;
    const arrow = (A, B) => `<path d="M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}" stroke="${red}" stroke-width="2" marker-start="url(#m-arr)" marker-end="url(#m-arr)"/>`;
    let d = '';
    s.dims.forEach((dm) => {
      const a = P(dm.a), b = P(dm.b), o = dm.off || [0, 0];
      const A = [a[0] + o[0], a[1] + o[1]], B = [b[0] + o[0], b[1] + o[1]];
      if (dm.off) d += ext(a, A, o) + ext(b, B, o);
      d += arrow(A, B);
      const mx = (A[0] + B[0]) / 2 + dm.side[0], my = (A[1] + B[1]) / 2 + dm.side[1];
      if (dm.side[0] > 20) d += `<path d="M${f((A[0] + B[0]) / 2)} ${f((A[1] + B[1]) / 2)}L${f(mx - 4)} ${f(my + 4)}" stroke="${red}" stroke-width="1"/>`;
      d += label(mx, my, t(dm.label), dm.anchor);
      const w = t(dm.label).length * 8.5;
      pts.push(A, B, [dm.anchor === 'end' ? mx - w : dm.anchor === 'start' ? mx + w : mx - w / 2, my], [dm.anchor ? mx : mx + w / 2, my + 10]);
    });
    /* length along the bar */
    const L0 = P(s.len), LA = [L0[0], L0[1] - 26], LB = [LA[0] + Ek[0], LA[1] + Ek[1]];
    d += ext(L0, LA, [0, -1]) + ext([L0[0] + Ek[0], L0[1] + Ek[1]], LB, [0, -1]) + arrow(LA, LB);
    const ang = Math.atan2(Ek[1], Ek[0]) * 180 / Math.PI;
    const lm = [(LA[0] + LB[0]) / 2 - 8, (LA[1] + LB[1]) / 2 - 14];
    d += label(lm[0], lm[1], t('dim.l'), 'middle', ang);
    pts.push(LA, LB, [lm[0], lm[1] - 22]);
    const defs = `<defs><marker id="m-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9Z" fill="${red}"/></marker></defs>`;
    return `<svg class="sa-measure" viewBox="${box(pts, 20)}" role="img" aria-label="${t('measure.h')}">${defs}${g}${d}</svg>`;
  };
})();
