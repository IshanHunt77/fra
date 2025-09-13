export const fraStats = {
  totalMapped: "24,700",
  sqKmCovered: "125,000",
  communitiesSupported: "2,800+",
  accuracyRate: "94%",
  timeSaved: "85%",
  schemesIntegrated: "18+"
};

export const detectionFeatures = [
  {
    id: 1,
    icon: "🌾",
    title: "Agricultural Land",
    description: "AI-powered detection of agricultural fields, crop patterns, and farming zones from satellite imagery.",
    coverage: "85,000 hectares mapped"
  },
  {
    id: 2,
    icon: "🌳",
    title: "Forest Cover",
    description: "Automated forest classification, density mapping, and deforestation monitoring for FRA areas.",
    coverage: "95,000 hectares monitored"
  },
  {
    id: 3,
    icon: "💧",
    title: "Water Bodies",
    description: "Identification of rivers, ponds, wells, and water resources crucial for tribal communities.",
    coverage: "8,200+ water sources mapped"
  },
  {
    id: 4,
    icon: "🏠",
    title: "Homesteads",
    description: "Detection of settlements, individual homes, and community structures in FRA territories.",
    coverage: "45,000+ structures identified"
  }
];

export const benefitsData = [
  {
    icon: "⚡",
    title: "85% Faster Mapping",
    description: "Automated satellite analysis reduces mapping time from months to days."
  },
  {
    icon: "🎯",
    title: "94% Classification Accuracy",
    description: "Advanced ML models ensure precise land-use detection and categorization."
  },
  {
    icon: "🔗",
    title: "Integrated Data Layers",
    description: "Combines forest, water, infrastructure data with PM Gati Shakti alignment."
  },
  {
    icon: "📊",
    title: "Real-time Decision Support",
    description: "DSS engine provides instant scheme recommendations for policymakers."
  },
  {
    icon: "🛡️",
    title: "Transparent Governance",
    description: "Digital mapping ensures accountability in forest rights verification."
  },
  {
    icon: "🌍",
    title: "Scalable Coverage",
    description: "Maps large geographical regions impossible with manual surveys."
  }
];

export const useCases = [
  {
    title: "Government Officials",
    description: "District collectors and tribal welfare officers use the platform for policy planning, resource allocation, and FRA verification.",
    users: "750+ officials across 15 states"
  },
  {
    title: "Forest Departments",
    description: "Monitor forest cover, track deforestation, and manage Community Forest Resource Rights (CFR) effectively.",
    users: "320+ forest divisions"
  },
  {
    title: "Tribal Communities",
    description: "Access digital records of their forest rights, track scheme benefits, and participate in transparent governance.",
    users: "2,800+ communities"
  },
  {
    title: "Researchers & NGOs",
    description: "Analyze tribal development patterns, study forest conservation impact, and support advocacy efforts.",
    users: "85+ research institutions"
  }
];

export const sampleVillages = [
  // Madhya Pradesh
  {
    name: "Khairpur",
    state: "Madhya Pradesh",
    district: "Balaghat",
    fraPattas: 245,
    forestCover: "75%",
    lat: 21.8047,
    lng: 80.1847
  },
  {
    name: "Dindori",
    state: "Madhya Pradesh", 
    district: "Dindori",
    fraPattas: 312,
    forestCover: "82%",
    lat: 22.9436,
    lng: 81.0847
  },
  {
    name: "Mandla",
    state: "Madhya Pradesh",
    district: "Mandla", 
    fraPattas: 198,
    forestCover: "78%",
    lat: 22.5981,
    lng: 80.3714
  },
  
  // Chhattisgarh
  {
    name: "Bamhani",
    state: "Chhattisgarh", 
    district: "Kanker",
    fraPattas: 189,
    forestCover: "82%",
    lat: 20.2733,
    lng: 81.4920
  },
  {
    name: "Bastar",
    state: "Chhattisgarh",
    district: "Bastar",
    fraPattas: 278,
    forestCover: "86%",
    lat: 19.3158,
    lng: 81.9420
  },
  {
    name: "Kondagaon",
    state: "Chhattisgarh",
    district: "Kondagaon",
    fraPattas: 156,
    forestCover: "79%",
    lat: 19.5910,
    lng: 81.6618
  },
  
  // Odisha
  {
    name: "Nuapada",
    state: "Odisha",
    district: "Nuapada",
    fraPattas: 312,
    forestCover: "68%",
    lat: 20.8086,
    lng: 82.5408
  },
  {
    name: "Mayurbhanj",
    state: "Odisha",
    district: "Mayurbhanj",
    fraPattas: 234,
    forestCover: "71%",
    lat: 21.9283,
    lng: 86.7419
  },
  {
    name: "Koraput",
    state: "Odisha",
    district: "Koraput",
    fraPattas: 187,
    forestCover: "73%",
    lat: 18.8129,
    lng: 82.7120
  },
  
  // Jharkhand
  {
    name: "Lohardaga",
    state: "Jharkhand",
    district: "Lohardaga", 
    fraPattas: 156,
    forestCover: "71%",
    lat: 23.4327,
    lng: 84.6820
  },
  {
    name: "Khunti",
    state: "Jharkhand",
    district: "Khunti",
    fraPattas: 203,
    forestCover: "74%",
    lat: 23.0647,
    lng: 85.2761
  },
  {
    name: "Gumla",
    state: "Jharkhand",
    district: "Gumla",
    fraPattas: 174,
    forestCover: "69%",
    lat: 23.0436,
    lng: 84.5386
  },
  
  // Maharashtra
  {
    name: "Gadchiroli",
    state: "Maharashtra",
    district: "Gadchiroli",
    fraPattas: 289,
    forestCover: "77%",
    lat: 20.1809,
    lng: 80.0084
  },
  {
    name: "Chandrapur",
    state: "Maharashtra",
    district: "Chandrapur",
    fraPattas: 167,
    forestCover: "65%",
    lat: 19.9615,
    lng: 79.2961
  },
  
  // Rajasthan
  {
    name: "Dungarpur",
    state: "Rajasthan",
    district: "Dungarpur",
    fraPattas: 145,
    forestCover: "45%",
    lat: 23.8424,
    lng: 73.7138
  },
  {
    name: "Banswara",
    state: "Rajasthan",
    district: "Banswara",
    fraPattas: 178,
    forestCover: "52%",
    lat: 23.5506,
    lng: 74.4422
  },
  
  // Gujarat
  {
    name: "Dahod",
    state: "Gujarat",
    district: "Dahod",
    fraPattas: 134,
    forestCover: "38%",
    lat: 22.8342,
    lng: 74.2544
  },
  {
    name: "Valsad",
    state: "Gujarat",
    district: "Valsad",
    fraPattas: 112,
    forestCover: "42%",
    lat: 20.5992,
    lng: 72.9342
  },
  
  // Andhra Pradesh
  {
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    district: "Visakhapatnam",
    fraPattas: 198,
    forestCover: "55%",
    lat: 17.6868,
    lng: 83.2185
  },
  {
    name: "East Godavari",
    state: "Andhra Pradesh",
    district: "East Godavari",
    fraPattas: 165,
    forestCover: "48%",
    lat: 17.2403,
    lng: 81.7880
  }
];

