import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Sun,
  Moon,
  MapPin,
  Search,
  LogOut,
  LogIn,
  User,
  Users,
  Baby,
  HeartPulse,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Package,
  Phone,
  PhoneCall,
  ExternalLink,
  MessageSquare,
  Send,
  Sparkles,
  Flame,
  Droplets,
  ThermometerSun,
  Snowflake,
  CloudLightning,
  Mountain,
  Activity,
  Clock,
  CheckCircle2,
  BookOpen,
  RotateCcw,
  Edit3,
  Bell,
  BellRing,
  Radio,
  X,
  Volume2,
  VolumeX,
  ArrowRight,
  Home,
  Building2,
  Megaphone,
  Navigation,
  Cloud,
  CloudOff,
  Share2,
  Copy,
  Database,
  RefreshCw,
  Crosshair
} from 'lucide-react';

// ============================================================================
// 1. INDIAN STATES / UTS, PIN-CODE MAPPING & CITY HAZARD DATABASE
// ============================================================================

const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi (NCT)',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman & Nicobar Islands',
  'Chandigarh',
  'Dadra & Nagar Haveli and Daman & Diu',
  'Lakshadweep',
  'Puducherry'
];

// Smart Indian 2-digit / 3-digit PIN prefix resolver for All-India lookup
const INDIAN_PIN_PREFIX_MAP = {
  '110': { city: 'New Delhi', state: 'Delhi (NCT)' },
  '121': { city: 'Faridabad', state: 'Haryana' },
  '122': { city: 'Gurugram', state: 'Haryana' },
  '141': { city: 'Ludhiana', state: 'Punjab' },
  '143': { city: 'Amritsar', state: 'Punjab' },
  '160': { city: 'Chandigarh', state: 'Chandigarh' },
  '171': { city: 'Shimla', state: 'Himachal Pradesh' },
  '190': { city: 'Srinagar', state: 'Jammu & Kashmir' },
  '194': { city: 'Leh', state: 'Ladakh' },
  '201': { city: 'Noida', state: 'Uttar Pradesh' },
  '208': { city: 'Kanpur', state: 'Uttar Pradesh' },
  '211': { city: 'Prayagraj', state: 'Uttar Pradesh' },
  '221': { city: 'Varanasi', state: 'Uttar Pradesh' },
  '226': { city: 'Lucknow', state: 'Uttar Pradesh' },
  '248': { city: 'Dehradun', state: 'Uttarakhand' },
  '263': { city: 'Nainital', state: 'Uttarakhand' },
  '281': { city: 'Mathura', state: 'Uttar Pradesh' },
  '282': { city: 'Agra', state: 'Uttar Pradesh' },
  '302': { city: 'Jaipur', state: 'Rajasthan' },
  '342': { city: 'Jodhpur', state: 'Rajasthan' },
  '370': { city: 'Bhuj', state: 'Gujarat' },
  '380': { city: 'Ahmedabad', state: 'Gujarat' },
  '395': { city: 'Surat', state: 'Gujarat' },
  '400': { city: 'Mumbai', state: 'Maharashtra' },
  '403': { city: 'Panaji', state: 'Goa' },
  '411': { city: 'Pune', state: 'Maharashtra' },
  '440': { city: 'Nagpur', state: 'Maharashtra' },
  '452': { city: 'Indore', state: 'Madhya Pradesh' },
  '462': { city: 'Bhopal', state: 'Madhya Pradesh' },
  '492': { city: 'Raipur', state: 'Chhattisgarh' },
  '500': { city: 'Hyderabad', state: 'Telangana' },
  '530': { city: 'Visakhapatnam', state: 'Andhra Pradesh' },
  '560': { city: 'Bengaluru', state: 'Karnataka' },
  '600': { city: 'Chennai', state: 'Tamil Nadu' },
  '682': { city: 'Kochi', state: 'Kerala' },
  '695': { city: 'Thiruvananthapuram', state: 'Kerala' },
  '700': { city: 'Kolkata', state: 'West Bengal' },
  '737': { city: 'Gangtok', state: 'Sikkim' },
  '744': { city: 'Port Blair', state: 'Andaman & Nicobar Islands' },
  '751': { city: 'Bhubaneswar', state: 'Odisha' },
  '781': { city: 'Guwahati', state: 'Assam' },
  '793': { city: 'Shillong', state: 'Meghalaya' },
  '795': { city: 'Imphal', state: 'Manipur' },
  '796': { city: 'Aizawl', state: 'Mizoram' },
  '800': { city: 'Patna', state: 'Bihar' },
  '834': { city: 'Ranchi', state: 'Jharkhand' }
};

const INDIAN_PIN_2DIGIT_STATE_MAP = {
  '11': 'Delhi (NCT)',
  '12': 'Haryana',
  '13': 'Haryana',
  '14': 'Punjab',
  '15': 'Punjab',
  '16': 'Chandigarh',
  '17': 'Himachal Pradesh',
  '18': 'Jammu & Kashmir',
  '19': 'Jammu & Kashmir',
  '20': 'Uttar Pradesh',
  '21': 'Uttar Pradesh',
  '22': 'Uttar Pradesh',
  '23': 'Uttar Pradesh',
  '24': 'Uttarakhand',
  '25': 'Uttar Pradesh',
  '26': 'Uttarakhand',
  '27': 'Uttar Pradesh',
  '28': 'Uttar Pradesh',
  '30': 'Rajasthan',
  '31': 'Rajasthan',
  '32': 'Rajasthan',
  '33': 'Rajasthan',
  '34': 'Rajasthan',
  '36': 'Gujarat',
  '37': 'Gujarat',
  '38': 'Gujarat',
  '39': 'Gujarat',
  '40': 'Maharashtra',
  '41': 'Maharashtra',
  '42': 'Maharashtra',
  '43': 'Maharashtra',
  '44': 'Maharashtra',
  '45': 'Madhya Pradesh',
  '46': 'Madhya Pradesh',
  '47': 'Madhya Pradesh',
  '48': 'Madhya Pradesh',
  '49': 'Chhattisgarh',
  '50': 'Telangana',
  '51': 'Andhra Pradesh',
  '52': 'Andhra Pradesh',
  '53': 'Andhra Pradesh',
  '56': 'Karnataka',
  '57': 'Karnataka',
  '58': 'Karnataka',
  '59': 'Karnataka',
  '60': 'Tamil Nadu',
  '61': 'Tamil Nadu',
  '62': 'Tamil Nadu',
  '63': 'Tamil Nadu',
  '64': 'Tamil Nadu',
  '67': 'Kerala',
  '68': 'Kerala',
  '69': 'Kerala',
  '70': 'West Bengal',
  '71': 'West Bengal',
  '72': 'West Bengal',
  '73': 'West Bengal',
  '74': 'West Bengal',
  '75': 'Odisha',
  '76': 'Odisha',
  '77': 'Odisha',
  '78': 'Assam',
  '79': 'Meghalaya',
  '80': 'Bihar',
  '81': 'Bihar',
  '82': 'Jharkhand',
  '83': 'Jharkhand',
  '84': 'Bihar',
  '85': 'Bihar'
};

const INDIAN_CITIES_DATA = [
  { city: 'New Delhi', state: 'Delhi (NCT)', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['heatwaves', 'coldwaves', 'earthquakes', 'fire'], note: 'Experiences extreme summer Loo heatwaves (45°C+), dense winter coldwaves/fog, Yamuna floodplain waterlogging, and high Seismic Zone IV risk.' },
  { city: 'Mumbai', state: 'Maharashtra', seismicZone: 'Zone III', deocPhone: '1916', primaryHazards: ['flood', 'landslides', 'fire', 'thunderstorms'], note: 'High monsoon urban flooding, coastal tidal surges, hillside landslides in suburbs, and dense high-rise fire risks.' },
  { city: 'Mathura', state: 'Uttar Pradesh', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['heatwaves', 'coldwaves', 'flood', 'thunderstorms'], note: 'Yamuna riverine flood potential during monsoon, severe North Indian summer heatwaves, winter coldwaves, and pre-monsoon dust/thunderstorms.' },
  { city: 'Lucknow', state: 'Uttar Pradesh', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['heatwaves', 'coldwaves', 'flood', 'thunderstorms'], note: 'Gomti basin waterlogging, intense May–June heatwaves, winter cold spells, and severe lightning/thunderstorms.' },
  { city: 'Varanasi', state: 'Uttar Pradesh', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['flood', 'heatwaves', 'coldwaves', 'thunderstorms'], note: 'Ganga seasonal flood alerts in low-lying ghats, intense summer heatwaves, and winter fog/coldwaves.' },
  { city: 'Prayagraj', state: 'Uttar Pradesh', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['flood', 'heatwaves', 'coldwaves', 'thunderstorms'], note: 'Ganga–Yamuna confluence flooding during heavy monsoon plus extreme summer heatwaves.' },
  { city: 'Agra', state: 'Uttar Pradesh', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['heatwaves', 'coldwaves', 'thunderstorms', 'droughts'], note: 'Extreme summer temperatures, pre-monsoon squalls/thunderstorms, and dry-spell groundwater stress.' },
  { city: 'Kanpur', state: 'Uttar Pradesh', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['heatwaves', 'coldwaves', 'flood', 'fire'], note: 'Severe summer heatwaves, winter coldwaves, Ganga riverbank waterlogging, and industrial/urban fire hazards.' },
  { city: 'Noida', state: 'Uttar Pradesh', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['earthquakes', 'heatwaves', 'coldwaves', 'fire'], note: 'Located in high-risk Seismic Zone IV with high-rise fire safety needs, summer heatwaves, and winter fog.' },
  { city: 'Bengaluru', state: 'Karnataka', seismicZone: 'Zone II', deocPhone: '1533', primaryHazards: ['flood', 'thunderstorms', 'droughts', 'fire'], note: 'Urban lake-bed flash flooding, sudden evening thunderstorms, and summer water scarcity/drought stress.' },
  { city: 'Chennai', state: 'Tamil Nadu', seismicZone: 'Zone III', deocPhone: '1913', primaryHazards: ['flood', 'thunderstorms', 'heatwaves', 'droughts'], note: 'Northeast monsoon cyclones/urban flooding, humid coastal heatwaves, and periodic reservoir water shortages.' },
  { city: 'Kolkata', state: 'West Bengal', seismicZone: 'Zone III', deocPhone: '1070', primaryHazards: ['flood', 'thunderstorms', 'heatwaves', 'fire'], note: 'Nor’wester (Kalbaishakhi) thunderstorms, cyclonic urban flooding, humid heat stress, and dense urban fire risk.' },
  { city: 'Hyderabad', state: 'Telangana', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['heatwaves', 'flood', 'thunderstorms', 'droughts'], note: 'Intense summer heatwaves, sudden monsoon cloudburst waterlogging, and periodic dry spells.' },
  { city: 'Pune', state: 'Maharashtra', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['flood', 'landslides', 'heatwaves', 'thunderstorms'], note: 'Mula–Mutha dam discharge flooding, Sahyadri Ghat landslides, and pre-monsoon lightning.' },
  { city: 'Ahmedabad', state: 'Gujarat', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['heatwaves', 'earthquakes', 'flood', 'droughts'], note: 'Severe summer heatwaves (Heat Action Plan pioneer), moderate-high seismic risk, and monsoon urban flooding.' },
  { city: 'Surat', state: 'Gujarat', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['flood', 'heatwaves', 'fire', 'thunderstorms'], note: 'Tapi river flood vulnerability, coastal monsoon squalls, and commercial/industrial fire hazards.' },
  { city: 'Bhuj', state: 'Gujarat', seismicZone: 'Zone V', deocPhone: '1077', primaryHazards: ['earthquakes', 'heatwaves', 'droughts', 'thunderstorms'], note: 'Highest Seismic Zone V risk alongside arid Kutch heatwaves and drought conditions.' },
  { city: 'Jaipur', state: 'Rajasthan', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['heatwaves', 'droughts', 'coldwaves', 'thunderstorms'], note: 'Extreme summer heatwaves, arid water scarcity, winter desert chill, and dust/thunderstorms.' },
  { city: 'Jodhpur', state: 'Rajasthan', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['heatwaves', 'droughts', 'thunderstorms', 'coldwaves'], note: 'Severe Thar desert heatwaves, prolonged drought cycles, and sudden desert dust storms.' },
  { city: 'Patna', state: 'Bihar', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['flood', 'earthquakes', 'heatwaves', 'coldwaves'], note: 'Ganga/Gandak monsoon flood risk, Seismic Zone IV proximity to Himalayan fault, and intense heat/cold extremes.' },
  { city: 'Guwahati', state: 'Assam', seismicZone: 'Zone V', deocPhone: '1077', primaryHazards: ['earthquakes', 'flood', 'landslides', 'thunderstorms'], note: 'Seismic Zone V high-hazard zone, Brahmaputra valley floods, urban hillside landslides, and heavy thunderstorms.' },
  { city: 'Shimla', state: 'Himachal Pradesh', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['landslides', 'earthquakes', 'coldwaves', 'fire'], note: 'Steep Himalayan slope landslides, Seismic Zone IV tremors, freezing winter coldwaves, and forest/pine fire risk.' },
  { city: 'Dehradun', state: 'Uttarakhand', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['earthquakes', 'landslides', 'flood', 'thunderstorms'], note: 'Himalayan Seismic Zone IV, monsoon cloudburst flash floods, and surrounding hill landslides.' },
  { city: 'Nainital', state: 'Uttarakhand', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['landslides', 'earthquakes', 'coldwaves', 'fire'], note: 'High monsoon landslide vulnerability, Seismic Zone IV risk, winter coldwaves, and summer forest fires.' },
  { city: 'Srinagar', state: 'Jammu & Kashmir', seismicZone: 'Zone V', deocPhone: '1077', primaryHazards: ['earthquakes', 'coldwaves', 'flood', 'landslides'], note: 'Highest Seismic Zone V, severe sub-zero Chillai Kalan coldwaves, Jhelum flood risk, and highway landslides.' },
  { city: 'Leh', state: 'Ladakh', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['coldwaves', 'landslides', 'flood', 'earthquakes'], note: 'Extreme high-altitude coldwaves, glacial/cloudburst flash floods, and Himalayan seismic activity.' },
  { city: 'Kochi', state: 'Kerala', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['flood', 'thunderstorms', 'landslides', 'heatwaves'], note: 'Heavy Southwest monsoon flooding, coastal surges, severe lightning, and nearby Western Ghats landslides.' },
  { city: 'Thiruvananthapuram', state: 'Kerala', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['flood', 'thunderstorms', 'heatwaves', 'landslides'], note: 'Coastal storms, intense monsoon rainfall, high-humidity heat stress, and lightning.' },
  { city: 'Bhubaneswar', state: 'Odisha', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['flood', 'thunderstorms', 'heatwaves', 'droughts'], note: 'Bay of Bengal cyclone/flood corridor, intense pre-monsoon heatwaves, and severe lightning.' },
  { city: 'Bhopal', state: 'Madhya Pradesh', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['heatwaves', 'thunderstorms', 'flood', 'coldwaves'], note: 'Central Indian summer heatwaves, monsoon lake-catchment flooding, and winter cold spells.' },
  { city: 'Indore', state: 'Madhya Pradesh', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['heatwaves', 'droughts', 'thunderstorms', 'fire'], note: 'Hot dry summers, pre-monsoon water stress, and urban electrical/fire safety needs.' },
  { city: 'Nagpur', state: 'Maharashtra', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['heatwaves', 'droughts', 'thunderstorms', 'flood'], note: 'Vidarbha extreme heatwaves (46°C+), agricultural drought belt, and sudden monsoon cloudbursts.' },
  { city: 'Chandigarh', state: 'Chandigarh', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['earthquakes', 'heatwaves', 'coldwaves', 'thunderstorms'], note: 'Himalayan foothill Seismic Zone IV, sharp summer heatwaves, and foggy winter coldwaves.' },
  { city: 'Amritsar', state: 'Punjab', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['coldwaves', 'heatwaves', 'earthquakes', 'flood'], note: 'Severe winter coldwaves/dense fog, intense summer heatwaves, and Seismic Zone IV risk.' },
  { city: 'Ranchi', state: 'Jharkhand', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['thunderstorms', 'heatwaves', 'droughts', 'coldwaves'], note: 'High monsoon lightning/thunderstorm incidence, summer heatwaves, and dry-spell water stress.' },
  { city: 'Raipur', state: 'Chhattisgarh', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['heatwaves', 'thunderstorms', 'droughts', 'flood'], note: 'Intense summer heatwaves, frequent monsoon lightning strikes, and localized waterlogging.' },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', seismicZone: 'Zone II', deocPhone: '1077', primaryHazards: ['flood', 'thunderstorms', 'heatwaves', 'landslides'], note: 'East coast cyclonic storms, urban hill-slope landslides, and humid summer heatwaves.' },
  { city: 'Gangtok', state: 'Sikkim', seismicZone: 'Zone IV', deocPhone: '1077', primaryHazards: ['landslides', 'earthquakes', 'coldwaves', 'flood'], note: 'Active Himalayan Seismic Zone IV, frequent monsoon landslides, and freezing winter temperatures.' },
  { city: 'Shillong', state: 'Meghalaya', seismicZone: 'Zone V', deocPhone: '1077', primaryHazards: ['earthquakes', 'landslides', 'flood', 'thunderstorms'], note: 'Seismic Zone V, extremely heavy monsoon rainfall triggering landslides, and severe thunderstorms.' },
  { city: 'Imphal', state: 'Manipur', seismicZone: 'Zone V', deocPhone: '1077', primaryHazards: ['earthquakes', 'flood', 'landslides', 'thunderstorms'], note: 'Seismic Zone V valley, monsoon river flooding, and surrounding hill-route landslides.' },
  { city: 'Aizawl', state: 'Mizoram', seismicZone: 'Zone V', deocPhone: '1077', primaryHazards: ['landslides', 'earthquakes', 'thunderstorms', 'fire'], note: 'Steep terrain prone to monsoon landslides, Seismic Zone V risk, and dry-season slope fires.' },
  { city: 'Panaji', state: 'Goa', seismicZone: 'Zone III', deocPhone: '1077', primaryHazards: ['flood', 'thunderstorms', 'landslides', 'heatwaves'], note: 'Heavy coastal monsoon rainfall, tidal flooding, and Western Ghats slope instability.' },
  { city: 'Port Blair', state: 'Andaman & Nicobar Islands', seismicZone: 'Zone V', deocPhone: '1077', primaryHazards: ['earthquakes', 'flood', 'thunderstorms', 'landslides'], note: 'Highest Seismic Zone V, coastal storm surge/flooding, and intense tropical thunderstorms.' }
];

