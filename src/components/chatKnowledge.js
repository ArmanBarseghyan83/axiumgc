/* ===============================
   OFFICIAL RESOURCES
=============================== */

const HCD = [
  'California HCD – ADU Handbook',
  'https://www.hcd.ca.gov/building-standards/adu/handbook'
];

const LADBS = [
  'Los Angeles Building & Safety – permit guidance',
  'https://dbs.lacity.gov/start?role=contractor'
];

const PERMITS = [
  'LADBS – permit process',
  'https://dbs.lacity.gov/node/2337'
];

const INSPECTIONS = [
  'LADBS – inspections',
  'https://dbs.lacity.gov/services/inspection'
];

const CSLB = [
  'California CSLB – contracts',
  'https://cslb.ca.gov/Consumers/Hire_a_Contractor/Contracts_And_Binding_Agreements.aspx'
];

const LICENSE = [
  'CSLB – check a license',
  'https://www2.cslb.ca.gov/onlineservices/CheckLicenseII/CheckLicense.aspx'
];

const ENERGY = [
  'California Energy Commission – energy standards',
  'https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards/2025-building-energy-efficiency'
];

const ZONING = [
  'LA City Planning – zoning search',
  'https://planning.lacity.gov/zoning/zoning-search'
];

const ADA = [
  'U.S. Department of Justice – accessibility guidance',
  'https://www.ada.gov/resources/title-iii-primer/'
];

const LEAD = [
  'U.S. EPA – lead-safe renovation',
  'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program'
];

const faq = (
  category,
  question,
  match,
  answer,
  source = null
) => ({
  category,
  question,
  match,
  answer,
  source
});

/* ===============================
   KNOWLEDGE BASE
=============================== */

