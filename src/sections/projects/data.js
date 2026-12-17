import Residence from '../../assets/project-residence.png';
import Construction from '../../assets/project-construction.png';
import Remodeling from '../../assets/project-remodeling.png';
import Foundation from '../../assets/project-foundation.png';
import ADU from '../../assets/project-adu.png';
import Commercial from '../../assets/project-commercial.png';

import ModernFarmhouse from '../../assets/project-new-modern-farmhouse.webp';
import HillsideHome from '../../assets/project-new-hillside-home.webp';
import FamilyRoom from '../../assets/project-addition-family-room.webp';
import SecondStory from '../../assets/project-addition-second-story.webp';
import GarageConversion from '../../assets/project-adu-garage-conversion.webp';
import DetachedADU from '../../assets/project-adu-detached-modern.webp';
import Bathroom from '../../assets/project-remodel-bathroom.webp';
import LivingRoom from '../../assets/project-remodel-living-room.webp';
import ExteriorRemodel from '../../assets/project-remodel-exterior.webp';
import Staircase from '../../assets/project-remodel-staircase.webp';
import Office from '../../assets/project-commercial-office.webp';
import Retail from '../../assets/project-commercial-retail.webp';
import Cafe from '../../assets/project-commercial-cafe.webp';
import Clinic from '../../assets/project-commercial-medical.webp';

import { FiHome, FiTool, FiLayers, FiGrid } from 'react-icons/fi';
import { BsBuilding } from 'react-icons/bs';

// Illustrative project concepts, not completed AXIUM projects.
// Category labels match the existing Portfolio.js filters.

const data = [
  { id: 1, image: Residence, title: 'Modern Residence', category: 'New Construction', type: 'Custom Home Construction', icon: FiHome, featured: true },
  { id: 3, image: Remodeling, title: 'Kitchen Remodel', category: 'Remodels', type: 'Interior Renovation', icon: FiLayers },
  { id: 5, image: ADU, title: 'Modern ADU', category: 'Additions & ADUs', type: 'Accessory Dwelling Unit', icon: FiHome },
  { id: 6, image: Commercial, title: 'Commercial Build-Out', category: 'Commercial', type: 'Tenant Improvements', icon: BsBuilding },
  { id: 2, image: Construction, title: 'Custom Home Build', category: 'New Construction', type: 'Structural Framing', icon: FiTool },
  { id: 7, image: Bathroom, title: 'Bathroom Renovation', category: 'Remodels', type: 'Interior Remodeling', icon: FiLayers },
  { id: 8, image: FamilyRoom, title: 'Family Room Addition', category: 'Additions & ADUs', type: 'Home Expansion', icon: FiHome },
  { id: 9, image: Office, title: 'Modern Office', category: 'Commercial', type: 'Office Tenant Improvements', icon: BsBuilding },
  { id: 10, image: ModernFarmhouse, title: 'Contemporary Farmhouse', category: 'New Construction', type: 'Custom Home Construction', icon: FiHome },
  { id: 11, image: LivingRoom, title: 'Living Room Renovation', category: 'Remodels', type: 'Whole-Home Remodeling', icon: FiLayers },
  { id: 12, image: SecondStory, title: 'Second-Story Addition', category: 'Additions & ADUs', type: 'Residential Addition', icon: FiHome },
  { id: 13, image: Retail, title: 'Boutique Retail Space', category: 'Commercial', type: 'Retail Build-Out', icon: BsBuilding },
  { id: 4, image: Foundation, title: 'Foundation & Slab', category: 'New Construction', type: 'Concrete & Foundation', icon: FiGrid },
  { id: 14, image: ExteriorRemodel, title: 'Exterior Renovation', category: 'Remodels', type: 'Residential Exterior Remodeling', icon: FiHome },
  { id: 15, image: GarageConversion, title: 'Garage Conversion', category: 'Additions & ADUs', type: 'ADU Conversion', icon: FiHome },
  { id: 16, image: Cafe, title: 'Cafe & Dining Space', category: 'Commercial', type: 'Hospitality Build-Out', icon: BsBuilding },
  { id: 17, image: HillsideHome, title: 'Contemporary Hillside Home', category: 'New Construction', type: 'Custom Home Construction', icon: FiHome },
  { id: 18, image: Staircase, title: 'Staircase Renovation', category: 'Remodels', type: 'Interior Remodeling', icon: FiLayers },
  { id: 19, image: DetachedADU, title: 'Detached Backyard ADU', category: 'Additions & ADUs', type: 'Accessory Dwelling Unit', icon: FiHome },
  { id: 20, image: Clinic, title: 'Professional Clinic Interior', category: 'Commercial', type: 'Professional Space Build-Out', icon: BsBuilding },
];

export default data;