const STATE_FALLBACK_HAZARDS = {
  'Himachal Pradesh': { seismicZone: 'Zone IV', primaryHazards: ['landslides', 'earthquakes', 'coldwaves', 'fire'] },
  Uttarakhand: { seismicZone: 'Zone IV', primaryHazards: ['landslides', 'earthquakes', 'flood', 'fire'] },
  'Jammu & Kashmir': { seismicZone: 'Zone V', primaryHazards: ['earthquakes', 'coldwaves', 'landslides', 'flood'] },
  Ladakh: { seismicZone: 'Zone IV', primaryHazards: ['coldwaves', 'landslides', 'flood', 'earthquakes'] },
  Assam: { seismicZone: 'Zone V', primaryHazards: ['flood', 'earthquakes', 'landslides', 'thunderstorms'] },
  Sikkim: { seismicZone: 'Zone IV', primaryHazards: ['landslides', 'earthquakes', 'coldwaves', 'flood'] },
  Meghalaya: { seismicZone: 'Zone V', primaryHazards: ['earthquakes', 'landslides', 'flood', 'thunderstorms'] },
  Rajasthan: { seismicZone: 'Zone II', primaryHazards: ['heatwaves', 'droughts', 'coldwaves', 'thunderstorms'] },
  Kerala: { seismicZone: 'Zone III', primaryHazards: ['flood', 'landslides', 'thunderstorms', 'heatwaves'] },
  Odisha: { seismicZone: 'Zone III', primaryHazards: ['flood', 'thunderstorms', 'heatwaves', 'droughts'] },
  'Tamil Nadu': { seismicZone: 'Zone III', primaryHazards: ['flood', 'heatwaves', 'thunderstorms', 'droughts'] },
  Gujarat: { seismicZone: 'Zone III–V', primaryHazards: ['earthquakes', 'heatwaves', 'flood', 'droughts'] },
  Maharashtra: { seismicZone: 'Zone III', primaryHazards: ['flood', 'heatwaves', 'landslides', 'droughts'] },
  Bihar: { seismicZone: 'Zone IV', primaryHazards: ['flood', 'earthquakes', 'heatwaves', 'coldwaves'] },
  'Uttar Pradesh': { seismicZone: 'Zone III', primaryHazards: ['heatwaves', 'coldwaves', 'flood', 'thunderstorms'] },
  'West Bengal': { seismicZone: 'Zone III', primaryHazards: ['flood', 'thunderstorms', 'heatwaves', 'fire'] },
  'Delhi (NCT)': { seismicZone: 'Zone IV', primaryHazards: ['heatwaves', 'coldwaves', 'earthquakes', 'fire'] }
};

// ============================================================================
// 2. ALL 8 OFFICIAL HAZARD PREPAREDNESS GUIDES (BEFORE / DURING / AFTER)
// ============================================================================

const HAZARD_GUIDES = [
  {
    id: 'flood',
    name: 'Flood',
    iconName: 'Droplets',
    tagline: 'Monsoon river overflow, flash floods & urban waterlogging',
    localContext: 'Common across Ganga–Brahmaputra plains, coastal metros, and urban low-lying wards during June–November.',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Flood Guidelines',
    sourceUrl: 'https://ndma.gov.in/Natural-Hazards/Floods',
    before: [
      'Identify the nearest elevated shelter and map two evacuation routes away from drains/nullahs.',
      'Store Aadhaar, bank papers, and medical prescriptions in a waterproof zip-lock pouch.',
      'Elevate electrical appliances, inverters, and LPG cylinders above expected water levels.',
      'Stock 3 days of sealed drinking water, dry rations, ORS sachets, and chlorine purification tablets.'
    ],
    during: [
      'Switch off the main electrical MCB and LPG regulator immediately if water enters your home.',
      'Never walk, swim, or drive through moving floodwater—just 15 cm of fast water can knock you down.',
      'Stay away from submerged electric poles, transformers, and open manholes.',
      'Follow official SACHET / IMD alerts and evacuate early when advised by local authorities.'
    ],
    after: [
      'Boil or chlorinate all drinking water until municipal supply is officially declared safe.',
      'Wear rubber boots and gloves while cleaning silt; watch for snakes or insects.',
      'Do not switch on damp electrical appliances until inspected by a licensed electrician.',
      'Photograph property damage for relief/insurance claims and disinfect wet floors with bleaching powder.'
    ]
  },
  {
    id: 'heatwaves',
    name: 'Heatwaves',
    iconName: 'ThermometerSun',
    tagline: 'Extreme summer temperatures, Loo winds & heatstroke prevention',
    localContext: 'Severe across North, Central, and Western India between March and June when temperatures cross 40°C–47°C.',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Heatwave Action Guide',
    sourceUrl: 'https://ndma.gov.in/Natural-Hazards/Heat-Wave',
    before: [
      'Install reflective shades, curtains, or damp khus/cotton screens on sun-facing windows.',
      'Stock ORS packets, lemon, buttermilk (chaas), and a digital thermometer at home.',
      'Check on older adults (60+), infants, and outdoor workers daily during IMD Yellow/Orange/Red alerts.',
      'Plan outdoor travel, errands, and exercise before 10:00 AM or after 5:00 PM.'
    ],
    during: [
      'Avoid direct sun exposure between 12:00 PM and 4:00 PM; cover head and neck with a damp cotton gamcha or umbrella.',
      'Drink water every 30 minutes even if not thirsty; avoid alcohol, excessive tea/coffee, and sugary sodas.',
      'Never leave children, elderly persons, or pets inside a parked vehicle even for a few minutes.',
      'If someone shows confusion, hot dry skin, or fainting (heatstroke), move them to shade, sponge with cool water, and call 108 immediately.'
    ],
    after: [
      'Continue oral rehydration with ORS and light, water-rich meals (cucumber, watermelon, dal water).',
      'Monitor vulnerable family members for delayed fatigue, dizziness, or dark urine.',
      'Ventilate rooms during cooler night hours and keep roof/terrace shaded for upcoming hot spells.'
    ]
  },
  {
    id: 'coldwaves',
    name: 'Coldwaves',
    iconName: 'Snowflake',
    tagline: 'Severe winter chill, dense fog & hypothermia safety',
    localContext: 'Impacts Northern Plains, Himalayan states, and desert nights during December–February with dense fog and sub-4°C lows.',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Cold Wave Guidelines',
    sourceUrl: 'https://ndma.gov.in/Natural-Hazards/Cold-Wave',
    before: [
      'Seal window and door drafts with weather-stripping or heavy curtains to retain indoor warmth.',
      'Keep 10-day refills of asthma inhalers, blood-pressure, and cardiac medications for older adults.',
      'Prepare layered woollen clothing, thermal blankets, socks, and insulated flasks for warm fluids.',
      'Service room heaters safely and verify electrical load to prevent short-circuit fires.'
    ],
    during: [
      'Dress in multiple loose warm layers covering head, ears, neck, hands, and feet.',
      'NEVER burn coal, charcoal, or wood angithi inside a closed room—carbon monoxide is silent and fatal.',
      'Avoid driving in dense zero-visibility fog; if unavoidable, use low-beam/fog lights and hazard caution.',
      'Watch for shivering, slurred speech, or numbness (hypothermia/frostbite) and warm the person gradually.'
    ],
    after: [
      'Check on elderly neighbours and vulnerable households after extreme cold nights.',
      'Moisturize dry/cracked skin with petroleum jelly and maintain warm, nutritious hydration.',
      'Inspect exposed outdoor water pipes and rooftop solar heaters for frost cracks.'
    ]
  },
  {
    id: 'droughts',
    name: 'Droughts',
    iconName: 'Sun',
    tagline: 'Prolonged dry spells, groundwater depletion & water rationing',
    localContext: 'Affects arid and semi-arid districts in Rajasthan, Maharashtra, Karnataka, Gujarat, and rain-shadow regions.',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Drought Management',
    sourceUrl: 'https://ndma.gov.in/Natural-Hazards/Drought',
    before: [
      'Fix all leaking taps, flush tanks, and overhead tank ball-valves to stop daily water loss.',
      'Store food-grade covered 20L jerrycans and water purification drops for municipal tanker days.',
      'Set up simple rooftop rainwater harvesting or greywater reuse for cleaning and plants.',
      'Maintain a buffer stock of dry staple grains, pulses, and ORS.'
    ],
    during: [
      'Prioritize stored clean water strictly for drinking, cooking, and medical hygiene.',
      'Use buckets instead of running hoses/showers; reuse RO reject water for mopping and flushing.',
      'Boil or chlorinate tanker and deep-borewell water to prevent waterborne infections.',
      'Follow municipal water tanker schedules and avoid storing uncovered water that breeds mosquitoes.'
    ],
    after: [
      'Clean and disinfect storage tanks and sumps once regular water supply resumes.',
      'Continue household water conservation habits to help local groundwater recharge.',
      'Check family health for dehydration or waterborne stomach symptoms.'
    ]
  },
  {
    id: 'thunderstorms',
    name: 'Thunderstorms',
    iconName: 'CloudLightning',
    tagline: 'Severe lightning strikes, squalls, hailstorms & dust storms',
    localContext: 'Pre-monsoon Kalbaishakhi/Andhi and monsoon lightning claim hundreds of lives yearly across Eastern, Central, and Northern India.',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Thunderstorm & Lightning',
    sourceUrl: 'https://ndma.gov.in/Natural-Hazards/Thunderstorm-and-Lightning',
    before: [
      'Install the IMD Damini app or monitor SACHET lightning alerts before outdoor travel or farm work.',
      'Secure loose terrace flowerpots, tin sheets, clotheslines, and satellite dishes against high winds.',
      'Charge mobile phones, power banks, and rechargeable LED lanterns ahead of storm warnings.',
      'Trim weak overhanging tree branches near roofs and electrical service wires.'
    ],
    during: [
      'Move immediately inside a concrete building or a hard-topped closed car—avoid open fields, terraces, and water bodies.',
      'Never shelter under isolated tall trees, tin sheds, or metallic towers during lightning.',
      'Unplug TVs, Wi-Fi routers, and heavy appliances; stay away from wired phones, taps, and metal window grills.',
      'Wait at least 30 minutes after the last thunderclap before stepping back outdoors.'
    ],
    after: [
      'Stay at least 10 metres away from fallen electric poles, snapped wires, and uprooted trees.',
      'Inspect roof tiles, glass windows, and solar panels for hail or wind damage.',
      'Report snapped power lines to the local DISCOM helpline and check on neighbours.'
    ]
  },
  {
    id: 'landslides',
    name: 'Landslides',
    iconName: 'Mountain',
    tagline: 'Hill-slope collapse, mudslides & rockfall emergencies',
    localContext: 'High hazard in Himalayan states (Uttarakhand, Himachal, J&K, Sikkim, NE India) and Western Ghats during heavy rains.',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Landslide Safety Guide',
    sourceUrl: 'https://ndma.gov.in/Natural-Hazards/Landslides',
    before: [
      'Watch for early warning signs: new cracks in walls/ground, tilting trees/poles, or sudden muddy spring water.',
      'Keep hillside stormwater drains clear so rainwater does not saturate retaining walls.',
      'Pack an easy-to-carry grab bag with sturdy grip shoes, headlamp, whistle, N95 masks, and documents.',
      'Avoid planning non-essential mountain highway travel during IMD Orange/Red heavy-rain alerts.'
    ],
    during: [
      'Evacuate immediately if you hear rumbling sounds, cracking trees, or see boulders/mud sliding.',
      'Move perpendicularly away from the slide path toward higher, stable ground—never run downhill in the debris path.',
      'If trapped indoors with no escape, take cover under sturdy furniture on the uphill side of the room.',
      'Alert neighbours loudly and call 112 / 1077 once at a safe location.'
    ],
    after: [
      'Stay away from the slide area—secondary slides and flash floods often follow within hours.',
      'Check for ruptured gas pipes, downed electrical wires, and damaged foundations before re-entering.',
      'Wear N95 masks if heavy rock/mud dust is in the air and assist rescue teams with headcount info.'
    ]
  },
  {
    id: 'earthquakes',
    name: 'Earthquakes',
    iconName: 'Activity',
    tagline: 'Seismic shaking, Drop-Cover-Hold & aftershock safety',
    localContext: 'Nearly 59% of India lies in moderate-to-high seismic zones (Zones III, IV, and V including NCR, Gujarat, Bihar, and Himalayas).',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Earthquake Safety',
    sourceUrl: 'https://ndma.gov.in/Natural-Hazards/Earthquakes',
    before: [
      'Anchor tall wardrobes, bookshelves, geysers, and TVs securely to wall studs.',
      'Identify safe spots in every room (under sturdy tables, away from windows, mirrors, and hanging fans).',
      'Keep sturdy shoes, a torch, and a rescue whistle right beside your bed for night tremors.',
      'Practice Drop, Cover, and Hold On drills with children and older family members.'
    ],
    during: [
      'Indoors: DROP to hands and knees, take COVER under a sturdy table/desk, and HOLD ON until shaking stops.',
      'Do NOT run out of buildings or use elevators during shaking—falling glass and parapets cause most injuries.',
      'Outdoors: Move into an open clear area away from buildings, flyovers, trees, and streetlights.',
      'If driving, pull over safely away from bridges and power lines, and remain inside the car.'
    ],
    after: [
      'Expect strong aftershocks; evacuate via stairs calmly once shaking stops and move to an open ground.',
      'Check for LPG gas leaks by smell—never light matches, candles, or flip electrical switches if gas is suspected.',
      'Wear heavy shoes and gloves around broken glass/rubble and use SMS/WhatsApp instead of voice calls to keep lines clear.'
    ]
  },
  {
    id: 'fire',
    name: 'Fire',
    iconName: 'Flame',
    tagline: 'Domestic LPG/electrical fires, smoke escape & burn first-aid',
    localContext: 'Leading urban and rural emergency across Indian homes, apartments, markets, and dry-season peri-urban zones.',
    reviewedOn: '2025-11-15',
    sourceName: 'NDMA Fire Safety Guidelines',
    sourceUrl: 'https://ndma.gov.in/Man-Made-Hazards/Fire',
    before: [
      'Keep an ISI-marked ABC fire extinguisher and fibreglass fire blanket near the kitchen exit.',
      'Replace cracked LPG rubber hoses with ISI-marked Suraksha hoses and turn off the regulator every night.',
      'Never overload multi-plug extension boards with ACs, heaters, or geysers; keep staircases clear of clutter.',
      'Install battery-operated smoke alarms and identify two exit routes from your floor.'
    ],
    during: [
      'Raise the alarm immediately, evacuate everyone, and dial 101 (Fire) or 112 from a safe place.',
      'Crawl low under smoke where air is cleaner, covering nose/mouth with a wet cloth.',
      'Feel closed doors with the back of your hand before opening—if hot, use an alternate exit; NEVER use lifts.',
      'If clothes catch fire: STOP, DROP to the ground, and ROLL to smother flames. Never pour water on oil or electrical fires.'
    ],
    after: [
      'Do not re-enter the building until Fire Services declare the structure safe.',
      'Cool minor thermal burns under clean running room-temperature water for 15–20 minutes—never apply toothpaste, butter, or ice.',
      'Seek immediate medical attention for smoke inhalation, coughing, or severe burns.'
    ]
  }
];

const OFFICIAL_HELPLINES = [
  { id: 'hl-112', phone: '112', label: 'All-in-One National Emergency (Police, Fire, Ambulance)', badge: '24x7 National' },
  { id: 'hl-1078', phone: '1078', label: 'NDMA National Disaster Helpline', badge: 'NDMA' },
  { id: 'hl-1070', phone: '1070', label: 'State Emergency Operation Centre (SEOC)', badge: 'State EOC' },
  { id: 'hl-1077', phone: '1077', label: 'District Emergency Operation Centre (DEOC)', badge: 'District EOC' },
  { id: 'hl-108', phone: '108', label: 'Emergency Medical & Ambulance Services', badge: 'Medical' },
  { id: 'hl-101', phone: '101', label: 'Fire & Rescue Services', badge: 'Fire' },
  { id: 'hl-1098', phone: '1098', label: 'Childline India (Children in Distress)', badge: 'Child Safety' },
  { id: 'hl-14567', phone: '14567', label: 'Elder Line (National Senior Citizen Helpline)', badge: 'Senior Care' }
];

const OFFICIAL_SOURCES = [
  {
    name: 'NDMA — National Disaster Management Authority',
    url: 'https://ndma.gov.in/',
    description: 'Official hazard guidelines, Do’s & Don’ts, and national disaster response advisories.'
  },
  {
    name: 'IMD Mausam — India Meteorological Department',
    url: 'https://mausam.imd.gov.in/',
    description: 'Live district-wise heatwave, coldwave, cyclone, rainfall, and thunderstorm warnings.'
  },
  {
    name: 'NDMA SACHET — Common Alerting Protocol (CAP)',
    url: 'https://sachet.ndma.gov.in/',
    description: 'Real-time geo-targeted multi-hazard alerts across every Indian state and district.'
  },
  {
    name: 'NIDM — National Institute of Disaster Management',
    url: 'https://nidm.gov.in/',
    description: 'Citizen training manuals, community preparedness handbooks, and safety resources.'
  }
];

const DEFAULT_PERSONAL_CONTACTS = [
  { id: 'pc-1', name: 'Family Primary Contact', category: 'Family', phone: '+91 98100 00001' },
  { id: 'pc-2', name: 'Family Doctor / Nearby Clinic', category: 'Medical', phone: '+91 98100 00002' },
  { id: 'pc-3', name: 'Neighbour / Apartment Security', category: 'Local Support', phone: '+91 98100 00003' }
];

// ============================================================================
// 3. UNIFIED SINGLE-FILE BACKEND ENGINE (SYNC STORE, SHELTERS, SOS, CRON SCAN)
// ============================================================================

function safeLoadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSaveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignore restricted storage mode errors
  }
}

function generateSyncCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'IND-';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// Unified Household Store keyed by Sync Code (enables multi-member/multi-session sharing)
function loadHouseholdWorkspace(syncCode) {
  const allSpaces = safeLoadStorage('dp_unified_workspaces_v1', {});
  return allSpaces[syncCode] || null;
}