export const faqs = [

  /* SPECIFIC COST AND TIMELINE QUESTIONS */

  faq(
    'Planning & Budget',
    'What affects the cost of an ADU?',
    /\b(adu|jadu|garage conversion)\b.*\b(cost|price|budget|estimate)\b|\b(how much|cost|price|budget)\b.*\b(adu|jadu|garage conversion)\b/,
    'ADU pricing depends on whether it is a conversion, attached unit or detached build, its size, foundation, site access, utility capacity, finishes and permit/design costs. Share the location and proposed scope to obtain a tailored estimate.'
  ),

  faq(
    'Planning & Budget',
    'What affects the cost of a kitchen remodel?',
    /\b(kitchen|bathroom)\b.*\b(cost|price|budget)\b|\b(how much|cost|price|budget)\b.*\b(kitchen|bathroom)\b/,
    'Remodel costs depend on the layout, cabinetry or fixtures, finishes, plumbing and electrical changes, structural work and existing conditions. Keeping an existing layout can reduce some work; request a scope-specific estimate.'
  ),

  faq(
    'Planning & Budget',
    'What affects the cost of a new home?',
    /\b(new home|custom home|new construction|build a house|ground.up)\b.*\b(cost|price|budget)\b|\b(how much|cost|price|budget)\b.*\b(new home|custom home|new construction|build a house|ground.up)\b/,
    'New-build pricing reflects site preparation, foundation, structural design, total area, building systems, finish level and approvals. Land, design and utility fees may be separate; confirm inclusions in a proposal.'
  ),

  faq(
    'Planning & Budget',
    'How long does an ADU take to build?',
    /\b(how long|timeline|duration|months|weeks)\b.*\b(adu|jadu|garage conversion)\b|\b(adu|jadu|garage conversion)\b.*\b(timeline|duration|how long)\b/,
    'An ADU schedule includes design, permit review, site preparation, building work and final approvals. A garage conversion usually has a different scope from a new detached unit. Site conditions and utility work can change the schedule; ask for a property-specific timeline.'
  ),

  faq(
    'Planning & Budget',
    'How long does a remodeling project take?',
    /\b(how long|timeline|duration|weeks|months)\b.*\b(remodel|renovation|kitchen|bathroom|addition)\w*\b/,
    'A remodeling schedule depends on the rooms affected, structural changes, permits, selections, trade availability and whether the home remains occupied. Plan for design and materials procurement as well as on-site construction.'
  ),

  faq(
    'Planning & Budget',
    'How do I compare contractor bids?',
    /\b(compare (bids|quotes|estimates)|multiple bids|cheapest bid|low bid)\b/,
    'Compare bids using the same drawings and scope. Check inclusions, excluded fees, materials, allowances, timeline, payment terms and contractor credentials before comparing total cost.',
    CSLB
  ),

  faq(
    'Planning & Budget',
    'What is an allowance in an estimate?',
    /\b(allowance|allowances|provisional sum)\b/,
    'An allowance is a budget amount for an item that is not fully selected or priced yet. Ask what it covers and how differences between actual cost and the allowance will be handled in writing.'
  ),

  faq(
    'Permits & Codes',
    'Who handles permits for my project?',
    /\b(who|you handle|you get|you pull|you obtain)\b.*\b(permit|permits)\b/,
    'Permit responsibilities should be agreed in the written scope, including who prepares plans, submits applications, pays fees and schedules inspections. Ask AXIUM to confirm the arrangement for your project.',
    PERMITS
  ),

  faq(
    'Permits & Codes',
    'Do kitchen and bathroom remodels need permits?',
    /\b(permit|permits)\b.*\b(kitchen|bathroom)\b|\b(kitchen|bathroom)\b.*\b(permit|permits)\b/,
    'In the City of Los Angeles, some residential kitchen and bathroom renovations without structural modifications qualify for express permits. Structural or layout changes may need a more detailed review. Other cities have separate procedures.',
    LADBS
  ),

  faq(
    'New Construction',
    'Do you handle demolition?',
    /\b(demolition|demolish|tear down|demo work)\b/,
    'Demolition may be part of an approved construction scope. Required permits, utility coordination, hazardous material assessment and site protection should be addressed before work starts. Discuss the site with AXIUM.'
  ),

  faq(
    'New Construction',
    'What is rough-in work?',
    /\b(rough.in|rough plumbing|rough electrical|rough mechanical)\b/,
    'Rough-in is the installation of concealed building systems before finishes are installed. The applicable inspections should be completed before work is covered.',
    INSPECTIONS
  ),

  faq(
    'ADU & JADU',
    'Can an ADU have a separate entrance?',
    /\b(adu|jadu)\b.*\b(entrance|entry|door)\b|\b(entrance|entry)\b.*\b(adu|jadu)\b/,
    'Independent access is an important part of ADU and JADU design. The required layout and entrances depend on the unit type and property. Confirm the design with the local permitting agency.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Does an ADU need fire sprinklers?',
    /\b(adu|jadu)\b.*\b(sprinkler|sprinklers)\b|\b(sprinkler|sprinklers)\b.*\b(adu|jadu)\b/,
    'California ADU law has specific limits on requiring sprinklers when the primary residence does not require them. Site and building conditions still need fire and life-safety review. Consult the applicable authority.',
    HCD
  ),

  faq(
    'Commercial',
    'What is required before signing a commercial lease?',
    /\b(before signing a lease|before leasing|lease a space|sign a commercial lease)\b/,
    'Check whether the planned business use is permitted, the premises can support required systems and accessibility, and the landlord agrees to proposed improvements. Review the lease and agency requirements with qualified advisers.',
    LADBS
  ),

  /* ===============================
     AXIUM GENERAL CONTRACTING
  =============================== */

  faq(
    'AXIUM',
    'How can I contact your team?',
    /\b(contact|phone|telephone|call|email|speak to|talk to|human|representative)\b/,
    'Call (818) 238-7558, email axiumgc@gmail.com, or use our quote request form. Tell us the project type and location so the team can follow up.'
  ),

  faq(
    'AXIUM',
    'What areas do you serve?',
    /\b(service area|areas? do you|do you serve|do you work in|do you cover|where are you|where do you|where is your|based in)\b/,
    'We serve Greater Los Angeles, including the San Fernando Valley, Hollywood, Glendale, Burbank, Pasadena, Santa Monica and surrounding communities. Contact us to confirm your specific location.'
  ),

  faq(
    'AXIUM',
    'Can I schedule a consultation?',
    /\b(appointment|consultation|site visit|meet with|schedule a meeting)\b/,
    'Use the contact form or call us to discuss your project and arrange the next steps. The team will confirm availability and any consultation arrangements.'
  ),

  faq(
    'AXIUM',
    'What are your business hours?',
    /\b(business hours|office hours|open today|weekends|hours of operation)\b/,
    'Please call (818) 238-7558 or email axiumgc@gmail.com to confirm current business hours and availability.'
  ),

  faq(
    'AXIUM',
    'What is your contractor license number?',
    /\b(licen[sc]e number|licensed|licen[sc]e status|have (a |your )?licen[sc]e|contractor licen[sc]e|cslb|licen[sc]e verify|check.*licen[sc]e|verify.*licen[sc]e)\b/,
    'Please contact AXIUM for current licensing details. California contractor license status can also be verified directly with CSLB. Do not rely on an unverified license number.',
    LICENSE
  ),

  faq(
    'AXIUM',
    'Are you insured and bonded?',
    /\b(insur\w*|bonded|bond number|workers compensation|workers comp)\b/,
    'Contact the team to request current bonding and insurance documentation applicable to your project. Verify coverage before signing a construction contract.',
    LICENSE
  ),

  faq(
    'AXIUM',
    'Do you offer warranties?',
    /\b(warrant\w*|guarantee\w*)\b/,
    'Warranty terms depend on the work, materials, manufacturer coverage and written contract. Ask the team to explain the applicable warranty and exclusions before signing.'
  ),

  faq(
    'AXIUM',
    'Can I see examples of your work?',
    /\b(portfolio|examples? of (your )?work|past projects|photos|references|reviews|testimonials)\b/,
    'Explore the Projects section for illustrative project examples and the Testimonials section for feedback. Contact our team for verified references and details about relevant completed work.'
  ),

  /* ===============================
     ESTIMATES, BUDGET AND SCHEDULES
  =============================== */

  faq(
    'Planning & Budget',
    'How can I request a quote?',
    /\b(request|get|need|want|provide|send)\b.*\b(quote|estimate|bid|proposal)\b|\b(free estimate|free quote)\b/,
    'Use Request a Quote to share your project type, location, approximate size, plans if available, and desired timeline. AXIUM can discuss scope and estimate arrangements with you.'
  ),

  faq(
    'Planning & Budget',
    'How much will my project cost?',
    /\b(how much|cost|costs|price|pricing|budget|per square foot|expensive|afford)\b/,
    'Pricing depends on scope, size, site access, existing conditions, labor, materials, design, permits and utility work. A site-specific written estimate is more useful than a generic price per square foot. Share your plans and budget with our team.'
  ),

  faq(
    'Planning & Budget',
    'How long does construction take?',
    /\b(how long|timeline|duration|how many (days|weeks|months)|completion date|finish by)\b/,
    'Timing depends on design, approvals, material lead times, construction scope, inspections and site conditions. A small renovation and a ground-up building have very different schedules. The team can develop a project-specific schedule.'
  ),

  faq(
    'Planning & Budget',
    'What causes construction delays?',
    /\b(delay\w*|behind schedule|lead time|backorder)\b/,
    'Common delays include plan corrections, material availability, weather, concealed conditions, inspections and late design decisions. Early selections and clear coordination can reduce avoidable delays.'
  ),

  faq(
    'Planning & Budget',
    'When can you start my project?',
    /\b(when can you start|start date|availability|available to start|start construction|how soon)\b/,
    'Start dates depend on current availability, project readiness, contracts, materials and required approvals. Contact AXIUM to discuss your preferred schedule.'
  ),

  faq(
    'Planning & Budget',
    'What information do I need for an estimate?',
    /\b(what (information|documents|details)|prepare for|bring to)\b.*\b(estimate|quote|consultation|meeting)\b/,
    'Prepare your property city, project goals, approximate dimensions, photos, existing plans if available, preferred materials, budget range and timeline. You can begin even without final drawings.'
  ),

  faq(
    'Planning & Budget',
    'How do construction payments work?',
    /\b(payment\w*|progress billing|installment\w*|pay schedule)\b/,
    'Payment terms should be clearly stated in the written agreement, with milestones tied to work performed and materials supplied as required by law. Ask for the full payment schedule before signing.',
    CSLB
  ),

  faq(
    'Planning & Budget',
    'How much is the down payment?',
    /\b(down payment|deposit|upfront|up front)\b/,
    'For California home improvement contracts, the usual legal limit is $1,000 or 10% of the contract price, whichever is less. Certain exceptions apply; new construction and commercial contracts may be treated differently. Confirm the contract type and current CSLB guidance.',
    CSLB
  ),

  faq(
    'Planning & Budget',
    'Do you offer financing?',
    /\b(financ\w*|loan\w*|credit card|credit score)\b/,
    'Contact AXIUM to confirm available payment options. The assistant cannot promise financing, approval, interest rates or lender arrangements.'
  ),

  faq(
    'Planning & Budget',
    'What is a change order?',
    /\b(change order|change the scope|additional work|extra work|scope change)\b/,
    'A change order records a modification of the agreed work, cost or schedule. For California home improvement contracts, required changes must be documented and signed before the changed work begins.',
    CSLB
  ),

  faq(
    'Planning & Budget',
    'What should a construction contract include?',
    /\b(contract|written agreement|agreement|cancellation|cancel contract)\b/,
    'A clear contract should identify the parties, detailed scope, materials, price, payment schedule, approximate dates, changes, and required legal disclosures. Review the applicable CSLB consumer guidance before signing.',
    CSLB
  ),

  faq(
    'Planning & Budget',
    'What happens if hidden damage is discovered?',
    /\b(hidden|concealed|unexpected|unforeseen)\b.*\b(damage|condition|problem|rot|issue)\b/,
    'Concealed conditions may require evaluation and a revised scope. Work affecting safety should be assessed by qualified professionals; agree on any price or schedule changes in writing before proceeding.'
  ),

  faq(
    'Planning & Budget',
    'Can I supply my own materials?',
    /\b(my own materials|owner supplied|supply my own|buy my own|customer supplied)\b/,
    'Discuss owner-supplied materials in advance, including compatibility, delivery, storage, installation responsibilities and warranty coverage. Include the agreed responsibilities in the contract.'
  ),

  faq(
    'Planning & Budget',
    'What is a punch list?',
    /\b(punch list|final walkthrough|walk through|closeout)\b/,
    'A punch list records remaining corrections or finishing items identified toward project completion. Review applicable final approvals, agreed corrections and closeout documents before closing the project.'
  ),

  faq(
    'Planning & Budget',
    'Can I make changes during construction?',
    /\b(change my mind|change during|make changes|modify plans after)\b/,
    'Changes may be possible, but can affect cost, timing and approvals. Discuss them before work is changed and document agreed changes through the applicable written process.',
    CSLB
  ),

  /* ===============================
     ADU AND JADU CONSTRUCTION
  =============================== */

  faq(
    'ADU & JADU',
    'What is a JADU?',
    /\b(jadu|jdu|junior accessory dwelling)\b.*\b(what|mean|definition|size|square feet|sq ft|maximum|how big)\b|\b(what|define|difference)\b.*\b(jadu|jdu|junior accessory dwelling)\b/,
    'A Junior Accessory Dwelling Unit is a smaller living unit inside a single-family home, with no more than 500 square feet of interior livable space. It has an efficiency kitchen and may use its own bathroom or share the existing home’s bathroom.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Can I rent out my ADU?',
    /\b(rent\w*|airbnb|short.term|lease\w*|rental income)\b.*\b(adu|jadu|jdu|granny flat)\b|\b(adu|jadu|jdu)\b.*\b(rent\w*|airbnb|short.term|lease\w*)\b/,
    'ADUs can provide long-term housing or potential rental income, but rental duration, eligibility and restrictions depend on the unit and jurisdiction. Do not assume short-term rentals are allowed. Check applicable local rules.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Do ADUs require parking?',
    /\b(parking|replacement parking|parking space)\b.*\b(adu|jadu|garage)\b|\b(adu|jadu|garage conversion)\b.*\bparking\b/,
    'Many California ADUs qualify for parking exemptions, including certain units near transit or within existing structures. Other ADUs may have limited parking requirements. The exact rule depends on the property and type of unit.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'How large can an ADU be?',
    /\b(adu|accessory dwelling)\b.*\b(size|square feet|sq ft|square footage|maximum|how big|sizes?)\b|\b(how big|maximum|size limit|square footage)\b.*\badu\b/,
    'California law establishes protections for ADU sizes, but allowable size depends on the unit type, bedrooms, local ordinance and site. Do not assume a universal maximum. JADUs are limited to 500 square feet. A site review can confirm what is feasible.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'What are ADU setback requirements?',
    /\b(setback\w*|property line|distance from fence)\b.*\badu\b|\badu\b.*\b(setback\w*|property line|distance from fence)\b/,
    'State ADU law generally limits side and rear setbacks for new attached or detached ADUs to four feet, with exceptions and separate rules for certain conversions and coastal locations. Building separation and fire safety can also affect placement.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'How long does ADU permit approval take?',
    /\b(adu|jadu)\b.*\b(permit approval|plan check|approval time|permit timeline|60 days|permit take|permit processing)\b|\b(permit approval|plan check|approval time|60 days)\b.*\b(adu|jadu)\b/,
    'California generally requires a decision within 60 days after a complete qualifying ADU or JADU application is received on a lot with an existing dwelling. Exceptions and separate review processes may apply. Design, application preparation and construction are not included.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Can I convert a garage into an ADU?',
    /\b(garage conversion|convert\w* (my |a |the |an |existing )*garage|garage.*\badu\b)\b/,
    'A garage may be eligible for conversion into an ADU. Existing construction, foundation, ceiling height, fire separation, ventilation and utility connections must be evaluated for dwelling standards. Obtain the required approvals before converting.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'What is a detached ADU?',
    /\b(detached adu|backyard cottage|backyard adu|standalone adu|separate adu)\b/,
    'A detached ADU is a separate dwelling on the same property as an existing or proposed primary residence. Its design and location must meet applicable dwelling and site requirements.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'What is an attached ADU?',
    /\b(attached adu|attached accessory dwelling|adu attached)\b/,
    'An attached ADU connects to the main residence or an eligible structure, while providing independent living facilities. Its feasibility depends on the layout, structural conditions and applicable rules.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Can I build more than one ADU?',
    /\b(multiple adus|two adus|more than one adu|how many adus|multifamily adu|adu and jadu)\b/,
    'State law allows different ADU combinations depending on whether the lot has single-family or multifamily housing and other conditions. The permitted number must be confirmed for your particular lot.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Do ADUs require separate utility meters?',
    /\b(utility meter|separate meter|separate utilities|utility connection|sewer connection)\b/,
    'Utility connection and metering requirements depend on the unit type, existing services, local agency and utility provider. Review water, sewer, electrical capacity and possible fees before construction.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Can I build an ADU on my property?',
    /\b(can i|can we|can you|allowed|eligible|qualify|feasib\w*)\b.*\b(adu|jadu|jdu|granny flat)\b/,
    'Many California residential properties may qualify for an ADU, but zoning, existing dwellings, site conditions, safety rules and other requirements must be checked. AXIUM can discuss the next steps for a property-specific review.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'Do I need a permit for an ADU?',
    /\b(adu|jadu|jdu)\b.*\b(permit|approval)\b|\b(permit|approval)\b.*\b(adu|jadu|jdu)\b/,
    'ADU and JADU projects require applicable building approvals. The required documents and permits depend on the unit and jurisdiction. Confirm with your local building department before construction.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'What is the difference between an ADU and a JADU?',
    /\b(difference between|compare)\b.*\b(adu|jadu)\b/,
    'An ADU provides independent dwelling facilities and may be detached, attached or converted. A JADU must be inside a single-family residence and cannot exceed 500 square feet of interior living space.',
    HCD
  ),

  faq(
    'ADU & JADU',
    'What is an ADU?',
    /\b(what is an? adu|adu meaning|accessory dwelling unit|granny flat|in law unit|in-law suite|adu construction|build adu|build an adu|adus?)\b/,
    'An Accessory Dwelling Unit is an additional residence with its own living, sleeping, cooking and sanitation facilities. It may be freestanding, attached or created from an eligible existing structure. AXIUM offers ADU and JADU construction services.',
    HCD
  ),

  /* ===============================
     BUILDING PERMITS AND CODES
  =============================== */

  faq(
    'Permits & Codes',
    'Do I need a building permit?',
    /\b(permit\w*|permission to build)\b/,
    'New buildings, additions and many alterations require permits. The City of Los Angeles offers different permit routes depending on the work; nearby cities have their own building departments. Verify the requirements before work begins.',
    LADBS
  ),

  faq(
    'Permits & Codes',
    'What is building plan check?',
    /\b(plan check|plan review|building department review|approved plans)\b/,
    'Plan check is the building department review of drawings and supporting documents before permit issuance where required. Corrections, agency clearances and resubmittals may be needed.',
    PERMITS
  ),

  faq(
    'Permits & Codes',
    'What happens during inspections?',
    /\b(inspection\w*|inspector|inspect the work)\b/,
    'Required inspections occur at appropriate construction milestones. Work may need to remain visible until inspected, and applicable final approvals are needed before closeout.',
    INSPECTIONS
  ),

  faq(
    'Permits & Codes',
    'How can I check my property zoning?',
    /\b(zoning|zimas|land use|lot coverage|setback\w*|property line)\b/,
    'For properties in the City of Los Angeles, ZIMAS provides parcel and zoning information. Other cities and unincorporated areas use their own tools. A zoning search is a starting point, not a project approval.',
    ZONING
  ),

  faq(
    'Permits & Codes',
    'What is Title 24?',
    /\b(title\s*24|energy code|energy efficiency|calgreen|green building)\b/,
    'Title 24 is California’s building standards framework. Its energy provisions apply to relevant new construction and alterations. The 2025 Energy Code and applicable local requirements should be checked for each project.',
    ENERGY
  ),

  faq(
    'Permits & Codes',
    'What is a Certificate of Occupancy?',
    /\b(certificate of occupancy|occupancy certificate|\bcofo\b|occupancy permit)\b/,
    'A Certificate of Occupancy documents approval for an applicable building or occupancy after required construction and final inspections. Ask the building department whether one is needed for your scope.',
    PERMITS
  ),

  faq(
    'Permits & Codes',
    'Do I need an architect or engineer?',
    /\b(architect\w*|engineer\w*|structural calculations|drawings|blueprints|design plans)\b/,
    'Many additions, structural alterations and new buildings require drawings and sometimes licensed design professionals. The necessary documentation depends on your project and local agency. Discuss designer responsibilities and fees with the team.',
    LADBS
  ),

  faq(
    'Permits & Codes',
    'Can unpermitted work be legalized?',
    /\b(unpermitted|illegal addition|legaliz\w*|without a permit|existing violation)\b/,
    'Existing unpermitted work may need a permit, as-built plans, inspections and corrective construction. Approval is not guaranteed. Contact the jurisdiction for the applicable legalization process.',
    LADBS
  ),

  /* ===============================
     NEW CONSTRUCTION
  =============================== */

  faq(
    'New Construction',
    'What is included in ground-up construction?',
    /\b(ground.up|new construction|custom home|build a house|build a home|new home)\b/,
    'Ground-up construction can include site preparation, foundation, framing, exterior enclosure, building systems, interiors and final inspections. Exact work, exclusions and responsibilities should be defined in the project agreement.'
  ),

  faq(
    'New Construction',
    'What are the main construction phases?',
    /\b(construction phases|construction process|construction stages|steps of construction|how does construction work)\b/,
    'A typical sequence includes planning and approvals, site work, foundation, structural framing, rough utilities, enclosure, insulation and finishes, followed by required inspections and closeout.'
  ),

  faq(
    'New Construction',
    'Do you build foundations?',
    /\b(foundation\w*|concrete slab|footing\w*|rebar|concrete work)\b/,
    'Foundation work may form part of a new building, addition or ADU. Type and design depend on loads, soils and site conditions. A qualified design professional and required inspections should guide the work.',
    LADBS
  ),

  faq(
    'New Construction',
    'Do you handle structural framing?',
    /\b(framing|wood frame|structural frame|steel framing)\b/,
    'Framing is the structural framework for floors, walls and roofs. It is coordinated with approved plans, structural requirements and building inspections. Contact AXIUM to discuss your scope.'
  ),

  faq(
    'New Construction',
    'What about hillside or difficult lots?',
    /\b(hillside|steep lot|sloping lot|slope|grading|retaining wall)\b/,
    'Difficult sites may need additional survey information, geotechnical review, engineered foundations or retaining structures. Access, grading, drainage and required approvals affect feasibility and cost. Contact the team to review the site.'
  ),

  faq(
    'New Construction',
    'Can construction include electrical and plumbing?',
    /\b(electrical|plumbing|hvac|heating|air conditioning|mechanical)\b/,
    'New construction and major renovations may include coordination of electrical, plumbing and mechanical trades. Exact systems and specialized work depend on approved plans, permits and contract scope.'
  ),

  /* ===============================
     HOME ADDITIONS AND REMODELING
  =============================== */

  faq(
    'Remodeling',
    'What is a home addition?',
    /\b(home addition|room addition|second story|second floor|add a room|expand my home|add square footage|home additions)\b/,
    'An addition enlarges the existing building, such as a bedroom, family room or other living space. Feasibility depends on site limits, structural design, utilities and permits.'
  ),

  faq(
    'Remodeling',
    'Do you remodel kitchens?',
    /\b(kitchen\w*|cabinet\w*|countertop\w*)\b/,
    'Kitchen remodeling can include layout changes, cabinetry, countertops, flooring, lighting and plumbing coordination. In Los Angeles, certain nonstructural kitchen remodels may qualify for express permits; more extensive work may need plan review.',
    LADBS
  ),

  faq(
    'Remodeling',
    'Do you remodel bathrooms?',
    /\b(bathroom\w*|shower\w*|bathtub|vanity)\b/,
    'Bathroom remodeling may cover fixtures, tile, waterproofing, ventilation, lighting and layout improvements. In Los Angeles, some nonstructural residential bathroom projects qualify for express permits.',
    LADBS
  ),

  faq(
    'Remodeling',
    'Can you remove a load-bearing wall?',
    /\b(load.bearing|bearing wall|remove a wall|open concept|knock down a wall|structural wall)\b/,
    'A structural wall may be altered only after qualified evaluation and appropriate approved design and permits. Never remove or modify a potentially load-bearing wall without professional review.',
    LADBS
  ),

  faq(
    'Remodeling',
    'Can I live at home during remodeling?',
    /\b(live (in|at)|stay (in|at)|move out|occupied home|remain in)\b/,
    'It depends on the scope, dust isolation, safe access, noise and whether essential utilities and bathrooms remain available. Major structural work or hazardous conditions may make temporary relocation appropriate. Discuss a safe plan before work starts.'
  ),

  faq(
    'Remodeling',
    'What about lead paint in older homes?',
    /\b(lead paint|lead.based paint|pre.1978|asbestos|hazardous materials)\b/,
    'Older buildings may contain hazardous materials. For covered projects disturbing paint in pre-1978 housing, EPA lead-safe requirements may apply. Suspected lead or asbestos should be assessed by appropriately qualified professionals before disturbance.',
    LEAD
  ),

  faq(
    'Remodeling',
    'Can you renovate my entire home?',
    /\b(whole home|full home|complete home|entire home|remodel\w*|renovat\w*)\b/,
    'Whole-home renovation may include layout, interior finishes, building systems and structural changes. The plan should define priorities, approvals, phasing and budget before work begins.'
  ),

  faq(
    'Remodeling',
    'How do I choose finishes?',
    /\b(finishes|material selection|choose materials|flooring|tile|paint colors)\b/,
    'Select finishes based on durability, budget, maintenance, appearance and availability. Confirm product specifications and ordering deadlines early to reduce delays.'
  ),

  /* ===============================
     COMMERCIAL CONSTRUCTION
  =============================== */

  faq(
    'Commercial',
    'What is a commercial tenant improvement?',
    /\b(tenant improvement|tenant build.out|commercial build.out|commercial remodel|ti construction)\b/,
    'A tenant improvement adapts an existing commercial space for a business. Depending on the scope, work may include partitions, finishes, lighting, plumbing, mechanical systems and applicable accessibility upgrades.'
  ),

  faq(
    'Commercial',
    'Do you renovate offices and retail spaces?',
    /\b(office\s+(remodel|renovation|build|space)|retail|storefront|commercial construction|commercial space|office build.out)\b/,
    'AXIUM offers commercial tenant improvements. Office and retail projects can involve new layouts, finishes and building-system coordination according to the approved plans and scope.'
  ),

  faq(
    'Commercial',
    'Can you build out a restaurant?',
    /\b(restaurant|commercial kitchen|food service|cafe)\b/,
    'Restaurant build-outs can require specialized ventilation, plumbing, electrical, health department and fire approvals. Contact AXIUM to confirm whether your proposed scope is a fit.',
    LADBS
  ),

  faq(
    'Commercial',
    'What about ADA accessibility?',
    /\b(ada|accessibility|accessible restroom|wheelchair|disabled access)\b/,
    'Commercial alterations may trigger applicable accessibility obligations. Accessible routes, entrances, restrooms and other elements should be reviewed against current federal, California and local requirements by qualified professionals.',
    ADA
  ),

  faq(
    'Commercial',
    'What if I change the use of a commercial space?',
    /\b(change of use|change of occupancy|occupancy classification|new use|business use)\b/,
    'A change in use or occupancy can trigger plan review and building, fire, accessibility or other requirements. Confirm the proposed business use with the jurisdiction before leasing or starting construction.',
    LADBS
  ),

  faq(
    'Commercial',
    'Can work be phased around business hours?',
    /\b(after hours|night work|business remains open|phased construction|keep my business open)\b/,
    'Phased or off-hours work may be possible depending on access, lease conditions, site rules, safety and crew availability. Discuss the operating requirements before establishing a schedule.'
  ),

  faq(
    'Commercial',
    'Who approves tenant improvements?',
    /\b(landlord|lease approval|property manager|tenant approval)\b/,
    'Tenant improvements may require property-owner or landlord approval in addition to permits and other applicable agency approvals. Review your lease and obtain necessary authorizations before work starts.'
  ),

  /* ===============================
     GENERAL SERVICES
  =============================== */

  faq(
    'AXIUM',
    'What services do you offer?',
    /\b(what services|services do|what do you do|services|what kind of projects|general contractor)\b/,
    'AXIUM offers new construction, home additions and remodeling, ADU and JADU construction, and commercial tenant improvements. Tell us what you are planning so we can discuss your project.'
  ),

  faq(
    'AXIUM',
    'Do you work on residential and commercial projects?',
    /\b(residential|commercial)\b/,
    'AXIUM’s listed services include both residential and commercial construction. Contact the team to confirm the scope and whether your specific project is a fit.'
  )

];

