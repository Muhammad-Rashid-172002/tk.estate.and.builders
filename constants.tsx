
import { Service, Project } from './types';

export const CONTACT_INFO = {
  phone: "Phone Calls +92 333 9849007",
  whatsapp: "Whatsapp +92 333 9849007",
  email: "tahaengr01@gmail.com",
  address: "Risalpur Cantt",
};

export const SERVICES: Service[] = [
  {
    id: 'residential',
    title: 'Residential House Construction',
    description: 'Specializing in luxury villas and modern family homes with premium structural integrity.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRbE5fxnGCfKtsjeQO3S0FDQ0kLY1udjNtDQ&s=80&w=800',
    details: ['Architectural alignment', 'Foundation work', 'Full structural execution']
  },
  {
    id: 'commercial',
    title: 'Commercial Building Construction',
    description: 'Constructing plazas, office buildings, and retail spaces designed for durability.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToNfiRIZSO4enkokrTvEwFnjEFHxSgJWVkew&s=80&w=800',
    details: ['Large-scale structural engineering', 'Utility planning', 'Multi-story expertise']
  },
  {
    id: 'grey-structure',
    title: 'Grey Structure Construction',
    description: 'Laying the foundation of strength with high-quality cement, steel, and brickwork.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv4Ak39YWj5Kx_W65nYuUb-s6_bL58ritWJA&s=80&w=800',
    details: ['Premium raw materials', 'Earthquake-resistant design', 'Strict supervision']
  },
  {
    id: 'finishing',
    title: 'Complete Finishing & Interior Work',
    description: 'From flooring to ceiling, we provide immaculate finishing that defines elegance.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc-aLM7hxoPOlBRZyTaZF6KLLTZCyWQoUGgw&s=80&w=800',
    details: ['Tiling and marble work', 'Woodwork and cabinets', 'Paint and false ceilings']
  },
  {
    id: 'renovation',
    title: 'Renovation & Remodeling',
    description: 'Transforming existing structures into modern masterpieces with precision.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6YVlotC1AZfAXIyzNqzxPRCCOvm6ljyCJSw&s=80&w=800',
    details: ['Layout optimization', 'Structural upgrades', 'Modern aesthetic integration']
  },
  {
    id: 'turnkey',
    title: 'Plumbing, Electrical & Turnkey Solutions',
    description: 'Hassle-free construction where we manage everything from start to handover.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScjvg--NYT5arEQ670NkCE81mBeQG_VOf9Nw&s=80&w=800',
    details: ['Certified electrical systems', 'Professional plumbing', 'End-to-end management']
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern Luxury Villa',
    type: 'Residential',
    location: 'DHA Phase 6, Lahore',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    status: 'Completed'
  },
  {
    id: '2',
    title: 'TK Corporate Plaza',
    type: 'Commercial',
    location: 'Gulberg III, Lahore',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    status: 'Ongoing'
  },
  {
    id: '3',
    title: 'Classic Colonial Residence',
    type: 'Residential',
    location: 'Bahria Town, Islamabad',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
    status: 'Completed'
  },
  {
    id: '4',
    title: 'Retail Hub Center',
    type: 'Commercial',
    location: 'Blue Area, Islamabad',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp4y3xP6XAv3oRxTWceg201c0klI7LHQbK1g&s=80&w=800',
    status: 'Completed'
  }
];