export const mapLayers = [
  {
    id: "agricultural",
    name: "Agricultural Land",
    color: "#4caf50",
    active: true
  },
  {
    id: "forest",
    name: "Forest Cover", 
    color: "#2e7d32",
    active: true
  },
  {
    id: "water",
    name: "Water Bodies",
    color: "#1565c0",
    active: false
  },
  {
    id: "settlements",
    name: "Homesteads",
    color: "#f57c00",
    active: false
  }
];

export const problemSolutionData = {
  problems: [
    {
      icon: "📋",
      title: "Scattered Legacy Records",
      description: "FRA claims and pattas stored in non-digitized, fragmented formats across offices."
    },
    {
      icon: "⏱️",
      title: "Time-Intensive Manual Surveys",
      description: "Field surveys take months to complete and cover limited geographical areas."
    },
    {
      icon: "❌",
      title: "No Centralized Visualization",
      description: "Missing FRA Atlas and integrated view of forest rights across regions."
    },
    {
      icon: "🔍",
      title: "Limited Verification Methods",
      description: "Difficult to verify claims and track actual forest resource utilization."
    }
  ],
  solutions: [
    {
      icon: "🤖",
      title: "AI-Powered Digitization",
      description: "Automated extraction and standardization of legacy FRA documents using NER."
    },
    {
      icon: "🛰️",
      title: "Satellite-Based Mapping",
      description: "Real-time asset detection covering thousands of hectares in days, not months."
    },
    {
      icon: "🗺️",
      title: "Interactive FRA Atlas",
      description: "Comprehensive WebGIS portal with integrated spatial and socio-economic data."
    },
    {
      icon: "⚙️",
      title: "Decision Support System",
      description: "Rule-based DSS for scheme layering and targeted development interventions."
    }
  ]
};

export const priorityDistricts = [
  { district: 'Bastar', state: 'Chhattisgarh', score: 94, pending: 278, priority: 'High' },
  { district: 'Dindori', state: 'Madhya Pradesh', score: 91, pending: 312, priority: 'High' },
  { district: 'Mayurbhanj', state: 'Odisha', score: 88, pending: 234, priority: 'High' },
  { district: 'Gadchiroli', state: 'Maharashtra', score: 85, pending: 289, priority: 'Medium' },
  { district: 'Khunti', state: 'Jharkhand', score: 82, pending: 203, priority: 'Medium' },
  { district: 'Dungarpur', state: 'Rajasthan', score: 79, pending: 145, priority: 'Medium' },
  { district: 'Dahod', state: 'Gujarat', score: 76, pending: 134, priority: 'Low' },
  { district: 'Visakhapatnam', state: 'Andhra Pradesh', score: 73, pending: 198, priority: 'Low' }
];

export const stateWiseData = {
  'Madhya Pradesh': { villages: 3, totalPattas: 755, avgForestCover: '78.3%', status: 'Active' },
  'Chhattisgarh': { villages: 3, totalPattas: 623, avgForestCover: '82.3%', status: 'Active' },
  'Odisha': { villages: 3, totalPattas: 733, avgForestCover: '70.7%', status: 'Active' },
  'Jharkhand': { villages: 3, totalPattas: 533, avgForestCover: '71.3%', status: 'Active' },
  'Maharashtra': { villages: 2, totalPattas: 456, avgForestCover: '71.0%', status: 'Active' },
  'Rajasthan': { villages: 2, totalPattas: 323, avgForestCover: '48.5%', status: 'Pilot' },
  'Gujarat': { villages: 2, totalPattas: 246, avgForestCover: '40.0%', status: 'Pilot' },
  'Andhra Pradesh': { villages: 2, totalPattas: 363, avgForestCover: '51.5%', status: 'Pilot' }
};