function saveHouseholdWorkspace(syncCode, payload) {
  if (!syncCode) return;
  const allSpaces = safeLoadStorage('dp_unified_workspaces_v1', {});
  allSpaces[syncCode] = {
    ...payload,
    lastSyncedAt: new Date().toISOString()
  };
  safeSaveStorage('dp_unified_workspaces_v1', allSpaces);
}

// Resolve 6-digit Indian PIN code or city text to Indian City & State
function resolvePinCodeToLocation(inputText) {
  const digits = String(inputText || '').trim();
  if (!/^\d{6}$/.test(digits)) return null;

  const prefix3 = digits.slice(0, 3);
  if (INDIAN_PIN_PREFIX_MAP[prefix3]) {
    return {
      ...INDIAN_PIN_PREFIX_MAP[prefix3],
      pinCode: digits
    };
  }
  const prefix2 = digits.slice(0, 2);
  if (INDIAN_PIN_2DIGIT_STATE_MAP[prefix2]) {
    return {
      city: `PIN ${digits} Area`,
      state: INDIAN_PIN_2DIGIT_STATE_MAP[prefix2],
      pinCode: digits
    };
  }
  return null;
}

function getCityHazardProfile(cityName, stateName) {
  const cleanCity = (cityName || '').trim();
  const cleanState = (stateName || 'Delhi (NCT)').trim();

  const exactMatch = INDIAN_CITIES_DATA.find(
    (c) => c.city.toLowerCase() === cleanCity.toLowerCase()
  );
  if (exactMatch) {
    return { ...exactMatch, isCustomCity: false };
  }

  const stateFallback = STATE_FALLBACK_HAZARDS[cleanState] || {
    seismicZone: 'Zone II–III',
    primaryHazards: ['flood', 'heatwaves', 'thunderstorms', 'fire']
  };

  return {
    city: cleanCity || 'Your City',
    state: cleanState,
    seismicZone: stateFallback.seismicZone,
    deocPhone: '1077',
    primaryHazards: stateFallback.primaryHazards,
    note: `Localized preparedness profile for ${cleanCity || 'your city'}, ${cleanState} based on state-level IMD/NDMA hazard zones. Monitor SACHET alerts and District EOC (1077) for real-time ward updates.`,
    isCustomCity: true
  };
}

// Nearby Emergency Shelters & District Response Directory Resolver
function getNearbySheltersForCity(cityProfile) {
  const city = cityProfile.city;
  const state = cityProfile.state;
  const deoc = cityProfile.deocPhone || '1077';
  const mapQuery = (term) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${term} near ${city}, ${state}, India`)}`;

  return [
    {
      id: `sh-relief-${city}`,
      name: `${city} District Relief & Evacuation Shelter (DDMA)`,
      type: 'Primary Shelter',
      phone: deoc,
      status: 'Standby Ready',
      notes: 'Official district disaster relief camp & emergency control desk.',
      mapUrl: mapQuery('District Collectorate Emergency Relief Center')
    },
    {
      id: `sh-hosp-${city}`,
      name: `${city} District Government Hospital (24x7 Trauma)`,
      type: 'Emergency Medical',
      phone: '108',
      status: 'Open 24x7',
      notes: 'Emergency ambulance triage, burn care, and trauma stabilization.',
      mapUrl: mapQuery('District Government Hospital Emergency')
    },
    {
      id: `sh-fire-${city}`,
      name: `${city} Municipal Fire & Rescue Station`,
      type: 'Fire & Rescue',
      phone: '101',
      status: 'Open 24x7',
      notes: 'Fire suppression, flood boat rescue, and collapsed-structure response.',
      mapUrl: mapQuery('Fire Station')
    }
  ];
}

function getKitExpiryStatus(expiryDateStr) {
  if (!expiryDateStr) {
    return { status: 'valid', label: 'No Expiry', daysLeft: null };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDateStr);
  if (Number.isNaN(exp.getTime())) {
    return { status: 'valid', label: 'Valid', daysLeft: null };
  }
  exp.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) {
    return { status: 'expired', label: `Expired (${Math.abs(diffDays)}d ago)`, daysLeft: diffDays };
  }
  if (diffDays <= 7) {
    return { status: 'expiring', label: `Critical: ${diffDays}d left`, daysLeft: diffDays, tier: '7-day' };
  }
  if (diffDays <= 30) {
    return { status: 'expiring', label: `Expiring in ${diffDays}d`, daysLeft: diffDays, tier: '30-day' };
  }
  return { status: 'valid', label: `Valid (${expiryDateStr})`, daysLeft: diffDays };
}

// Automated Medical Kit Expiry Scanner (30-Day, 7-Day & Expired checks)
function scanMedicalKitExpiries(kitItems) {
  const reminders = [];
  (kitItems || []).forEach((item) => {
    const info = getKitExpiryStatus(item.expiry);
    if (info.status === 'expired') {
      reminders.push({
        id: `exp-${item.id}`,
        itemId: item.id,
        itemName: item.name,
        severity: 'Red',
        tier: 'Expired',
        message: `"${item.name}" expired ${Math.abs(info.daysLeft)} day(s) ago. Replace immediately.`
      });
    } else if (info.status === 'expiring' && info.daysLeft <= 7) {
      reminders.push({
        id: `exp-${item.id}`,
        itemId: item.id,
        itemName: item.name,
        severity: 'Orange',
        tier: '7-Day Warning',
        message: `"${item.name}" expires in ${info.daysLeft} day(s) (${item.expiry}). Restock this week.`
      });
    } else if (info.status === 'expiring') {
      reminders.push({
        id: `exp-${item.id}`,
        itemId: item.id,
        itemName: item.name,
        severity: 'Yellow',
        tier: '30-Day Reminder',
        message: `"${item.name}" expires in ${info.daysLeft} day(s) (${item.expiry}). Plan replacement.`
      });
    }
  });
  return reminders;
}

function renderHazardIcon(iconName, className = 'w-5 h-5') {
  switch (iconName) {
    case 'Droplets':
      return <Droplets className={className} />;
    case 'ThermometerSun':
      return <ThermometerSun className={className} />;
    case 'Snowflake':
      return <Snowflake className={className} />;
    case 'Sun':
      return <Sun className={className} />;
    case 'CloudLightning':
      return <CloudLightning className={className} />;
    case 'Mountain':
      return <Mountain className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Flame':
      return <Flame className={className} />;
    default:
      return <ShieldAlert className={className} />;
  }
}

function generateAssistantReply(query, context) {
  const q = (query || '').toLowerCase();
  const {
    cityProfile,
    family,
    checklist,
    kitItems,
    upcomingAlerts = [],
    expiryReminders = [],
    shelters = [],
    sosLogs = []
  } = context;
  const totalMembers = Math.max(
    1,
    (family.adults || 0) + (family.olderAdults || 0) + (family.children || 0)
  );
  const waterLitres = totalMembers * 9;

  if (q === 'hello' || q === 'hi' || q.includes('help')) {
    const primaryNames = cityProfile.primaryHazards
      .map((id) => HAZARD_GUIDES.find((h) => h.id === id)?.name || id)
      .join(', ');
    return `Namaste! I am your unified Disaster Preparedness AI Assistant for ${cityProfile.city}, ${cityProfile.state} (Seismic ${cityProfile.seismicZone}).\n\n• Active Alerts: ${upcomingAlerts.length}\n• Key Local Hazards: ${primaryNames}\n• Kit Expiry Reminders: ${expiryReminders.length}\n\nAsk me about upcoming alerts, nearby shelters, SOS check-ins, any of the 8 hazards, your family water requirement (${waterLitres}L), or expiring medical supplies.`;
  }

  if (q.includes('shelter') || q.includes('hospital') || q.includes('camp') || q.includes('evacuat')) {
    const list = shelters
      .map((s) => `• ${s.name} (${s.type}) — Call ${s.phone} [${s.status}]`)
      .join('\n');
    return `Emergency Shelters & Medical Centres for ${cityProfile.city}, ${cityProfile.state}:\n\n${list}\n\nOpen the "Contacts & Sources" tab for one-tap Google Maps directions and calling.`;
  }

  if (q.includes('sos') || q.includes('safe') || q.includes('beacon') || q.includes('gps')) {
    if (sosLogs.length === 0) {
      return `No SOS or "I Am Safe" check-ins have been dispatched yet. You can send a one-tap GPS safety check-in to your family contacts from the "Contacts & Sources" tab.`;
    }
    const latest = sosLogs[0];
    return `Latest Safety Check-In Log:\n• Status: ${latest.status === 'NEED_HELP' ? 'SOS EMERGENCY BEACON' : 'I AM SAFE'}\n• Location: ${latest.city}${latest.coords ? ` (${latest.coords})` : ''}\n• Time: ${new Date(latest.timestamp).toLocaleString()}\n\nRemember: For immediate life-threatening emergencies in India, dial 112 or 108.`;
  }

  if (q.includes('alert') || q.includes('upcoming') || q.includes('warning') || q.includes('forecast') || q.includes('campus')) {
    if (upcomingAlerts.length === 0) {
      return `There are currently no active upcoming disaster alerts for ${cityProfile.city}. You can check SACHET (sachet.ndma.gov.in) or simulate a test alert from the Dashboard.`;
    }
    const summaryLines = upcomingAlerts
      .map((a) => `• [${a.severity.toUpperCase()} • ${a.timeframe}] ${a.title} (${a.source}): ${a.description}`)
      .join('\n');
    return `Active & Upcoming Alerts for ${cityProfile.city}, ${cityProfile.state}:\n\n${summaryLines}\n\nTip: Click "Prepare Now" on any alert to switch directly to its Checklist & Medical Kit.`;
  }

  if (q.includes('city') || q.includes('risk') || q.includes('local') || q.includes(cityProfile.city.toLowerCase())) {
    const primaryNames = cityProfile.primaryHazards
      .map((id) => HAZARD_GUIDES.find((h) => h.id === id)?.name || id)
      .join(', ');
    return `Local Hazard Profile for ${cityProfile.city}, ${cityProfile.state}:\n• Seismic Zone: ${cityProfile.seismicZone}\n• District EOC Helpline: ${cityProfile.deocPhone || '1077'}\n• High-Risk Hazards: ${primaryNames}\n• Advisory: ${cityProfile.note}`;
  }

  const matchedHazard = HAZARD_GUIDES.find(
    (h) =>
      q.includes(h.id) ||
      q.includes(h.name.toLowerCase()) ||
      (h.id === 'heatwaves' && q.includes('heat')) ||
      (h.id === 'coldwaves' && q.includes('cold')) ||
      (h.id === 'thunderstorms' && q.includes('lightning'))
  );
  if (matchedHazard) {
    return `${matchedHazard.name} Safety Guide (NDMA Verified ${matchedHazard.reviewedOn}):\n\nBEFORE:\n• ${matchedHazard.before.slice(0, 2).join('\n• ')}\n\nDURING:\n• ${matchedHazard.during.slice(0, 2).join('\n• ')}\n\nAFTER:\n• ${matchedHazard.after.slice(0, 2).join('\n• ')}\n\nSource: ${matchedHazard.sourceName} (${matchedHazard.sourceUrl})`;
  }

  if (q.includes('family') || q.includes('water') || q.includes('checklist') || q.includes('ready')) {
    const doneCount = checklist.filter((i) => i.completed).length;
    const pct = checklist.length > 0 ? Math.round((doneCount / checklist.length) * 100) : 0;
    return `Household Readiness Summary:\n• Family Size: ${totalMembers} (${family.adults || 0} Adults, ${family.olderAdults || 0} Seniors 60+, ${family.children || 0} Children)\n• 3-Day Drinking Water Requirement: ${waterLitres} Litres\n• Checklist Progress: ${doneCount}/${checklist.length} tasks completed (${pct}%).`;
  }

  if (q.includes('kit') || q.includes('expir') || q.includes('medical') || q.includes('supply')) {
    if (kitItems.length === 0) {
      return `Your Emergency & Medical Kit currently has 0 items because you control what goes into it. Open the "Emergency & Medical Kit" tab to add your medicines and supplies—the automated expiry scanner will monitor 30-day and 7-day replacement dates for you.`;
    }
    const remLines =
      expiryReminders.length > 0
        ? `\n\nAutomated Expiry Scanner Alerts:\n${expiryReminders.map((r) => `• [${r.tier}] ${r.message}`).join('\n')}`
        : '\n\nAll tracked items are currently within safe validity dates.';
    return `Emergency & Medical Kit Status:\n• Total Items Tracked: ${kitItems.length}\n• Flagged Items: ${expiryReminders.length}${remLines}`;
  }

  return `I checked your unified ${cityProfile.city} profile, NDMA guides, shelters, and expiry scanner. Try asking about upcoming alerts, nearby shelters, SOS check-ins, Flood, Heatwaves, Coldwaves, Droughts, Thunderstorms, Landslides, Earthquakes, Fire, or your family kit.`;
}

// ============================================================================
// 4. UPCOMING DISASTER ALERTS ENGINE (SEASONAL + CAMPUS BROADCASTS + SIMULATOR)
// ============================================================================

function playAlertTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    [0, 0.22].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now + offset);
      osc.frequency.exponentialRampToValueAtTime(660, now + offset + 0.16);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.14, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.19);
    });
  } catch (e) {
    // Ignore audio restrictions
  }
}

function triggerBrowserPushNotification(title, body) {
  try {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  } catch (e) {
    // Ignore unsupported Notification contexts
  }
}

function getUpcomingAlertsForCity(cityProfile) {
  const month = new Date().getMonth();
  const city = cityProfile.city;
  const state = cityProfile.state;
  const primaries = cityProfile.primaryHazards || ['flood', 'heatwaves'];
  const alerts = [];

  if (month === 11 || month === 0 || month === 1) {
    if (primaries.includes('coldwaves')) {
      alerts.push({
        id: `alert-winter-cold-${city}`,
        hazardId: 'coldwaves',
        severity: 'Orange',
        timeframe: 'Next 24–72 Hours',
        title: `IMD Coldwave & Dense Fog Warning — ${city}`,
        description: `Minimum temperatures in ${city}, ${state} are forecast to dip sharply overnight with dense morning fog. Keep warm layers ready, protect seniors (60+), and avoid indoor coal/angithi heating.`,
        source: 'IMD Seasonal Watch'
      });
    } else {
      alerts.push({
        id: `alert-winter-local-${city}`,
        hazardId: primaries[0],
        severity: 'Yellow',
        timeframe: 'Upcoming 3–5 Days',
        title: `Weather & Local Hazard Watch — ${city}`,
        description: `Monitor district SACHET bulletins for ${primaries[0]} and winter inversion/fog conditions around ${city}. Verify your 3-day emergency kit.`,
        source: 'NDMA SACHET Advisory'
      });
    }
  } else if (month >= 2 && month <= 4) {
    if (primaries.includes('heatwaves')) {
      alerts.push({
        id: `alert-summer-heat-${city}`,
        hazardId: 'heatwaves',
        severity: 'Red',
        timeframe: 'Next 48 Hours',
        title: `Severe Heatwave (Loo) Alert — ${city}`,
        description: `Peak afternoon temperatures in ${city} are projected to cross 42°C–45°C. Avoid outdoor activity between 12 PM–4 PM and keep ORS & cold packs stocked.`,
        source: 'IMD Heatwave Warning'
      });
    }
    if (primaries.includes('thunderstorms')) {
      alerts.push({
        id: `alert-premonsoon-storm-${city}`,
        hazardId: 'thunderstorms',
        severity: 'Orange',
        timeframe: 'Next 24–48 Hours',
        title: `Pre-Monsoon Squall & Lightning Alert — ${city}`,
        description: `Convective thunderstorm gusts (40–60 km/h) and lightning expected across parts of ${state}. Secure terrace items and unplug sensitive electronics.`,
        source: 'IMD Damini / Nowcast'
      });
    }
  } else if (month >= 5 && month <= 8) {
    if (primaries.includes('flood')) {
      alerts.push({
        id: `alert-monsoon-flood-${city}`,
        hazardId: 'flood',
        severity: 'Red',
        timeframe: 'Next 24–48 Hours',
        title: `Heavy Rainfall & Urban Flood Alert — ${city}`,
        description: `Intense monsoon spell forecast over ${city}, ${state}. Waterlogging likely in low-lying areas; elevate electricals and store sealed drinking water.`,
        source: 'IMD / CWC Flood Advisory'
      });
    }
    if (primaries.includes('landslides')) {
      alerts.push({
        id: `alert-monsoon-landslide-${city}`,
        hazardId: 'landslides',
        severity: 'Orange',
        timeframe: 'Next 72 Hours',
        title: `Slope Instability & Landslide Watch — ${city}`,
        description: `Saturated hill slopes near ${city} increase mudslide and rockfall risk. Avoid non-essential mountain road travel during heavy downpours.`,
        source: 'GSI / NDMA Landslide Watch'
      });
    }
  } else {
    const postHazard = primaries.includes('flood')
      ? 'flood'
      : primaries.includes('thunderstorms')
      ? 'thunderstorms'
      : primaries[0];
    alerts.push({
      id: `alert-postmonsoon-${city}`,
      hazardId: postHazard,
      severity: 'Orange',
      timeframe: 'Upcoming 48–72 Hours',
      title: `Post-Monsoon Weather Advisory — ${city}`,
      description: `Changing wind patterns and localized storms may impact ${city}, ${state}. Review your ${postHazard} safety checklist and emergency contacts.`,
      source: 'IMD Regional Bulletin'
    });
  }

  if (cityProfile.seismicZone.includes('IV') || cityProfile.seismicZone.includes('V')) {
    alerts.push({
      id: `alert-seismic-${city}`,
      hazardId: 'earthquakes',
      severity: 'Yellow',
      timeframe: 'Ongoing High-Risk Zone',
      title: `Seismic ${cityProfile.seismicZone} Preparedness Advisory — ${city}`,
      description: `${city} lies in high-risk Seismic ${cityProfile.seismicZone}. Because earthquakes strike without prior warning, keep bedside shoes, torch, whistle, and Drop-Cover-Hold drills updated.`,
      source: 'NCS / NDMA Seismic Watch'
    });
  }

  const secondaryHazardId =
    primaries.find((hid) => !alerts.some((a) => a.hazardId === hid)) || 'fire';
  const secondaryGuide = HAZARD_GUIDES.find((h) => h.id === secondaryHazardId) || HAZARD_GUIDES[0];

  if (alerts.length < 2) {
    alerts.push({
      id: `alert-secondary-${secondaryHazardId}-${city}`,
      hazardId: secondaryHazardId,
      severity: 'Yellow',
      timeframe: 'Upcoming 5–7 Days',
      title: `Upcoming ${secondaryGuide.name} Readiness Watch — ${city}`,
      description: `${secondaryGuide.name} is a key local hazard for ${city}, ${state}. Verify your ${secondaryGuide.name} medical supplies and household checklist before conditions escalate.`,
      source: `Local District EOC (${cityProfile.deocPhone || '1077'})`
    });
  }

  return alerts;
}

