import {
    FaHome,
    FaTools,
    FaWarehouse,
    FaBuilding
} from 'react-icons/fa';

import Construction from '../../assets/service-construction.png';
import Remodeling from '../../assets/service-remodeling.png';
import ADU from '../../assets/service-adu.png';
import Commercial from '../../assets/service-commercial.png';

const data = [
    {
        id: 1,
        image: Construction,
        icon: <FaHome />,
        title: 'New Construction',
        desc: 'Ground-up residential and commercial construction, coordinated from site preparation and foundation through framing, finishes, and final walkthrough.'
    },
    {
        id: 2,
        image: Remodeling,
        icon: <FaTools />,
        title: 'Home Additions & Remodels',
        desc: 'Room additions, whole-home renovations, kitchen and bathroom remodels, and interior improvements designed around the way you use your home.'
    },
    {
        id: 3,
        image: ADU,
        icon: <FaWarehouse />,
        title: 'ADU & JADU Construction',
        desc: 'Construction of accessory dwelling units and junior accessory dwelling units, including eligible garage conversions, attached units, and detached units.'
    },
    {
        id: 4,
        image: Commercial,
        icon: <FaBuilding />,
        title: 'Commercial Tenant Improvements',
        desc: 'Renovations and build-outs for office, retail, and other commercial spaces, coordinated around business needs, approved plans, and applicable requirements.'
    }
];

export default data;