/* ===============================
   QUESTION CATEGORIES
=============================== */

export const categories = [
  'AXIUM',
  'Planning & Budget',
  'ADU & JADU',
  'Permits & Codes',
  'New Construction',
  'Remodeling',
  'Commercial'
];

/* ===============================
   POPULAR QUESTIONS
=============================== */

export const popular = [
  'How can I request a quote?',
  'How much will my project cost?',
  'Can I build an ADU on my property?',
  'What areas do you serve?',
  'Do I need a building permit?'
];

/* ===============================
   QUESTION NORMALIZATION
=============================== */

const normalize = text =>
  text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/* ===============================
   FALLBACK RESPONSE
=============================== */

const fallback = {
  answer:
    'I can help with general construction questions, but our team is best placed to answer your specific question. Please contact AXIUM for a project-specific response.',

  contact: true
};

/* ===============================
   ANSWER MATCHING ENGINE
=============================== */

export function getReply(question) {
  const q = normalize(question);

  if (!q) return fallback;

  // Greetings

  if (
    /^(hi|hello|hey|good morning|good evening|good afternoon)$/.test(q)
  ) {
    return {
      answer:
        'Hello! What are you planning? You can ask about ADUs, remodels, estimates, permits or commercial construction.'
    };
  }

  // Thank-you messages

  if (
    /^(thanks|thank you|thank you so much)$/.test(q)
  ) {
    return {
      answer:
        'You’re welcome! Ask another question whenever you’re ready.'
    };
  }

  // Exact question match

  const exact = faqs.find(
    item => normalize(item.question) === q
  );

  if (exact) return exact;

  // Avoid unrelated topics

  if (
    /\b(spaceship|stock market|crypto|politics|medical|weather forecast)\b/.test(q)
  ) {
    return fallback;
  }

  // Prioritize specific questions over general topics.

  const priority = [
    'How much is the down payment?',
    'How long does ADU permit approval take?',
    'Do ADUs require parking?',
    'What are ADU setback requirements?',
    'Do you offer financing?',
    'What is a change order?',
    'What information do I need for an estimate?',
    'What is the difference between an ADU and a JADU?',
    'What if I change the use of a commercial space?',
    'Can you build out a restaurant?'
  ];

  for (const name of priority) {
    const item = faqs.find(
      row => row.question === name
    );

    if (item && item.match.test(q)) {
      return item;
    }
  }

  // Prioritize specific ADU questions.

  if (
    /\b(adu|adus|jadu|jadus|jdu)\b/.test(q)
  ) {
    const specific = faqs.find(
      item =>
        item.category === 'ADU & JADU' &&
        item.question !== 'What is an ADU?' &&
        item.question !== 'What is a JADU?' &&
        item.match.test(q)
    );

    if (
      specific &&
      !/\b(cost|price|budget|estimate|how much)\b/.test(q) &&
      !(
        /\b(how long|timeline|duration)\b/.test(q) &&
        !/\b(permit|approval)\b/.test(q)
      )
    ) {
      return specific;
    }
  }

  return (
    faqs.find(item => item.match.test(q)) ||
    fallback
  );
}

export const getAnswer = question =>
  getReply(question).answer;