// ============================================================================
// 5. HAZARD-SPECIFIC MEDICAL & SURVIVAL KIT BLUEPRINTS + CHECKLIST GENERATORS
// ============================================================================

const DEFAULT_FAMILY = {
  adults: 2,
  olderAdults: 1,
  children: 1
};

function getRelativeDateString(daysOffset) {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
}

function getHazardKitBlueprints(hazardId, family) {
  const totalMembers = Math.max(
    1,
    (family.adults || 0) + (family.olderAdults || 0) + (family.children || 0)
  );
  const seniors = family.olderAdults || 0;
  const children = family.children || 0;

  const blueprints = {
    flood: [
      { name: 'ORS & Electrolyte Rehydration Sachets', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: `${totalMembers * 4} Packets`, expiry: getRelativeDateString(240), notes: 'Prevents dehydration from waterborne stomach infections during floods.' },
      { name: 'Antifungal Skin Cream & Antiseptic Solution (Betadine)', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: `${Math.max(2, Math.ceil(totalMembers / 2))} Tubes`, expiry: getRelativeDateString(300), notes: 'Treats skin/foot infections caused by wading in contaminated floodwater.' },
      { name: 'Chlorine / Water Purification Tablets', kitGroup: 'Medical & First-Aid Supplies', category: 'Water & Food', quantity: `${totalMembers * 15} Tablets`, expiry: getRelativeDateString(365), notes: 'Disinfects drinking water when municipal supply is turbid.' },
      { name: 'Waterproof Document Zip-Lock Pouch + LED Torch', kitGroup: 'Disaster Survival Gear', category: 'Tools & Documents', quantity: '1 Set', expiry: '', notes: 'Protects Aadhaar, medical prescriptions, and provides power-outage lighting.' },
      { name: 'Sealed Drinking Water Reserve (3-Day Supply)', kitGroup: 'Disaster Survival Gear', category: 'Water & Food', quantity: `${totalMembers * 9} Litres`, expiry: getRelativeDateString(180), notes: `Scaled for ${totalMembers} family member(s) × 3L/day × 3 days.` }
    ],
    heatwaves: [
      { name: 'ORS Sachets & Glucose Electrolyte Powder', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: `${totalMembers * 5} Packets`, expiry: getRelativeDateString(210), notes: 'Immediate oral rehydration during extreme heat & Loo wind exposure.' },
      { name: 'Instant Cold Packs & Digital Body Thermometer', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: `${Math.max(2, totalMembers)} Packs + 1 Unit`, expiry: getRelativeDateString(400), notes: 'Apply to neck, armpits, and groin for rapid cooling in heat exhaustion.' },
      { name: 'Broad-Spectrum Sunscreen (SPF 50+) & Calamine Lotion', kitGroup: 'Medical & First-Aid Supplies', category: 'Hygiene & Safety', quantity: '2 Bottles', expiry: getRelativeDateString(270), notes: 'Protects against severe sunburn and prickly heat rashes.' },
      { name: 'Insulated Vacuum Water Flasks & Cotton Cooling Gamchas', kitGroup: 'Disaster Survival Gear', category: 'Water & Food', quantity: `${totalMembers} Sets`, expiry: '', notes: 'Keeps water cool outdoors and covers head/neck between 12 PM–4 PM.' }
    ],
    coldwaves: [
      { name: 'Prescribed Respiratory Inhalers / Cardiac & BP Meds (10-Day)', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: seniors > 0 ? `${seniors * 10}-Day Senior Supply` : '1 Family Pack', expiry: getRelativeDateString(150), notes: 'Coldwaves trigger bronchospasm and blood-pressure spikes in seniors.' },
      { name: 'Petroleum Jelly, Heavy Skin Moisturizer & Lip Balm', kitGroup: 'Medical & First-Aid Supplies', category: 'Hygiene & Safety', quantity: `${Math.max(2, Math.ceil(totalMembers / 2))} Jars`, expiry: getRelativeDateString(365), notes: 'Prevents painful skin cracking and windburn in dry winter air.' },
      { name: 'Emergency Foil Thermal Blankets & Woollen Socks', kitGroup: 'Disaster Survival Gear', category: 'Hygiene & Safety', quantity: `${totalMembers} Sets`, expiry: '', notes: 'Retains up to 90% body heat during sub-zero nights or power failures.' },
      { name: 'Air-Activated Hand/Foot Warmers & Thermos Flask', kitGroup: 'Disaster Survival Gear', category: 'Tools & Documents', quantity: `${totalMembers * 2} Warmers + 1 Flask`, expiry: getRelativeDateString(320), notes: 'Safe heat retention without indoor coal/angithi carbon monoxide risk.' }
    ],
    droughts: [
      { name: 'Liquid Chlorine / Water Purification Drops & ORS', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: '2 Bottles + 10 ORS', expiry: getRelativeDateString(290), notes: 'Ensures tanker or stored borewell water is safe from waterborne pathogens.' },
      { name: 'Alcohol-Based Hand Sanitizer & Biodegradable Wet Wipes', kitGroup: 'Medical & First-Aid Supplies', category: 'Hygiene & Safety', quantity: `${totalMembers} Packs`, expiry: getRelativeDateString(300), notes: 'Maintains personal hygiene when tap water is strictly rationed.' },
      { name: 'Food-Grade Collapsible Water Jerrycans (20L)', kitGroup: 'Disaster Survival Gear', category: 'Water & Food', quantity: `${Math.max(2, Math.ceil(totalMembers / 2))} Cans`, expiry: '', notes: 'Hygienic storage for municipal water tanker distributions.' }
    ],
    thunderstorms: [
      { name: 'First-Aid Trauma Dressing, Sterile Gauze & Antiseptic', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: '1 Comprehensive Box', expiry: getRelativeDateString(330), notes: 'For cuts/bruises caused by flying debris or shattered window glass.' },
      { name: 'Surge-Protected 10,000 mAh Power Bank & Solar/LED Lantern', kitGroup: 'Disaster Survival Gear', category: 'Lighting & Power', quantity: '2 Units', expiry: '', notes: 'Keeps phones charged while main electrical appliances are unplugged.' },
      { name: 'Battery-Operated AM/FM Weather Radio + Extra AA Cells', kitGroup: 'Disaster Survival Gear', category: 'Lighting & Power', quantity: '1 Radio + 4 Cells', expiry: getRelativeDateString(365), notes: 'Receives IMD storm alerts when cellular towers lose power.' }
    ],
    landslides: [
      { name: 'N95 Respirator Dust Masks & Saline Eye Wash Drops', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: `${totalMembers * 3} Masks + 2 Bottles`, expiry: getRelativeDateString(340), notes: 'Protects lungs and eyes from thick landslide mud/rock dust.' },
      { name: 'Compression Trauma Bandages, Splint & Antiseptic Wipes', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: '1 Trauma Pouch', expiry: getRelativeDateString(310), notes: 'Essential immediate care for sprains, fractures, and lacerations.' },
      { name: 'High-Decibel Rescue Whistle, Headlamp & Sturdy Grip Shoes', kitGroup: 'Disaster Survival Gear', category: 'Tools & Documents', quantity: `${totalMembers} Whistles + 2 Lamps`, expiry: '', notes: 'Enables rapid uphill evacuation and rescue signalling if trapped.' }
    ],
    earthquakes: [
      { name: 'Roll-Up Fracture Splint, Triangular Bandages & Pain Relief', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: '1 Trauma Kit', expiry: getRelativeDateString(350), notes: 'Immobilizes limb injuries caused by falling shelves or masonry.' },
      { name: 'N95 Dust Masks & 7-Day Essential Prescription Medicines', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: `${totalMembers * 3} Masks + Meds`, expiry: getRelativeDateString(180), notes: 'Filters concrete/plaster dust after tremors and covers pharmacy closures.' },
      { name: 'Heavy-Duty Work Gloves, Pry/Multi-Tool & Rescue Whistle', kitGroup: 'Disaster Survival Gear', category: 'Tools & Documents', quantity: '2 Pairs + 1 Tool', expiry: '', notes: 'Protects hands when clearing broken glass or rubble safely.' }
    ],
    fire: [
      { name: 'Sterile Hydrogel Burn Dressings & Silver Sulfadiazine Cream', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: '4 Dressings + 2 Tubes', expiry: getRelativeDateString(290), notes: 'Cools and protects thermal burns without sticking to skin.' },
      { name: 'N95 / Smoke-Filter Masks & Sterile Saline Eyewash', kitGroup: 'Medical & First-Aid Supplies', category: 'Medical & First Aid', quantity: `${totalMembers * 2} Masks + 2 Bottles`, expiry: getRelativeDateString(320), notes: 'Reduces particulate smoke inhalation and flushes irritated eyes.' },
      { name: 'ISI-Marked Fibreglass Fire Blanket & ABC Fire Extinguisher', kitGroup: 'Disaster Survival Gear', category: 'Tools & Documents', quantity: '1 Blanket + 1 Cylinder', expiry: getRelativeDateString(365), notes: 'Smothers kitchen oil/LPG fires or wraps around a person to escape.' }
    ]
  };

  const items = [...(blueprints[hazardId] || blueprints.flood)];

  if (seniors > 0) {
    items.push({
      name: `Senior Care Pack (${seniors} Adult 60+): 7-Day Daily Meds & BP/Sugar Log`,
      kitGroup: 'Medical & First-Aid Supplies',
      category: 'Medical & First Aid',
      quantity: `${seniors} Pouch(es)`,
      expiry: getRelativeDateString(120),
      notes: 'Keep spare spectacles, hearing-aid batteries, and doctor contact card inside.'
    });
  }
  if (children > 0) {
    items.push({
      name: `Pediatric First-Aid (${children} Child): Liquid Paracetamol, Band-Aids & ID Tag`,
      kitGroup: 'Medical & First-Aid Supplies',
      category: 'Medical & First Aid',
      quantity: `${children} Kit(s)`,
      expiry: getRelativeDateString(200),
      notes: 'Includes waterproof parent phone & blood-group wristband for evacuation.'
    });
  }

  return items;
}

function generateHazardChecklistItems(hazardId, cityProfile, family) {
  const guide = HAZARD_GUIDES.find((h) => h.id === hazardId) || HAZARD_GUIDES[0];
  const totalMembers = Math.max(
    1,
    (family.adults || 0) + (family.olderAdults || 0) + (family.children || 0)
  );
  const waterLitres = totalMembers * 9;
  const items = [];

  items.push({
    id: `base-water-${hazardId}`,
    phase: 'Before',
    hazardId,
    label: `Store ${waterLitres} litres of clean drinking water (${totalMembers} members × 3L/day × 3 days) for ${guide.name} readiness`,
    completed: false,
    isCustom: false
  });

  items.push({
    id: `base-city-${hazardId}`,
    phase: 'Before',
    hazardId,
    label: `Verify ${cityProfile.city} ward/district safe shelter route & save DEOC helpline (${cityProfile.deocPhone || '1077'}) for ${guide.name}`,
    completed: false,
    isCustom: false
  });

  guide.before.forEach((step, idx) => {
    items.push({ id: `hz-${hazardId}-before-${idx}`, phase: 'Before', hazardId, label: step, completed: false, isCustom: false });
  });
  guide.during.forEach((step, idx) => {
    items.push({ id: `hz-${hazardId}-during-${idx}`, phase: 'During', hazardId, label: step, completed: false, isCustom: false });
  });
  guide.after.forEach((step, idx) => {
    items.push({ id: `hz-${hazardId}-after-${idx}`, phase: 'After', hazardId, label: step, completed: false, isCustom: false });
  });

  if ((family.olderAdults || 0) > 0) {
    items.push({
      id: `fam-senior-${hazardId}`,
      phase: 'Before',
      hazardId,
      label: `Prepare 7-day medicines, mobility aid & ${guide.name} care plan for ${family.olderAdults} older adult(s) (60+)`,
      completed: false,
      isCustom: false
    });
  }

  if ((family.children || 0) > 0) {
    items.push({
      id: `fam-child-${hazardId}`,
      phase: 'Before',
      hazardId,
      label: `Pack waterproof emergency ID card (name, parent phone, blood group) for ${family.children} child(ren)`,
      completed: false,
      isCustom: false
    });
  }

  return items;
}

// Keep Medical Kit completely empty by default so the user adds their own supplies
const DEFAULT_KIT_ITEMS = [];

// ============================================================================
// 6. FIRST SCREEN: LOGIN, ANY-INDIAN-CITY/PIN & HOUSEHOLD SYNC GATE
// ============================================================================

function LoginScreen({ theme, onToggleTheme, onCompleteLogin }) {
  const isDark = theme === 'dark';
  const [name, setName] = useState('');
  const [contactId, setContactId] = useState('');
  const [role, setRole] = useState('student_household');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [syncCodeInput, setSyncCodeInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const citySuggestions = useMemo(() => {
    const q = city.trim().toLowerCase();
    if (!q) return [];
    return INDIAN_CITIES_DATA.filter(
      (c) => c.city.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [city]);

  const pinDetected = useMemo(() => resolvePinCodeToLocation(city), [city]);
  const hasCityInput = city.trim().length > 0;

  const previewProfile = useMemo(() => {
    if (!hasCityInput) return null;
    if (pinDetected) {
      return getCityHazardProfile(pinDetected.city, pinDetected.state);
    }
    return getCityHazardProfile(city, stateName || 'Delhi (NCT)');
  }, [city, stateName, hasCityInput, pinDetected]);

  const handleCityInputChange = (val) => {
    setCity(val);
    const pinMatch = resolvePinCodeToLocation(val);
    if (pinMatch) {
      setStateName(pinMatch.state);
      return;
    }
    const exactCity = INDIAN_CITIES_DATA.find(
      (c) => c.city.toLowerCase() === val.trim().toLowerCase()
    );
    if (exactCity) setStateName(exactCity.state);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !stateName) return;
    const resolvedCity = pinDetected ? pinDetected.city : city.trim();
    const resolvedState = pinDetected ? pinDetected.state : stateName;

    onCompleteLogin({
      name: name.trim(),
      contactId: contactId.trim(),
      role,
      city: resolvedCity,
      state: resolvedState,
      pinCode: pinDetected?.pinCode || '',
      syncCode: syncCodeInput.trim().toUpperCase() || generateSyncCode()
    });
  };

  const handleQuickDemo = () => {
    onCompleteLogin({
      name: name.trim() || 'Citizen Guest',
      contactId: contactId.trim() || 'demo@india.prepared',
      role,
      city: (pinDetected ? pinDetected.city : city.trim()) || 'Mathura',
      state: (pinDetected ? pinDetected.state : stateName) || 'Uttar Pradesh',
      pinCode: pinDetected?.pinCode || '281001',
      syncCode: syncCodeInput.trim().toUpperCase() || generateSyncCode()
    });
  };

  return (
    <div
      className={`relative min-h-screen overflow-hidden flex flex-col justify-between p-4 sm:p-6 transition-colors duration-300 ${
        isDark
          ? 'bg-slate-950 text-slate-100'
          : 'bg-gradient-to-br from-sky-50 via-white to-indigo-50 text-slate-900'
      }`}
    >
      {/* Creative Ambient Background Orbs */}
      <div className="pointer-events-none absolute -top-28 -left-28 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl" />

      {/* Top Bar */}
      <div className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/25">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-indigo-300 bg-clip-text text-transparent">
              Disaster Preparedness
            </div>
            <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              All-in-One Indian Local Hazard, Alert & Family Readiness Platform
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer backdrop-blur-md ${
            isDark
              ? 'bg-slate-900/80 border-slate-700 text-amber-300 hover:bg-slate-800'
              : 'bg-white/80 border-slate-200 text-slate-700 hover:bg-slate-100 shadow-xs'
          }`}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>

      {/* Main Centered Login Card + Creative Hazard Radar Preview */}
      <div className="relative z-10 max-w-5xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
        <form
          onSubmit={handleSubmit}
          className={`lg:col-span-3 rounded-3xl border p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-5 ${
            isDark
              ? 'bg-slate-900/85 border-slate-800 shadow-black/40'
              : 'bg-white/90 border-white/80 shadow-blue-900/10'
          }`}
        >
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-blue-600/15 to-indigo-600/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <MapPin className="w-3.5 h-3.5" />
              Enter Any Indian City, Town or 6-Digit PIN Code
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight pt-1">
              Build Your Family Safety Shield
            </h1>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Enter your city or PIN code to unlock local hazard alerts, shelters, SOS check-ins, and your custom emergency kit—all unified in one app.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">Your Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-white placeholder-slate-500'
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Household Sync Code (Optional)</label>
              <input
                type="text"
                value={syncCodeInput}
                onChange={(e) => setSyncCodeInput(e.target.value.toUpperCase())}
                placeholder="Join family e.g., IND-7K4P"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 transition uppercase ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-white placeholder-slate-500'
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <label className="block text-xs font-bold mb-1.5">Your City / Town / PIN Code *</label>
              <input
                type="text"
                required
                value={city}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => handleCityInputChange(e.target.value)}
                placeholder="Type city or 6-digit PIN..."
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-white placeholder-slate-500'
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
              {pinDetected && (
                <div className="mt-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  PIN {pinDetected.pinCode} matched: {pinDetected.city}, {pinDetected.state}
                </div>
              )}

              {showSuggestions && citySuggestions.length > 0 && (
                <div
                  className={`absolute z-20 left-0 right-0 mt-1 rounded-xl border shadow-xl overflow-hidden ${
                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                  }`}
                >
                  {citySuggestions.map((item) => (
                    <button
                      key={`${item.city}-${item.state}`}
                      type="button"
                      onMouseDown={() => {
                        setCity(item.city);
                        setStateName(item.state);
                        setShowSuggestions(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between cursor-pointer ${
                        isDark ? 'hover:bg-slate-700' : 'hover:bg-blue-50'
                      }`}
                    >
                      <span className="font-semibold">{item.city}</span>
                      <span className="opacity-70">{item.state}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">State / Union Territory *</label>
              <select
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              >
                <option value="" disabled>
                  Select State / UT...
                </option>
                {INDIAN_STATES_AND_UTS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Persona / Role Selection: Student Household vs Campus Safety Club */}
          <div>
            <label className="block text-xs font-bold mb-1.5">Select Your Profile Mode</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('student_household')}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition cursor-pointer ${
                  role === 'student_household'
                    ? 'bg-blue-600/15 border-blue-500 ring-2 ring-blue-500/20'
                    : isDark
                    ? 'bg-slate-800/70 border-slate-700 hover:border-slate-600'
                    : 'bg-slate-50 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    role === 'student_household'
                      ? 'bg-blue-600 text-white'
                      : isDark
                      ? 'bg-slate-700 text-slate-300'
                      : 'bg-white text-blue-600 border border-slate-200'
                  }`}
                >
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold">Student Household</div>
                  <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Home, hostel & family safety
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole('campus_safety_club')}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition cursor-pointer ${
                  role === 'campus_safety_club'
                    ? 'bg-indigo-600/15 border-indigo-500 ring-2 ring-indigo-500/20'
                    : isDark
                    ? 'bg-slate-800/70 border-slate-700 hover:border-slate-600'
                    : 'bg-slate-50 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    role === 'campus_safety_club'
                      ? 'bg-indigo-600 text-white'
                      : isDark
                      ? 'bg-slate-700 text-slate-300'
                      : 'bg-white text-indigo-600 border border-slate-200'
                  }`}
                >
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold">Campus Safety Club</div>
                  <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Broadcast campus alerts & drills
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Enter Preparedness Dashboard</span>
            </button>

            <button
              type="button"
              onClick={handleQuickDemo}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border font-semibold text-sm transition cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Quick Guest Demo</span>
            </button>
          </div>
        </form>

        {/* Right: Creative Interactive City Hazard Radar */}
        <div
          className={`lg:col-span-2 rounded-3xl border p-6 flex flex-col justify-between space-y-5 relative overflow-hidden shadow-2xl ${
            isDark
              ? 'bg-gradient-to-br from-slate-900 via-blue-950/70 to-indigo-950/60 border-slate-800'
              : 'bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white border-blue-500'
          }`}
        >
          <svg
            viewBox="0 0 220 220"
            className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 opacity-15"
            fill="none"
          >
            <circle cx="110" cy="110" r="35" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="110" cy="110" r="70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="110" cy="110" r="105" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          {previewProfile ? (
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-90">
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  Live Hazard Radar
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
                  Seismic {previewProfile.seismicZone}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold">{previewProfile.city}</h2>
                <p className="text-xs opacity-85">{previewProfile.state}, India</p>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                {previewProfile.note}
              </p>

              <div className="space-y-2 pt-1">
                <div className="text-xs font-bold uppercase tracking-wider opacity-85">
                  Detected Local Hazards
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {previewProfile.primaryHazards.map((hid) => {
                    const guide = HAZARD_GUIDES.find((h) => h.id === hid);
                    if (!guide) return null;
                    return (
                      <div
                        key={hid}
                        className="rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-2 flex items-center gap-2 text-xs font-semibold"
                      >
                        {renderHazardIcon(guide.iconName, 'w-4 h-4 shrink-0')}
                        <span>{guide.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="relative z-10 flex-1 flex flex-col justify-center space-y-4 py-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <Radio className="w-7 h-7 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-widest opacity-80">
                  All-India Hazard Radar Ready
                </span>
                <h2 className="text-2xl font-extrabold leading-tight">
                  Type Your City or PIN to Scan Local Risks
                </h2>
                <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
                  Enter any city, town, or 6-digit Indian PIN code to map its seismic zone, shelters, seasonal warnings, and 8-hazard safety guides.
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2 pt-2">
                {HAZARD_GUIDES.map((h) => (
                  <div
                    key={h.id}
                    title={h.name}
                    className="rounded-xl bg-white/10 border border-white/15 p-2 flex flex-col items-center gap-1 text-[10px] font-semibold"
                  >
                    {renderHazardIcon(h.iconName, 'w-4 h-4')}
                    <span className="truncate max-w-full">{h.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="relative z-10 pt-4 border-t border-white/15 text-xs opacity-90 space-y-1">
            <div className="font-bold">Unified All-in-One Engine Included:</div>
            <div>• Family Sync Code & Campus Club Broadcasts</div>
            <div>• 30-Day & 7-Day Medical Kit Expiry Scanner</div>
            <div>• Nearby Shelters & One-Tap GPS SOS Beacon</div>
          </div>
        </div>
      </div>

      <div className={`relative z-10 max-w-5xl w-full mx-auto text-center text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
        Unified frontend + built-in offline-first backend store. All household records, broadcasts, and check-ins persist automatically.
      </div>
    </div>
  );
}

// ============================================================================
// 7. SHARED DISASTER SELECTOR BAR & NAVIGATION 1: DASHBOARD & PREPARE VIEW
// ============================================================================

function DisasterSelectorBanner({ theme, cityProfile, selectedHazardId, onSelectHazard, subtitle }) {
  const isDark = theme === 'dark';
  const activeGuide = HAZARD_GUIDES.find((h) => h.id === selectedHazardId) || HAZARD_GUIDES[0];
  const isLocalHighRisk = cityProfile.primaryHazards.includes(selectedHazardId);

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Active Selected Disaster
            </span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                isLocalHighRisk
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30'
                  : 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30'
              }`}
            >
              {activeGuide.name} {isLocalHighRisk ? `• High Risk in ${cityProfile.city}` : `• ${cityProfile.city}`}
            </span>
          </div>
          {subtitle && (
            <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {HAZARD_GUIDES.map((hazard) => {
          const isSelected = hazard.id === selectedHazardId;
          const isLocal = cityProfile.primaryHazards.includes(hazard.id);
          return (
            <button
              key={hazard.id}
              type="button"
              onClick={() => onSelectHazard(hazard.id)}
              className={`rounded-xl border px-2.5 py-2 flex items-center justify-center gap-1.5 text-xs font-semibold transition cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : isDark
                  ? 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-blue-500'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400'
              }`}
            >
              {renderHazardIcon(hazard.iconName, 'w-3.5 h-3.5 shrink-0')}
              <span className="truncate">{hazard.name}</span>
              {isLocal && !isSelected && (
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" title="Local High Risk" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DashboardAndPrepareView({
  theme,
  activeRole,
  cityProfile,
  selectedHazardId,
  onSelectHazard,
  upcomingAlerts,
  onPrepareFromAlert,
  onSimulateAlert,
  onPublishCampusBroadcast,
  onDeleteCampusBroadcast,
  checklist,
  kitItems,
  expiryReminders,
  family,
  onAddStepsToChecklist,
  onNavigateTab
}) {
  const isDark = theme === 'dark';
  const [guideSearch, setGuideSearch] = useState('');

  // Campus Safety Club Broadcast Composer State (RBAC feature)
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastDesc, setBroadcastDesc] = useState('');
  const [broadcastHazard, setBroadcastHazard] = useState(selectedHazardId || 'fire');
  const [broadcastSeverity, setBroadcastSeverity] = useState('Orange');
  const [broadcastTimeframe, setBroadcastTimeframe] = useState('Next 6–12 Hours');

  const activeGuide = useMemo(
    () => HAZARD_GUIDES.find((h) => h.id === selectedHazardId) || HAZARD_GUIDES[0],
    [selectedHazardId]
  );

  const filteredGuides = useMemo(() => {
    const q = guideSearch.trim().toLowerCase();
    if (!q) return HAZARD_GUIDES;
    return HAZARD_GUIDES.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.localContext.toLowerCase().includes(q)
    );
  }, [guideSearch]);

  const activeChecklist = useMemo(
    () => checklist.filter((c) => c.hazardId === selectedHazardId || c.isCustom),
    [checklist, selectedHazardId]
  );
  const completedCount = activeChecklist.filter((c) => c.completed).length;
  const checklistPct =
    activeChecklist.length > 0 ? Math.round((completedCount / activeChecklist.length) * 100) : 0;

  const activeKitItems = useMemo(
    () => kitItems.filter((k) => k.hazardId === selectedHazardId || k.isCustom),
    [kitItems, selectedHazardId]
  );
  const totalFamilyMembers = (family.adults || 0) + (family.olderAdults || 0) + (family.children || 0);
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (checklistPct / 100) * ringCircumference;

  const handleBroadcastSubmit = (e) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastDesc.trim()) return;
    onPublishCampusBroadcast({
      hazardId: broadcastHazard,
      severity: broadcastSeverity,
      timeframe: broadcastTimeframe.trim() || 'Immediate',
      title: broadcastTitle.trim(),
      description: broadcastDesc.trim()
    });
    setBroadcastTitle('');
    setBroadcastDesc('');
  };

  return (
    <div className="space-y-6">
      {/* Creative Local Hazard Alert Hero Banner with Live Circular Readiness Gauge */}
      <div
        className={`relative overflow-hidden rounded-3xl border p-5 sm:p-6 shadow-md ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border-slate-800'
            : 'bg-gradient-to-br from-white via-blue-50/70 to-indigo-100/60 border-blue-200/80'
        }`}
      >
        <div className="pointer-events-none absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-blue-500/10 blur-2xl" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30">
                <AlertTriangle className="w-3.5 h-3.5" />
                Local Hazard Advisory • {cityProfile.city}, {cityProfile.state}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                Seismic {cityProfile.seismicZone}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                  activeRole === 'campus_safety_club'
                    ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30'
                    : 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/30'
                }`}
              >
                {activeRole === 'campus_safety_club' ? (
                  <>
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Campus Safety Club Coordinator</span>
                  </>
                ) : (
                  <>
                    <Home className="w-3.5 h-3.5" />
                    <span>Student Household Mode</span>
                  </>
                )}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Stay Ready for Local Hazards in {cityProfile.city}
            </h2>
            <p className={`text-sm max-w-3xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {cityProfile.note}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {cityProfile.primaryHazards.map((hid) => {
                const g = HAZARD_GUIDES.find((h) => h.id === hid);
                if (!g) return null;
                const isActive = selectedHazardId === hid;
                return (
                  <button
                    key={hid}
                    type="button"
                    onClick={() => onSelectHazard(hid)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-sm'
                        : isDark
                        ? 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-blue-500'
                        : 'bg-white/90 border-slate-200 text-slate-800 hover:border-blue-400'
                    }`}
                  >
                    {renderHazardIcon(g.iconName, 'w-3.5 h-3.5')}
                    <span>{g.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Creative Circular Readiness Ring */}
          <div
            className={`shrink-0 rounded-2xl border p-4 flex items-center gap-4 backdrop-blur-md ${
              isDark ? 'bg-slate-900/75 border-slate-700/80' : 'bg-white/80 border-blue-200/70'
            }`}
          >
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                <circle
                  cx="48"
                  cy="48"
                  r={ringRadius}
                  strokeWidth="8"
                  fill="none"
                  className={isDark ? 'stroke-slate-800' : 'stroke-slate-200'}
                />
                <circle
                  cx="48"
                  cy="48"
                  r={ringRadius}
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="stroke-emerald-500 transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold leading-none">{checklistPct}%</span>
                <span className="text-[10px] font-semibold opacity-70 mt-0.5">Ready</span>
              </div>
            </div>
            <div className="space-y-1 text-xs">
              <div className="font-bold text-sm">{activeGuide.name} Score</div>
              <div className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                {completedCount}/{activeChecklist.length} tasks done
              </div>
              <div className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                {activeKitItems.length} kit item(s) added
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RBAC Feature: Campus Safety Club Live Alert & Drill Broadcaster */}
      {activeRole === 'campus_safety_club' && (
        <form
          onSubmit={handleBroadcastSubmit}
          className={`rounded-2xl border p-5 space-y-4 ${
            isDark
              ? 'bg-indigo-950/30 border-indigo-800/70'
              : 'bg-indigo-50/70 border-indigo-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold flex items-center gap-2 text-indigo-600 dark:text-indigo-300">
                <Megaphone className="w-5 h-5" />
                <span>Campus Safety Club — Live Alert & Hostel Drill Broadcaster</span>
              </h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Coordinator Privilege Active: Publish real-time campus evacuation drills or weather warnings for {cityProfile.city}.
              </p>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-indigo-600 text-white self-start">
              RBAC Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={broadcastHazard}
              onChange={(e) => setBroadcastHazard(e.target.value)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold outline-none ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-indigo-200 text-slate-900'
              }`}
            >
              {HAZARD_GUIDES.map((h) => (
                <option key={h.id} value={h.id}>
                  Hazard: {h.name}
                </option>
              ))}
            </select>

            <select
              value={broadcastSeverity}
              onChange={(e) => setBroadcastSeverity(e.target.value)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold outline-none ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-indigo-200 text-slate-900'
              }`}
            >
              <option value="Red">Severity: Red (Urgent)</option>
              <option value="Orange">Severity: Orange (Be Prepared)</option>
              <option value="Yellow">Severity: Yellow (Drill / Watch)</option>
            </select>

            <input
              type="text"
              value={broadcastTimeframe}
              onChange={(e) => setBroadcastTimeframe(e.target.value)}
              placeholder="Timeframe (e.g., Today 4:00 PM)"
              className={`px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-indigo-200 text-slate-900'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={broadcastTitle}
              onChange={(e) => setBroadcastTitle(e.target.value)}
              placeholder="Alert / Drill Title (e.g., Hostel Block B Fire Evacuation Drill)"
              className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDark ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-indigo-200 text-slate-900'
              }`}
            />
            <input
              type="text"
              required
              value={broadcastDesc}
              onChange={(e) => setBroadcastDesc(e.target.value)}
              placeholder="Action instructions (e.g., Assemble at Main Sports Ground via stairs only)"
              className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDark ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-indigo-200 text-slate-900'
              }`}
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition cursor-pointer"
            >
              <Megaphone className="w-4 h-4" />
              <span>Publish Campus Broadcast</span>
            </button>
          </div>
        </form>
      )}

      {/* Upcoming Disaster Alerts & Early Warnings Panel */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <BellRing className="w-5 h-5 text-red-500" />
              <span>Upcoming Disaster Alerts for {cityProfile.city}</span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-600 dark:text-red-400">
                {upcomingAlerts.length} Active
              </span>
            </h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Color-coded IMD/SACHET warnings + Campus Safety Club broadcasts synced for your city.
            </p>
          </div>

          <button
            type="button"
            onClick={onSimulateAlert}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-sm transition cursor-pointer shrink-0"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Simulate Incoming Alert</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcomingAlerts.map((alertItem) => {
            const hazard = HAZARD_GUIDES.find((h) => h.id === alertItem.hazardId) || HAZARD_GUIDES[0];
            const severityStyles =
              alertItem.severity === 'Red'
                ? isDark
                  ? 'bg-red-950/35 border-red-800/80'
                  : 'bg-red-50/80 border-red-300'
                : alertItem.severity === 'Orange'
                ? isDark
                  ? 'bg-amber-950/30 border-amber-800/70'
                  : 'bg-amber-50/80 border-amber-300'
                : isDark
                ? 'bg-slate-800/70 border-slate-700'
                : 'bg-yellow-50/70 border-yellow-300';

            const badgeStyles =
              alertItem.severity === 'Red'
                ? 'bg-red-600 text-white'
                : alertItem.severity === 'Orange'
                ? 'bg-amber-500 text-white'
                : 'bg-yellow-500 text-slate-950';

            return (
              <div
                key={alertItem.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${severityStyles}`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${badgeStyles}`}>
                      {alertItem.severity} Alert
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-semibold inline-flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        <Clock className="w-3 h-3" />
                        {alertItem.timeframe}
                      </span>
                      {alertItem.isCampusBroadcast && activeRole === 'campus_safety_club' && (
                        <button
                          type="button"
                          onClick={() => onDeleteCampusBroadcast(alertItem.id)}
                          title="Remove campus broadcast"
                          className="text-slate-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400">
                      {renderHazardIcon(hazard.iconName, 'w-4 h-4')}
                    </div>
                    <h4 className="font-bold text-sm leading-snug">{alertItem.title}</h4>
                  </div>

                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {alertItem.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {alertItem.source}
                  </span>
                  <button
                    type="button"
                    onClick={() => onPrepareFromAlert(alertItem.hazardId)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    <span>Prepare Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Dashboard Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab('checklist')}
          className={`text-left rounded-2xl border p-4 transition hover:shadow-md cursor-pointer ${
            isDark ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-blue-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {activeGuide.name} Checklist
            </span>
            <CheckSquare className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold">{checklistPct}%</span>
            <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              ({completedCount}/{activeChecklist.length} tasks)
            </span>
          </div>
          <div className="mt-2 w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${checklistPct}%` }}
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('checklist')}
          className={`text-left rounded-2xl border p-4 transition hover:shadow-md cursor-pointer ${
            isDark ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-blue-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Household Profile
            </span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold">
            {totalFamilyMembers} <span className="text-sm font-medium opacity-75">Members</span>
          </div>
          <p className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {family.adults} Adults • {family.olderAdults} Seniors • {family.children} Children
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('kit')}
          className={`text-left rounded-2xl border p-4 transition hover:shadow-md cursor-pointer ${
            isDark ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-blue-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {activeGuide.name} Medical Kit
            </span>
            <Package className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold">
            {activeKitItems.length} <span className="text-sm font-medium opacity-75">Supplies</span>
          </div>
          <p className={`mt-1 text-xs ${expiryReminders.length > 0 ? 'text-amber-500 font-semibold' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {expiryReminders.length > 0
              ? `${expiryReminders.length} expiry alert(s) flagged`
              : activeKitItems.length === 0
              ? 'Add your own supplies anytime'
              : 'All kit items valid & scanned'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('contacts')}
          className={`text-left rounded-2xl border p-4 transition hover:shadow-md cursor-pointer ${
            isDark ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-blue-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              SOS & Shelters
            </span>
            <PhoneCall className="w-4 h-4 text-rose-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold">
            112 <span className="text-sm font-medium opacity-75">/ {cityProfile.deocPhone || '1077'}</span>
          </div>
          <p className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            One-tap GPS SOS & nearby shelters
          </p>
        </button>
      </div>

      {/* All 8 Hazards Selector & Detailed Before / During / After Guide */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>All 8 Hazard Safety Guides (Before • During • After)</span>
            </h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Selecting a hazard automatically tailors your My Checklist and Emergency & Medical Kit tabs.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={guideSearch}
              onChange={(e) => setGuideSearch(e.target.value)}
              placeholder="Filter 8 hazards..."
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs outline-none focus:ring-2 focus:ring-blue-500 ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                  : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>
        </div>

        {/* 8-Hazard Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {filteredGuides.map((hazard) => {
            const isSelected = hazard.id === activeGuide.id;
            const isLocalRisk = cityProfile.primaryHazards.includes(hazard.id);
            return (
              <button
                key={hazard.id}
                type="button"
                onClick={() => onSelectHazard(hazard.id)}
                className={`relative rounded-xl border p-3 flex flex-col items-center text-center gap-1.5 transition cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                    : isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-blue-400'
                }`}
              >
                {isLocalRisk && (
                  <span
                    className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-red-500/15 text-red-600 dark:text-red-400'
                    }`}
                  >
                    Local Risk
                  </span>
                )}
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isSelected
                      ? 'bg-white/15'
                      : isDark
                      ? 'bg-slate-800 text-blue-400'
                      : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  {renderHazardIcon(hazard.iconName, 'w-5 h-5')}
                </div>
                <span className="text-xs font-bold leading-tight">{hazard.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Hazard Guide Detail Panel */}
        <div
          className={`rounded-2xl border p-5 sm:p-6 space-y-6 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  {renderHazardIcon(activeGuide.iconName, 'w-6 h-6')}
                </div>
                <div>
                  <h4 className="text-xl font-bold flex flex-wrap items-center gap-2">
                    <span>{activeGuide.name} Preparedness Guide</span>
                    {cityProfile.primaryHazards.includes(activeGuide.id) && (
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-600 dark:text-red-400">
                        High Priority in {cityProfile.city}
                      </span>
                    )}
                  </h4>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {activeGuide.tagline}
                  </p>
                </div>
              </div>

              <p className={`text-sm leading-relaxed pt-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <strong>Indian Regional Context:</strong> {activeGuide.localContext}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                <span className={`inline-flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <Clock className="w-3.5 h-3.5" />
                  Reviewed on: <strong>{activeGuide.reviewedOn}</strong>
                </span>
                <a
                  href={activeGuide.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                  <span>{activeGuide.sourceName}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateTab('checklist')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition cursor-pointer"
              >
                <CheckSquare className="w-4 h-4" />
                <span>Open {activeGuide.name} Checklist</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('kit')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-200 hover:border-blue-500'
                    : 'bg-slate-50 border-slate-300 text-slate-800 hover:border-blue-500'
                }`}
              >
                <Package className="w-4 h-4 text-amber-500" />
                <span>Open {activeGuide.name} Medical Kit</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* BEFORE */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between space-y-4 ${
                isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-blue-50/40 border-blue-200/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    <ShieldCheck className="w-4 h-4" />
                    1. Before {activeGuide.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddStepsToChecklist(activeGuide, 'Before')}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    + Sync Phase
                  </button>
                </div>
                <ul className="space-y-2.5">
                  {activeGuide.before.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-blue-600/15 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* DURING */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between space-y-4 ${
                isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-amber-50/50 border-amber-200/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    <AlertTriangle className="w-4 h-4" />
                    2. During {activeGuide.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddStepsToChecklist(activeGuide, 'During')}
                    className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                  >
                    + Sync Phase
                  </button>
                </div>
                <ul className="space-y-2.5">
                  {activeGuide.during.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* AFTER */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between space-y-4 ${
                isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-emerald-50/50 border-emerald-200/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    3. After {activeGuide.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddStepsToChecklist(activeGuide, 'After')}
                    className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    + Sync Phase
                  </button>
                </div>
                <ul className="space-y-2.5">
                  {activeGuide.after.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. NAVIGATION 2: MY CHECKLIST (DISASTER-SYNCED + FAMILY SYNC CODE + PHASES)
// ============================================================================

function ChecklistView({
  theme,
  cityProfile,
  syncCode,
  onCopySyncCode,
  onJoinSyncCode,
  selectedHazardId,
  onSelectHazard,
  family,
  onUpdateFamily,
  checklist,
  onToggleChecklistItem,
  onAddCustomChecklistItem,
  onDeleteChecklistItem,
  onSyncHazardChecklist,
  onResetChecklist
}) {
  const isDark = theme === 'dark';
  const [phaseFilter, setPhaseFilter] = useState('All');
  const [showAllHazards, setShowAllHazards] = useState(false);
  const [newTaskLabel, setNewTaskLabel] = useState('');
  const [newTaskPhase, setNewTaskPhase] = useState('Before');
  const [joinCodeInput, setJoinCodeInput] = useState('');

  const activeGuide = useMemo(
    () => HAZARD_GUIDES.find((h) => h.id === selectedHazardId) || HAZARD_GUIDES[0],
    [selectedHazardId]
  );

  const totalMembers = (family.adults || 0) + (family.olderAdults || 0) + (family.children || 0);
  const waterLitres = Math.max(1, totalMembers) * 9;

  const scopedChecklist = useMemo(() => {
    if (showAllHazards) return checklist;
    return checklist.filter((item) => item.hazardId === selectedHazardId || item.isCustom);
  }, [checklist, selectedHazardId, showAllHazards]);

  const stats = useMemo(() => {
    const calc = (arr) => {
      if (arr.length === 0) return { total: 0, done: 0, pct: 0 };
      const done = arr.filter((i) => i.completed).length;
      return { total: arr.length, done, pct: Math.round((done / arr.length) * 100) };
    };
    return {
      overall: calc(scopedChecklist),
      before: calc(scopedChecklist.filter((i) => i.phase === 'Before')),
      during: calc(scopedChecklist.filter((i) => i.phase === 'During')),
      after: calc(scopedChecklist.filter((i) => i.phase === 'After'))
    };
  }, [scopedChecklist]);

  const visibleItems = useMemo(() => {
    return scopedChecklist.filter((item) => phaseFilter === 'All' || item.phase === phaseFilter);
  }, [scopedChecklist, phaseFilter]);

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskLabel.trim()) return;
    onAddCustomChecklistItem({
      label: newTaskLabel.trim(),
      phase: newTaskPhase,
      hazardId: selectedHazardId
    });
    setNewTaskLabel('');
  };

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    if (!joinCodeInput.trim()) return;
    onJoinSyncCode(joinCodeInput.trim().toUpperCase());
    setJoinCodeInput('');
  };

  return (
    <div className="space-y-6">
      {/* Shared Disaster Selector Bar */}
      <DisasterSelectorBanner
        theme={theme}
        cityProfile={cityProfile}
        selectedHazardId={selectedHazardId}
        onSelectHazard={onSelectHazard}
        subtitle={`Checklist tasks automatically adapt to ${activeGuide.name} safety actions and your ${totalMembers}-member household.`}
      />

      {/* Household Sync Code Bar (Unified Multi-Member Sharing) */}
      <div
        className={`rounded-2xl border p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-blue-50/50 border-blue-200/80'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold flex items-center gap-2">
              <span>Family Sync Workspace Code:</span>
              <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white font-mono tracking-wider">
                {syncCode}
              </span>
              <button
                type="button"
                onClick={onCopySyncCode}
                className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
            </div>
            <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Share this code with family members to sync checklist tasks, household members, and medical kit records.
            </p>
          </div>
        </div>

        <form onSubmit={handleJoinSubmit} className="flex gap-2">
          <input
            type="text"
            value={joinCodeInput}
            onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
            placeholder="Switch code e.g. IND-XXXX"
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono uppercase outline-none focus:ring-2 focus:ring-blue-500 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
            }`}
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
          >
            Sync
          </button>
        </form>
      </div>

      {/* Household Members Configurator */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Household Members & Vulnerability Profile</span>
            </h2>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Adjust family member counts—water reserves, senior medication reminders, and child safety tasks update automatically.
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 text-xs font-bold">
            Total Household: {totalMembers} Member(s) • {waterLitres}L Water Needed
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Adults */}
          <div
            className={`rounded-xl border p-4 flex items-center justify-between ${
              isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm">Adults (18–59)</div>
                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Primary responders
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUpdateFamily({ ...family, adults: Math.max(0, (family.adults || 0) - 1) })}
                className={`w-8 h-8 rounded-lg border font-bold cursor-pointer ${
                  isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                -
              </button>
              <span className="w-6 text-center font-bold">{family.adults || 0}</span>
              <button
                type="button"
                onClick={() => onUpdateFamily({ ...family, adults: (family.adults || 0) + 1 })}
                className={`w-8 h-8 rounded-lg border font-bold cursor-pointer ${
                  isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                +
              </button>
            </div>
          </div>

          {/* Older Adults / Seniors */}
          <div
            className={`rounded-xl border p-4 flex items-center justify-between ${
              isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm">Older Adults (60+)</div>
                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Medicines & mobility
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUpdateFamily({ ...family, olderAdults: Math.max(0, (family.olderAdults || 0) - 1) })}
                className={`w-8 h-8 rounded-lg border font-bold cursor-pointer ${
                  isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                -
              </button>
              <span className="w-6 text-center font-bold">{family.olderAdults || 0}</span>
              <button
                type="button"
                onClick={() => onUpdateFamily({ ...family, olderAdults: (family.olderAdults || 0) + 1 })}
                className={`w-8 h-8 rounded-lg border font-bold cursor-pointer ${
                  isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                +
              </button>
            </div>
          </div>

          {/* Children */}
          <div
            className={`rounded-xl border p-4 flex items-center justify-between ${
              isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Baby className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm">Children (0–17)</div>
                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  ID tags & comfort kit
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUpdateFamily({ ...family, children: Math.max(0, (family.children || 0) - 1) })}
                className={`w-8 h-8 rounded-lg border font-bold cursor-pointer ${
                  isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                -
              </button>
              <span className="w-6 text-center font-bold">{family.children || 0}</span>
              <button
                type="button"
                onClick={() => onUpdateFamily({ ...family, children: (family.children || 0) + 1 })}
                className={`w-8 h-8 rounded-lg border font-bold cursor-pointer ${
                  isDark ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overall & Before / During / After Completion Percentages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: `${activeGuide.name} Readiness`, data: stats.overall, barColor: 'bg-indigo-600', textColor: 'text-indigo-600 dark:text-indigo-400' },
          { title: 'Before Disaster', data: stats.before, barColor: 'bg-blue-600', textColor: 'text-blue-600 dark:text-blue-400' },
          { title: 'During Disaster', data: stats.during, barColor: 'bg-amber-500', textColor: 'text-amber-600 dark:text-amber-400' },
          { title: 'After Disaster', data: stats.after, barColor: 'bg-emerald-600', textColor: 'text-emerald-600 dark:text-emerald-400' }
        ].map((card) => (
          <div
            key={card.title}
            className={`rounded-2xl border p-4 space-y-2 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                {card.title}
              </span>
              <span className={`text-lg font-extrabold ${card.textColor}`}>
                {card.data.pct}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full ${card.barColor} transition-all duration-300`}
                style={{ width: `${card.data.pct}%` }}
              />
            </div>
            <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {card.data.done} of {card.data.total} tasks completed
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Checklist Item Form */}
      <form
        onSubmit={handleCreateTask}
        className={`rounded-2xl border p-4 sm:p-5 flex flex-col md:flex-row gap-3 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <input
          type="text"
          value={newTaskLabel}
          onChange={(e) => setNewTaskLabel(e.target.value)}
          placeholder={`Add a custom ${activeGuide.name} task for your family...`}
          className={`flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
            isDark
              ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
              : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
          }`}
        />

        <select
          value={newTaskPhase}
          onChange={(e) => setNewTaskPhase(e.target.value)}
          className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
            isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
          }`}
        >
          <option value="Before">Phase: Before</option>
          <option value="During">Phase: During</option>
          <option value="After">Phase: After</option>
        </select>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </form>

      {/* Filter Bar & Checklist Items */}
      <div
        className={`rounded-2xl border p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Before', 'During', 'After'].map((ph) => (
              <button
                key={ph}
                type="button"
                onClick={() => setPhaseFilter(ph)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  phaseFilter === ph
                    ? 'bg-blue-600 text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {ph === 'All'
                  ? `All Phases (${scopedChecklist.length})`
                  : `${ph} (${scopedChecklist.filter((c) => c.phase === ph).length})`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSyncHazardChecklist(selectedHazardId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sync Recommended Tasks for {activeGuide.name}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAllHazards((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                showAllHazards
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300'
                  : 'bg-slate-100 border-slate-300 text-slate-700'
              }`}
            >
              {showAllHazards ? 'Showing All Hazards' : `${activeGuide.name} Only`}
            </button>

            <button
              type="button"
              onClick={() => onResetChecklist(selectedHazardId)}
              title="Reset current hazard checklist"
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-medium transition cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div className="py-8 text-center text-sm opacity-70 space-y-2">
            <p>No checklist tasks found for this filter.</p>
            <button
              type="button"
              onClick={() => onSyncHazardChecklist(selectedHazardId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Load Recommended {activeGuide.name} Tasks</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {visibleItems.map((item) => {
              const hazardObj = HAZARD_GUIDES.find((h) => h.id === item.hazardId);
              const phaseBadgeStyle =
                item.phase === 'Before'
                  ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400'
                  : item.phase === 'During'
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                  : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400';

              return (
                <div
                  key={item.id}
                  className="py-3.5 flex items-start justify-between gap-3 group"
                >
                  <button
                    type="button"
                    onClick={() => onToggleChecklistItem(item.id)}
                    className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                  >
                    {item.completed ? (
                      <CheckSquare className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <span
                        className={`text-sm leading-relaxed block ${
                          item.completed ? 'line-through opacity-55' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${phaseBadgeStyle}`}>
                          {item.phase}
                        </span>
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-md ${
                            isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {hazardObj ? hazardObj.name : 'Custom Household'}
                        </span>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteChecklistItem(item.id)}
                    aria-label="Delete checklist task"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 9. NAVIGATION 3: EMERGENCY & MEDICAL KIT VIEW (EMPTY DEFAULT + EXPIRY SCANNER)
// ============================================================================

function EmergencyKitView({
  theme,
  cityProfile,
  selectedHazardId,
  onSelectHazard,
  kitItems,
  expiryReminders,
  family,
  onAddKitItem,
  onPopulateHazardKit,
  onDeleteKitItem
}) {
  const isDark = theme === 'dark';
  const [name, setName] = useState('');
  const [kitGroup, setKitGroup] = useState('Medical & First-Aid Supplies');
  const [category, setCategory] = useState('Medical & First Aid');
  const [quantity, setQuantity] = useState('');
  const [expiry, setExpiry] = useState('');
  const [notes, setNotes] = useState('');
  const [groupFilter, setGroupFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAllKitHazards, setShowAllKitHazards] = useState(false);

  const activeGuide = useMemo(
    () => HAZARD_GUIDES.find((h) => h.id === selectedHazardId) || HAZARD_GUIDES[0],
    [selectedHazardId]
  );

  const totalMembers = (family.adults || 0) + (family.olderAdults || 0) + (family.children || 0);

  const scopedKitItems = useMemo(() => {
    if (showAllKitHazards) return kitItems;
    return kitItems.filter((item) => item.hazardId === selectedHazardId || item.isCustom);
  }, [kitItems, selectedHazardId, showAllKitHazards]);

  const counts = useMemo(() => {
    let expired = 0;
    let expiring = 0;
    let valid = 0;
    let medical = 0;
    let survival = 0;
    scopedKitItems.forEach((item) => {
      const st = getKitExpiryStatus(item.expiry).status;
      if (st === 'expired') expired++;
      else if (st === 'expiring') expiring++;
      else valid++;

      if ((item.kitGroup || '').includes('Medical')) medical++;
      else survival++;
    });
    return { expired, expiring, valid, medical, survival };
  }, [scopedKitItems]);

  const filteredKit = useMemo(() => {
    return scopedKitItems.filter((item) => {
      const matchesStatus =
        statusFilter === 'all' || getKitExpiryStatus(item.expiry).status === statusFilter;
      const matchesGroup =
        groupFilter === 'all' ||
        (groupFilter === 'medical' && (item.kitGroup || '').includes('Medical')) ||
        (groupFilter === 'survival' && !(item.kitGroup || '').includes('Medical'));
      return matchesStatus && matchesGroup;
    });
  }, [scopedKitItems, statusFilter, groupFilter]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddKitItem({
      name: name.trim(),
      hazardId: selectedHazardId,
      kitGroup,
      category,
      quantity: quantity.trim() || '1 Unit',
      expiry,
      notes: notes.trim(),
      isCustom: true
    });
    setName('');
    setQuantity('');
    setExpiry('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      <DisasterSelectorBanner
        theme={theme}
        cityProfile={cityProfile}
        selectedHazardId={selectedHazardId}
        onSelectHazard={onSelectHazard}
        subtitle={`Add your own Medical & First-Aid supplies and survival gear for ${activeGuide.name}. Automated 30-day & 7-day expiry scanner runs live.`}
      />

      {/* Automated Medical Kit Expiry Scanner Alert Banner */}
      {expiryReminders.length > 0 && (
        <div
          className={`rounded-2xl border p-4 space-y-2.5 ${
            isDark ? 'bg-amber-950/30 border-amber-800/80' : 'bg-amber-50 border-amber-300'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-sm text-amber-700 dark:text-amber-300">
            <BellRing className="w-4 h-4 shrink-0" />
            <span>Automated Expiry Scanner: {expiryReminders.length} Supply Reminder(s)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {expiryReminders.map((rem) => (
              <div
                key={rem.id}
                className={`rounded-xl px-3 py-2 text-xs flex items-center justify-between gap-2 border ${
                  rem.severity === 'Red'
                    ? isDark
                      ? 'bg-red-950/40 border-red-800 text-red-200'
                      : 'bg-red-100/70 border-red-300 text-red-900'
                    : isDark
                    ? 'bg-slate-900/70 border-amber-800/60 text-amber-200'
                    : 'bg-white border-amber-200 text-amber-900'
                }`}
              >
                <span>{rem.message}</span>
                <span className="shrink-0 font-bold text-[10px] uppercase px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10">
                  {rem.tier}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expiry & Category Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => {
            setGroupFilter('medical');
            setStatusFilter('all');
          }}
          className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
            groupFilter === 'medical'
              ? 'border-rose-500 ring-2 ring-rose-500/20'
              : isDark
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-rose-500">
            Medical & First-Aid
          </div>
          <div className="mt-1 text-2xl font-extrabold">{counts.medical}</div>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {activeGuide.name} medical essentials
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setGroupFilter('survival');
            setStatusFilter('all');
          }}
          className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
            groupFilter === 'survival'
              ? 'border-blue-500 ring-2 ring-blue-500/20'
              : isDark
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-blue-500">
            Disaster Survival Gear
          </div>
          <div className="mt-1 text-2xl font-extrabold">{counts.survival}</div>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Water, lighting & rescue tools
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setGroupFilter('all');
            setStatusFilter('expiring');
          }}
          className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
            statusFilter === 'expiring'
              ? 'border-amber-500 ring-2 ring-amber-500/20'
              : isDark
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-amber-500">
            Expiring / Expired
          </div>
          <div className="mt-1 text-2xl font-extrabold">{counts.expiring + counts.expired}</div>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {counts.expired} expired • {counts.expiring} within 30d
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setGroupFilter('all');
            setStatusFilter('all');
          }}
          className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
            groupFilter === 'all' && statusFilter === 'all'
              ? 'border-emerald-500 ring-2 ring-emerald-500/20'
              : isDark
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-500">
            Valid / Ready Supplies
          </div>
          <div className="mt-1 text-2xl font-extrabold">{counts.valid}</div>
          <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Scaled for {totalMembers} family member(s)
          </p>
        </button>
      </div>

      {/* Add New Supply Form */}
      <form
        onSubmit={handleAdd}
        className={`rounded-2xl border p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base font-bold flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-rose-500" />
            <span>Add Your Supply to {activeGuide.name} Emergency & Medical Kit</span>
          </h3>

          <button
            type="button"
            onClick={() => onPopulateHazardKit(selectedHazardId)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Optional: Suggest {activeGuide.name} Supplies</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Item name (e.g., Hydrogel Burn Dressing, ORS)"
            className={`lg:col-span-2 px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
            }`}
          />

          <select
            value={kitGroup}
            onChange={(e) => {
              setKitGroup(e.target.value);
              setCategory(
                e.target.value.includes('Medical') ? 'Medical & First Aid' : 'Tools & Documents'
              );
            }}
            className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="Medical & First-Aid Supplies">Medical & First-Aid</option>
            <option value="Disaster Survival Gear">Disaster Survival Gear</option>
          </select>

          <input
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Qty (e.g., 4 Packs)"
            className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
            }`}
          />

          <input
            type="date"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            title="Optional expiry date"
            className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Usage / storage note (optional, e.g., Keep in red waterproof pouch near main exit)"
            className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
            }`}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Supply</span>
          </button>
        </div>
      </form>

      {/* Filter Pills & Kit Inventory List */}
      <div
        className={`rounded-2xl border p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `All (${scopedKitItems.length})` },
              { id: 'medical', label: `Medical & First-Aid (${counts.medical})` },
              { id: 'survival', label: `Survival Gear (${counts.survival})` }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroupFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  groupFilter === tab.id
                    ? 'bg-blue-600 text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Dates' },
              { id: 'expired', label: `Expired (${counts.expired})` },
              { id: 'expiring', label: `Expiring Soon (${counts.expiring})` },
              { id: 'valid', label: `Valid (${counts.valid})` }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  statusFilter === st.id
                    ? 'bg-indigo-600 text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {st.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setShowAllKitHazards((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                showAllKitHazards
                  ? 'bg-slate-700 text-white border-slate-600'
                  : isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300'
                  : 'bg-slate-50 border-slate-300 text-slate-700'
              }`}
            >
              {showAllKitHazards ? 'All Disasters' : `${activeGuide.name} Kit`}
            </button>
          </div>
        </div>

        {filteredKit.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="font-bold text-sm">
                {kitItems.length === 0
                  ? 'Your Emergency & Medical Kit is empty'
                  : 'No kit items match this filter'}
              </p>
              <p className={`text-xs max-w-md mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Add your own medicines, first-aid items, and survival gear using the form above—or optionally load suggested {activeGuide.name} supplies.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPopulateHazardKit(selectedHazardId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Optional: Suggest {activeGuide.name} Supplies</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredKit.map((item) => {
              const expInfo = getKitExpiryStatus(item.expiry);
              const isMed = (item.kitGroup || '').includes('Medical');
              const badgeClass =
                expInfo.status === 'expired'
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30'
                  : expInfo.status === 'expiring'
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-4 flex items-start justify-between gap-3 ${
                    expInfo.status === 'expired'
                      ? isDark
                        ? 'bg-red-950/20 border-red-900/50'
                        : 'bg-red-50/50 border-red-200'
                      : isDark
                      ? 'bg-slate-800/60 border-slate-700'
                      : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="font-bold text-sm">{item.name}</div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-md font-semibold ${
                          isMed
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                        }`}
                      >
                        {isMed ? 'Medical & First-Aid' : 'Survival Gear'}
                      </span>
                      <span className="font-semibold">Qty: {item.quantity}</span>
                      <span className={`px-2 py-0.5 rounded-full border font-semibold ${badgeClass}`}>
                        {expInfo.label}
                      </span>
                    </div>
                    {item.notes && (
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {item.notes}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteKitItem(item.id)}
                    aria-label="Remove item"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 10. NAVIGATION 4: CONTACTS, NEARBY SHELTERS & ONE-TAP SOS / I AM SAFE BEACON
// ============================================================================

function ContactsAndSourcesView({
  theme,
  userName,
  cityProfile,
  shelters,
  sosLogs,
  onDispatchBeacon,
  personalContacts,
  onAddContact,
  onDeleteContact
}) {
  const isDark = theme === 'dark';
  const [contactName, setContactName] = useState('');
  const [contactCategory, setContactCategory] = useState('Family');
  const [contactPhone, setContactPhone] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    onAddContact({
      name: contactName.trim(),
      category: contactCategory,
      phone: contactPhone.trim()
    });
    setContactName('');
    setContactPhone('');
  };

  const triggerSafetyBeacon = (statusType) => {
    setIsLocating(true);
    const finalize = (coordsStr) => {
      setIsLocating(false);
      onDispatchBeacon({
        status: statusType,
        coords: coordsStr
      });
    };

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(5);
          const lng = pos.coords.longitude.toFixed(5);
          finalize(`${lat}, ${lng}`);
        },
        () => finalize(''),
        { timeout: 4000 }
      );
    } else {
      finalize('');
    }
  };

  const latestBeacon = sosLogs[0] || null;
  const primaryPhoneClean = (personalContacts[0]?.phone || '').replace(/[^\d+]/g, '');
  const shareText = latestBeacon
    ? `${latestBeacon.status === 'NEED_HELP' ? 'SOS EMERGENCY' : 'I AM SAFE'}: ${userName} in ${cityProfile.city}, ${cityProfile.state}.${latestBeacon.coords ? ` GPS: https://maps.google.com/?q=${latestBeacon.coords}` : ''} Sent via Disaster Preparedness App.`
    : '';

  return (
    <div className="space-y-6">
      {/* One-Tap "I Am Safe" / SOS GPS Beacon Panel */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 to-rose-950/30 border-rose-900/60'
            : 'bg-gradient-to-br from-white to-rose-50/70 border-rose-200'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Crosshair className="w-5 h-5 text-rose-500" />
              <span>One-Tap "I Am Safe" & Emergency SOS Beacon</span>
            </h2>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Captures your GPS location (if permitted), logs a timestamped check-in, and generates an instant SMS / WhatsApp dispatch for your saved family contacts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              disabled={isLocating}
              onClick={() => triggerSafetyBeacon('I_AM_SAFE')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isLocating ? 'Locating...' : 'Mark "I Am Safe"'}</span>
            </button>

            <button
              type="button"
              disabled={isLocating}
              onClick={() => triggerSafetyBeacon('NEED_HELP')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-60"
            >
              <Radio className="w-4 h-4 animate-pulse" />
              <span>{isLocating ? 'Locating...' : 'Send Emergency SOS'}</span>
            </button>
          </div>
        </div>

        {latestBeacon && (
          <div
            className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
              latestBeacon.status === 'NEED_HELP'
                ? isDark
                  ? 'bg-red-950/40 border-red-800 text-red-200'
                  : 'bg-red-50 border-red-200 text-red-900'
                : isDark
                ? 'bg-emerald-950/30 border-emerald-800 text-emerald-200'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <div className="space-y-0.5">
              <div className="font-bold">
                Latest Check-In: {latestBeacon.status === 'NEED_HELP' ? 'SOS EMERGENCY BEACON' : 'I AM SAFE'} •{' '}
                {new Date(latestBeacon.timestamp).toLocaleTimeString()}
              </div>
              <div className="opacity-85">
                {latestBeacon.city}
                {latestBeacon.coords ? ` • GPS: ${latestBeacon.coords}` : ' • City-level location attached'}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href={`https://wa.me/${primaryPhoneClean.replace('+', '')}?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
              >
                Share via WhatsApp
              </a>
              <a
                href={`sms:${primaryPhoneClean}?body=${encodeURIComponent(shareText)}`}
                className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              >
                Send SMS
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Nearby Emergency Shelters & District Trauma Centres Directory */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Navigation className="w-5 h-5 text-indigo-500" />
            <span>Nearby Shelters & District Response Directory — {cityProfile.city}</span>
          </h3>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Verified DDMA shelter desks, 24x7 district trauma care, and fire stations for {cityProfile.city}, {cityProfile.state}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {shelters.map((sh) => (
            <div
              key={sh.id}
              className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                    {sh.type}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    {sh.status}
                  </span>
                </div>
                <div className="font-bold text-sm">{sh.name}</div>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {sh.notes}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700 text-xs font-semibold">
                <a
                  href={`tel:${sh.phone}`}
                  className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call {sh.phone}</span>
                </a>
                <a
                  href={sh.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Personal & Important Family/Local Contacts */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Important Personal & Local Contacts (Saved Offline)</span>
          </h2>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Add family members, neighbours, your doctor, and {cityProfile.city} local society/ward contacts for instant one-tap calling.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Person / Office Name"
            className={`sm:col-span-2 px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
            }`}
          />

          <select
            value={contactCategory}
            onChange={(e) => setContactCategory(e.target.value)}
            className={`px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="Family">Family</option>
            <option value="Neighbour">Neighbour</option>
            <option value="Medical">Medical / Doctor</option>
            <option value="Local Support">Local Ward / Security</option>
          </select>

          <div className="flex gap-2">
            <input
              type="tel"
              required
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                  : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shrink-0 cursor-pointer"
            >
              Add
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {personalContacts.map((c) => (
            <div
              key={c.id}
              className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="min-w-0">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-600 dark:text-blue-400">
                  {c.category}
                </span>
                <div className="font-bold text-sm mt-1 truncate">{c.name}</div>
                <a
                  href={`tel:${c.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1 hover:underline"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{c.phone}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => onDeleteContact(c.id)}
                aria-label="Delete contact"
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Official Indian Emergency Helplines */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-rose-500" />
            <span>Official Indian Emergency Helplines (Tap to Call)</span>
          </h3>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Toll-free national, state, and district disaster response numbers across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {OFFICIAL_HELPLINES.map((hl) => (
            <a
              key={hl.id}
              href={`tel:${hl.phone}`}
              className={`rounded-xl border p-4 flex flex-col justify-between gap-2 transition hover:shadow-md ${
                isDark
                  ? 'bg-slate-800/70 border-slate-700 hover:border-rose-500/60'
                  : 'bg-rose-50/40 border-rose-200/80 hover:border-rose-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400">
                  {hl.badge}
                </span>
                <PhoneCall className="w-4 h-4 text-rose-500" />
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-rose-600 dark:text-rose-400">
                {hl.phone}
              </div>
              <div className="text-xs font-medium leading-snug">{hl.label}</div>
            </a>
          ))}
        </div>
      </div>

      {/* Official Indian Disaster & Weather Portals */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <h3 className="text-lg font-bold flex items-center gap-2">
          <ExternalLink className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <span>Verified Government Sources & Alert Portals</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {OFFICIAL_SOURCES.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-xl border p-4 flex items-start justify-between gap-3 transition ${
                isDark
                  ? 'bg-slate-800/60 border-slate-700 hover:border-blue-500'
                  : 'bg-slate-50 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="space-y-1">
                <div className="font-bold text-sm text-blue-600 dark:text-blue-400">
                  {src.name}
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {src.description}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 text-slate-400 mt-1" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. NAVIGATION 5: AI ASSISTANCE VIEW (GROUNDED IN UNIFIED STATE)
// ============================================================================

function AIAssistanceView({
  theme,
  cityProfile,
  family,
  checklist,
  kitItems,
  upcomingAlerts,
  expiryReminders,
  shelters,
  sosLogs
}) {
  const isDark = theme === 'dark';
  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: generateAssistantReply('hello', {
        cityProfile,
        family,
        checklist,
        kitItems,
        upcomingAlerts,
        expiryReminders,
        shelters,
        sosLogs
      })
    }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const quickPrompts = [
    `What are the upcoming alerts for ${cityProfile.city}?`,
    `Show nearby emergency shelters in ${cityProfile.city}`,
    'Are any items in my medical kit expiring soon?',
    'Check my latest SOS / I Am Safe status',
    'What should I do before, during, and after a Flood?',
    'Check my family readiness & water requirement'
  ];

  const handleSend = (textToSend) => {
    const trimmed = (textToSend || inputQuery).trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const botReply = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: generateAssistantReply(trimmed, {
        cityProfile,
        family,
        checklist,
        kitItems,
        upcomingAlerts,
        expiryReminders,
        shelters,
        sosLogs
      })
    };

    setMessages((prev) => [...prev, userMsg, botReply]);
    setInputQuery('');
  };

  return (
    <div className="space-y-4">
      <div
        className={`rounded-2xl border overflow-hidden flex flex-col h-[600px] ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-2 ${
            isDark ? 'bg-slate-800/70 border-slate-800' : 'bg-blue-50/70 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base">Unified AI Safety Assistant</h2>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Grounded in NDMA guides, live {cityProfile.city} alerts, shelters & your kit scanner
              </p>
            </div>
          </div>

          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
            NDMA Grounded • Offline Ready
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : isDark
                    ? 'bg-slate-800 text-slate-100 border border-slate-700 rounded-bl-sm'
                    : 'bg-slate-100 text-slate-800 border border-slate-200 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div
          className={`px-4 py-2.5 border-t flex gap-2 overflow-x-auto ${
            isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSend(prompt)}
              className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-blue-500'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-blue-500'
              }`}
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className={`p-3.5 border-t flex gap-2 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about alerts, nearby shelters, SOS status, or any of the 8 hazards..."
            className={`flex-1 px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
            }`}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 12. MAIN ROOT APPLICATION COMPONENT (UNIFIED FRONTEND + BUILT-IN BACKEND)
// ============================================================================

export default function App() {
  const [theme, setTheme] = useState(() => safeLoadStorage('dp_theme', 'light'));
  const [userSession, setUserSession] = useState(() => safeLoadStorage('dp_user', null));
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [lastSyncedAt, setLastSyncedAt] = useState(() => new Date().toLocaleTimeString());

  const [selectedHazardId, setSelectedHazardId] = useState(() => {
    const savedHazard = safeLoadStorage('dp_selected_hazard', null);
    if (savedHazard) return savedHazard;
    const savedUser = safeLoadStorage('dp_user', null);
    const prof = getCityHazardProfile(
      savedUser?.city || 'New Delhi',
      savedUser?.state || 'Delhi (NCT)'
    );
    return prof.primaryHazards[0] || 'flood';
  });

  const [family, setFamily] = useState(() => safeLoadStorage('dp_family', DEFAULT_FAMILY));

  const [checklist, setChecklist] = useState(() => {
    const saved = safeLoadStorage('dp_checklist_v2', null);
    if (saved && Array.isArray(saved) && saved.length > 0) return saved;
    const savedUser = safeLoadStorage('dp_user', null);
    const initialCity = getCityHazardProfile(
      savedUser?.city || 'New Delhi',
      savedUser?.state || 'Delhi (NCT)'
    );
    const initialHazard = initialCity.primaryHazards[0] || 'flood';
    return generateHazardChecklistItems(initialHazard, initialCity, DEFAULT_FAMILY);
  });

  const [kitItems, setKitItems] = useState(() =>
    safeLoadStorage('dp_kit_v3', DEFAULT_KIT_ITEMS)
  );

  const [personalContacts, setPersonalContacts] = useState(() =>
    safeLoadStorage('dp_contacts', DEFAULT_PERSONAL_CONTACTS)
  );

  // Built-in Backend Collections: Campus Broadcasts + SOS Check-In Logs + Push Preference
  const [campusBroadcasts, setCampusBroadcasts] = useState(() =>
    safeLoadStorage('dp_campus_broadcasts_v1', [])
  );
  const [sosLogs, setSosLogs] = useState(() => safeLoadStorage('dp_sos_logs_v1', []));
  const [pushEnabled, setPushEnabled] = useState(() =>
    safeLoadStorage('dp_push_enabled', false)
  );

  const [alertSoundEnabled, setAlertSoundEnabled] = useState(() =>
    safeLoadStorage('dp_alert_sound', true)
  );
  const [simulatedAlerts, setSimulatedAlerts] = useState([]);
  const [dismissedBannerId, setDismissedBannerId] = useState('');
  const [isAlertDrawerOpen, setIsAlertDrawerOpen] = useState(false);

  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [modalCity, setModalCity] = useState('');
  const [modalState, setModalState] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3400);
  };

  // Monitor browser online/offline state
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Persist individual keys + unified household sync workspace
  useEffect(() => safeSaveStorage('dp_theme', theme), [theme]);
  useEffect(() => safeSaveStorage('dp_user', userSession), [userSession]);
  useEffect(() => safeSaveStorage('dp_selected_hazard', selectedHazardId), [selectedHazardId]);
  useEffect(() => safeSaveStorage('dp_family', family), [family]);
  useEffect(() => safeSaveStorage('dp_checklist_v2', checklist), [checklist]);
  useEffect(() => safeSaveStorage('dp_kit_v3', kitItems), [kitItems]);
  useEffect(() => safeSaveStorage('dp_contacts', personalContacts), [personalContacts]);
  useEffect(() => safeSaveStorage('dp_campus_broadcasts_v1', campusBroadcasts), [campusBroadcasts]);
  useEffect(() => safeSaveStorage('dp_sos_logs_v1', sosLogs), [sosLogs]);
  useEffect(() => safeSaveStorage('dp_alert_sound', alertSoundEnabled), [alertSoundEnabled]);
  useEffect(() => safeSaveStorage('dp_push_enabled', pushEnabled), [pushEnabled]);

  useEffect(() => {
    if (!userSession?.syncCode) return;
    saveHouseholdWorkspace(userSession.syncCode, {
      family,
      checklist,
      kitItems,
      personalContacts
    });
    setLastSyncedAt(new Date().toLocaleTimeString());
  }, [userSession?.syncCode, family, checklist, kitItems, personalContacts]);

  const cityProfile = useMemo(
    () =>
      getCityHazardProfile(
        userSession?.city || 'New Delhi',
        userSession?.state || 'Delhi (NCT)'
      ),
    [userSession]
  );

  const nearbyShelters = useMemo(() => getNearbySheltersForCity(cityProfile), [cityProfile]);

  const expiryReminders = useMemo(() => scanMedicalKitExpiries(kitItems), [kitItems]);

  const upcomingAlerts = useMemo(() => {
    const cityBroadcasts = campusBroadcasts.filter(
      (b) =>
        !b.city ||
        b.city.toLowerCase() === cityProfile.city.toLowerCase() ||
        b.state.toLowerCase() === cityProfile.state.toLowerCase()
    );
    const baseAlerts = getUpcomingAlertsForCity(cityProfile);
    return [...simulatedAlerts, ...cityBroadcasts, ...baseAlerts];
  }, [cityProfile, simulatedAlerts, campusBroadcasts]);

  const topUrgentAlert = useMemo(() => {
    return (
      upcomingAlerts.find(
        (a) => (a.severity === 'Red' || a.severity === 'Orange') && a.id !== dismissedBannerId
      ) || null
    );
  }, [upcomingAlerts, dismissedBannerId]);

  const handleTogglePushAlerts = async () => {
    if (pushEnabled) {
      setPushEnabled(false);
      showToast('Browser Push Alerts paused.');
      return;
    }
    try {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          setPushEnabled(true);
          showToast('Browser Push Alerts subscribed for upcoming warnings!');
          return;
        }
      }
    } catch (e) {
      // Fallback to in-app push banner mode
    }
    setPushEnabled(true);
    showToast('In-App Live Alert Subscription enabled!');
  };

  const handleSimulateAlert = () => {
    const hazardPool =
      cityProfile.primaryHazards.length > 0
        ? cityProfile.primaryHazards
        : ['flood', 'heatwaves', 'thunderstorms'];
    const pickedId = hazardPool[simulatedAlerts.length % hazardPool.length];
    const guide = HAZARD_GUIDES.find((h) => h.id === pickedId) || HAZARD_GUIDES[0];

    const liveAlert = {
      id: `sim-alert-${Date.now()}`,
      hazardId: guide.id,
      severity: 'Red',
      timeframe: 'Imminent • Next 6–12 Hours',
      title: `URGENT ${guide.name.toUpperCase()} WARNING — ${cityProfile.city}`,
      description: `Simulated IMD/SACHET emergency alert for ${cityProfile.city}, ${cityProfile.state}. Severe ${guide.name.toLowerCase()} conditions approaching. Review Before/During steps and keep your emergency kit ready.`,
      source: 'Simulated Live SACHET Alert'
    };

    setSimulatedAlerts((prev) => [liveAlert, ...prev.slice(0, 2)]);
    setDismissedBannerId('');
    if (alertSoundEnabled) playAlertTone();
    if (pushEnabled) triggerBrowserPushNotification(liveAlert.title, liveAlert.description);
    showToast(`Incoming Red Alert triggered for ${guide.name} in ${cityProfile.city}!`);
  };

  const handlePublishCampusBroadcast = ({ hazardId, severity, timeframe, title, description }) => {
    const newBroadcast = {
      id: `campus-${Date.now()}`,
      city: cityProfile.city,
      state: cityProfile.state,
      hazardId,
      severity,
      timeframe,
      title,
      description,
      source: `Campus Safety Club • ${userSession?.name || 'Coordinator'}`,
      isCampusBroadcast: true,
      createdAt: new Date().toISOString()
    };
    setCampusBroadcasts((prev) => [newBroadcast, ...prev]);
    setDismissedBannerId('');
    if (alertSoundEnabled && severity === 'Red') playAlertTone();
    if (pushEnabled) triggerBrowserPushNotification(title, description);
    showToast(`Published Campus Broadcast for ${cityProfile.city}!`);
  };

  const handleDeleteCampusBroadcast = (id) => {
    setCampusBroadcasts((prev) => prev.filter((b) => b.id !== id));
    showToast('Removed campus broadcast.');
  };

  const handleDispatchBeacon = ({ status, coords }) => {
    const entry = {
      id: `sos-${Date.now()}`,
      status,
      city: `${cityProfile.city}, ${cityProfile.state}`,
      coords,
      timestamp: new Date().toISOString()
    };
    setSosLogs((prev) => [entry, ...prev.slice(0, 9)]);
    if (status === 'NEED_HELP' && alertSoundEnabled) playAlertTone();
    showToast(
      status === 'NEED_HELP'
        ? 'SOS Beacon logged! Tap WhatsApp/SMS or dial 112 immediately.'
        : '"I Am Safe" check-in recorded and ready to share with family.'
    );
  };

  const handlePrepareFromAlert = (hazardId) => {
    handleSelectHazard(hazardId, cityProfile, family);
    setIsAlertDrawerOpen(false);
    setActiveTab('checklist');
    const guide = HAZARD_GUIDES.find((h) => h.id === hazardId);
    showToast(`Switched to ${guide?.name || hazardId} Checklist & Medical Kit!`);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectHazard = (hazardId, customCityProf = cityProfile, customFam = family) => {
    setSelectedHazardId(hazardId);
    setChecklist((prev) => {
      const hasHazardTasks = prev.some((item) => item.hazardId === hazardId && !item.isCustom);
      if (hasHazardTasks) return prev;
      const generated = generateHazardChecklistItems(hazardId, customCityProf, customFam);
      return [...prev, ...generated];
    });
  };

  const handleCompleteLogin = (profileData) => {
    const syncCode = profileData.syncCode || generateSyncCode();
    const sessionWithCode = { ...profileData, syncCode };
    setUserSession(sessionWithCode);

    const existingWorkspace = loadHouseholdWorkspace(syncCode);
    const newCityProf = getCityHazardProfile(profileData.city, profileData.state);
    const defaultHazard = newCityProf.primaryHazards[0] || 'flood';

    if (existingWorkspace) {
      if (existingWorkspace.family) setFamily(existingWorkspace.family);
      if (Array.isArray(existingWorkspace.checklist)) setChecklist(existingWorkspace.checklist);
      if (Array.isArray(existingWorkspace.kitItems)) setKitItems(existingWorkspace.kitItems);
      if (Array.isArray(existingWorkspace.personalContacts)) {
        setPersonalContacts(existingWorkspace.personalContacts);
      }
      setSelectedHazardId(defaultHazard);
      showToast(`Synced existing Household Workspace (${syncCode}) for ${profileData.city}!`);
    } else {
      handleSelectHazard(defaultHazard, newCityProf, family);
      showToast(`Welcome, ${profileData.name}! Ready for ${profileData.city} (Sync Code: ${syncCode}).`);
    }
    setActiveTab('dashboard');
  };

  const handleJoinSyncCode = (targetCode) => {
    if (!userSession || !targetCode) return;
    const existingWorkspace = loadHouseholdWorkspace(targetCode);
    setUserSession((prev) => ({ ...prev, syncCode: targetCode }));

    if (existingWorkspace) {
      if (existingWorkspace.family) setFamily(existingWorkspace.family);
      if (Array.isArray(existingWorkspace.checklist)) setChecklist(existingWorkspace.checklist);
      if (Array.isArray(existingWorkspace.kitItems)) setKitItems(existingWorkspace.kitItems);
      if (Array.isArray(existingWorkspace.personalContacts)) {
        setPersonalContacts(existingWorkspace.personalContacts);
      }
      showToast(`Joined synced Household Workspace ${targetCode}!`);
    } else {
      showToast(`Created new Household Sync Code ${targetCode}.`);
    }
  };

  const handleCopySyncCode = () => {
    const code = userSession?.syncCode || '';
    if (!code) return;
    try {
      navigator.clipboard?.writeText(code);
    } catch (e) {
      // Ignore clipboard API restrictions
    }
    showToast(`Copied Family Sync Code: ${code}`);
  };

  const handleLogout = () => {
    setUserSession(null);
  };

  const activeRole = userSession?.role || 'student_household';

  const handleSwitchRole = (newRole) => {
    if (!userSession || activeRole === newRole) return;
    setUserSession((prev) => ({ ...prev, role: newRole }));
    showToast(
      newRole === 'campus_safety_club'
        ? 'Campus Safety Club mode active — Alert Broadcaster unlocked.'
        : 'Switched to Student Household mode.'
    );
  };

  const handleAddCustomChecklistItem = ({ label, phase, hazardId }) => {
    setChecklist((prev) => [
      { id: `custom-${Date.now()}`, phase, hazardId, label, completed: false, isCustom: true },
      ...prev
    ]);
    showToast('Added custom task to My Checklist.');
  };

  const handleDeleteChecklistItem = (id) => {
    setChecklist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetChecklist = (hazardId = selectedHazardId) => {
    const guide = HAZARD_GUIDES.find((h) => h.id === hazardId) || HAZARD_GUIDES[0];
    setChecklist((prev) => {
      const otherItems = prev.filter((item) => item.hazardId !== hazardId);
      const freshItems = generateHazardChecklistItems(hazardId, cityProfile, family);
      return [...otherItems, ...freshItems];
    });
    showToast(`${guide.name} checklist reset to recommended baseline.`);
  };

  const handleAddKitItem = (newItem) => {
    setKitItems((prev) => [{ id: `kit-${Date.now()}`, ...newItem }, ...prev]);
    showToast(`Added "${newItem.name}" to Emergency & Medical Kit.`);
  };

  const handleDeleteKitItem = (id) => {
    setKitItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddContact = (newContact) => {
    setPersonalContacts((prev) => [{ id: `pc-${Date.now()}`, ...newContact }, ...prev]);
    showToast(`Saved contact: ${newContact.name}`);
  };

  const handleDeleteContact = (id) => {
    setPersonalContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddStepsToChecklist = (guide, phase) => {
    const phaseSteps =
      phase === 'Before' ? guide.before : phase === 'During' ? guide.during : guide.after;
    let addedCount = 0;

    setChecklist((prev) => {
      const next = [...prev];
      phaseSteps.forEach((step, idx) => {
        const exists = next.some(
          (item) =>
            item.hazardId === guide.id &&
            item.phase === phase &&
            item.label.toLowerCase() === step.toLowerCase()
        );
        if (!exists) {
          addedCount += 1;
          next.push({
            id: `hz-${guide.id}-${phase.toLowerCase()}-sync-${Date.now()}-${idx}`,
            phase,
            hazardId: guide.id,
            label: step,
            completed: false,
            isCustom: false
          });
        }
      });
      return next;
    });

    showToast(
      addedCount > 0
        ? `Added ${addedCount} "${phase}" step(s) for ${guide.name} to My Checklist.`
        : `All "${phase}" steps for ${guide.name} are already in My Checklist.`
    );
  };

  const handleUpdateFamily = (newFamily) => {
    setFamily(newFamily);
    const totalMembers = Math.max(
      1,
      (newFamily.adults || 0) + (newFamily.olderAdults || 0) + (newFamily.children || 0)
    );
    const waterLitres = totalMembers * 9;
    const activeGuide = HAZARD_GUIDES.find((h) => h.id === selectedHazardId) || HAZARD_GUIDES[0];

    setChecklist((prev) => {
      let updated = prev.map((item) => {
        if (item.id === `base-water-${selectedHazardId}`) {
          return {
            ...item,
            label: `Store ${waterLitres} litres of clean drinking water (${totalMembers} members × 3L/day × 3 days) for ${activeGuide.name} readiness`
          };
        }
        if (item.id === `fam-senior-${selectedHazardId}` && (newFamily.olderAdults || 0) > 0) {
          return {
            ...item,
            label: `Prepare 7-day medicines, mobility aid & ${activeGuide.name} care plan for ${newFamily.olderAdults} older adult(s) (60+)`
          };
        }
        if (item.id === `fam-child-${selectedHazardId}` && (newFamily.children || 0) > 0) {
          return {
            ...item,
            label: `Pack waterproof emergency ID card (name, parent phone, blood group) for ${newFamily.children} child(ren)`
          };
        }
        return item;
      });

      if ((newFamily.olderAdults || 0) > 0 && !updated.some((i) => i.id === `fam-senior-${selectedHazardId}`)) {
        updated.push({
          id: `fam-senior-${selectedHazardId}`,
          phase: 'Before',
          hazardId: selectedHazardId,
          label: `Prepare 7-day medicines, mobility aid & ${activeGuide.name} care plan for ${newFamily.olderAdults} older adult(s) (60+)`,
          completed: false,
          isCustom: false
        });
      }

      if ((newFamily.children || 0) > 0 && !updated.some((i) => i.id === `fam-child-${selectedHazardId}`)) {
        updated.push({
          id: `fam-child-${selectedHazardId}`,
          phase: 'Before',
          hazardId: selectedHazardId,
          label: `Pack waterproof emergency ID card (name, parent phone, blood group) for ${newFamily.children} child(ren)`,
          completed: false,
          isCustom: false
        });
      }

      return updated;
    });
  };

  const handleToggleChecklistItem = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleSyncHazardChecklist = (hazardId) => {
    const guide = HAZARD_GUIDES.find((h) => h.id === hazardId) || HAZARD_GUIDES[0];
    const recommended = generateHazardChecklistItems(hazardId, cityProfile, family);
    let addedCount = 0;

    setChecklist((prev) => {
      const next = [...prev];
      recommended.forEach((rec) => {
        const exists = next.some(
          (item) =>
            item.id === rec.id ||
            (item.hazardId === hazardId &&
              item.phase === rec.phase &&
              item.label.toLowerCase() === rec.label.toLowerCase())
        );
        if (!exists) {
          addedCount += 1;
          next.push(rec);
        }
      });
      return next;
    });

    showToast(
      addedCount > 0
        ? `Synced ${addedCount} recommended ${guide.name} task(s) to My Checklist.`
        : `All recommended ${guide.name} tasks are already synced.`
    );
  };

  const handlePopulateHazardKit = (hazardId) => {
    const guide = HAZARD_GUIDES.find((h) => h.id === hazardId) || HAZARD_GUIDES[0];
    const blueprints = getHazardKitBlueprints(hazardId, family);
    let addedCount = 0;

    setKitItems((prev) => {
      const next = [...prev];
      blueprints.forEach((bp, idx) => {
        const exists = next.some(
          (item) =>
            item.hazardId === hazardId && item.name.toLowerCase() === bp.name.toLowerCase()
        );
        if (!exists) {
          addedCount += 1;
          next.unshift({
            id: `kit-${hazardId}-${Date.now()}-${idx}`,
            hazardId,
            isCustom: false,
            ...bp
          });
        }
      });
      return next;
    });

    showToast(
      addedCount > 0
        ? `Added ${addedCount} suggested ${guide.name} supply item(s) to your kit.`
        : `Suggested ${guide.name} supplies are already in your kit.`
    );
  };

  const handleSaveCityChange = (e) => {
    e.preventDefault();
    const rawCity = modalCity.trim();
    if (!rawCity) return;

    const pinMatch = resolvePinCodeToLocation(rawCity);
    const cleanCity = pinMatch ? pinMatch.city : rawCity;
    const cleanState = pinMatch ? pinMatch.state : modalState || 'Delhi (NCT)';

    setUserSession((prev) => ({
      ...prev,
      city: cleanCity,
      state: cleanState,
      pinCode: pinMatch?.pinCode || prev?.pinCode || ''
    }));

    const newProfile = getCityHazardProfile(cleanCity, cleanState);
    const primaryHazard = newProfile.primaryHazards[0] || 'flood';
    handleSelectHazard(primaryHazard, newProfile, family);
    setIsCityModalOpen(false);
    showToast(`Location updated to ${cleanCity}, ${cleanState}.`);
  };

  if (!userSession) {
    return (
      <LoginScreen
        theme={theme}
        onToggleTheme={toggleTheme}
        onCompleteLogin={handleCompleteLogin}
      />
    );
  }

  const isDark = theme === 'dark';
  const totalAlertBadgeCount = upcomingAlerts.length + expiryReminders.length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard & Prepare', icon: ShieldAlert },
    { id: 'checklist', label: 'My Checklist', icon: CheckSquare },
    { id: 'kit', label: 'Emergency & Medical Kit', icon: Package },
    { id: 'contacts', label: 'Contacts, SOS & Shelters', icon: PhoneCall },
    { id: 'ai', label: 'AI Assistance', icon: MessageSquare }
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-200 flex flex-col ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Top Gradient Accent Strip */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-rose-500" />

      {/* Top Application Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Left: App Brand + City Switcher + Unified Sync Status */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-sm">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="font-extrabold text-sm sm:text-base tracking-tight leading-none">
                  Disaster Preparedness
                </div>
                <div className={`text-[11px] mt-0.5 flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <span>Hi, {userSession.name}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                    {isOnline ? <Cloud className="w-3 h-3" /> : <CloudOff className="w-3 h-3 text-amber-500" />}
                    <span>{isOnline ? `Synced ${lastSyncedAt}` : 'Offline Saved'}</span>
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setModalCity(cityProfile.city);
                setModalState(cityProfile.state);
                setIsCityModalOpen(true);
              }}
              title="Click to switch Indian city, town, or 6-digit PIN code"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-blue-300 hover:border-blue-500'
                  : 'bg-blue-50/80 border-blue-200 text-blue-700 hover:border-blue-400'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>
                {cityProfile.city}, {cityProfile.state}
              </span>
              <Edit3 className="w-3 h-3 opacity-70" />
            </button>
          </div>

          {/* Right Controls: Persona Switcher, Alerts Bell, Theme Toggle & Logout */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`inline-flex items-center p-1 rounded-xl border ${
                isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
              }`}
              role="group"
              aria-label="Switch between Student Household and Campus Safety Club"
            >
              <button
                type="button"
                onClick={() => handleSwitchRole('student_household')}
                title="Student Household Mode"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  activeRole === 'student_household'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Student Household</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchRole('campus_safety_club')}
                title="Campus Safety Club Mode"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  activeRole === 'campus_safety_club'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Campus Safety Club</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsAlertDrawerOpen((prev) => !prev)}
              aria-label="Open Alerts & Expiry Reminders"
              className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-red-300 hover:bg-slate-700'
                  : 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Alerts</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-red-600 text-white">
                {totalAlertBadgeCount}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light or Dark theme"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>
