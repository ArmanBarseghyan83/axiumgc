/* AXIUM FAQ knowledge base. Reviewed December 17, 2026. Review official guidance before launch and whenever rules change. */
const HCD = ['California HCD – ADU Handbook', 'https://www.hcd.ca.gov/building-standards/adu/handbook'];
const LADBS = ['Los Angeles Building & Safety – permit guidance', 'https://dbs.lacity.gov/start?role=homeowner'];
const PERMITS = ['LADBS – permit process', 'https://dbs.lacity.gov/node/2337'];
const INSPECTIONS = ['LADBS – inspections', 'https://dbs.lacity.gov/node/2354'];
const CSLB = ['California CSLB – contracts', 'https://cslb.ca.gov/Consumers/Hire_a_Contractor/Contracts_And_Binding_Agreements.aspx'];
const LICENSE = ['CSLB – check a license', 'https://www2.cslb.ca.gov/onlineservices/CheckLicenseII/CheckLicense.aspx'];
const ENERGY = ['California Energy Commission – energy standards', 'https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards/2025-building-energy-efficiency'];
const ZONING = ['LA City Planning – zoning search', 'https://planning.lacity.gov/zoning/zoning-search'];
const ADA = ['U.S. Department of Justice – accessibility guidance', 'https://www.ada.gov/resources/title-iii-primer/'];
const LIENS = ['CSLB – lien waiver and release forms', 'https://www2.cslb.ca.gov/Consumers/Legal_Issues_For_Consumers/Mechanics_Lien/Conditional_And_Unconditional_Waiver_Release_Form.aspx'];
const CANCEL = ['CSLB – cancellation rights and exceptions', 'https://www.cslb.ca.gov/consumers/hire_a_contractor/Home_Improvement_Contracts/Warnings_And_Exceptions.aspx'];
const LEAD = ['U.S. EPA – lead-safe renovation', 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program'];

const contactQuestions = new Set([
  'How can I contact your team?', 'Can I schedule a consultation?',
  'How can I request a quote?', 'Can I request a quote without finished plans?',
  'What information do I need for an estimate?', 'When can you start my project?',
  'Are you insured and bonded?', 'Do you offer financing?',
  'Is this a live AI chat or a person?', 'Can I send plans or photos?',
]);
const faq = (category, question, match, answer, source = null) =>
  ({ category, question, match, answer, source, contact: contactQuestions.has(question) });

/* More specific topics appear before general ones. */
export const faqs = [
  // Company, project preparation and common owner questions.
  faq('AXIUM', 'How does the AXIUM construction process work?', /\b(our process|axium process|your process|how do you work|working with axium|what sets (you|axium) apart|steps (to|of) (working|getting started))\b/,
    'Our process begins with a discussion of your goals, followed by planning and a written proposal, coordination of the agreed construction work, and a final walkthrough. See Our Process on the website. The exact steps depend on the project.'),
  faq('AXIUM', 'Are your project gallery images actual AXIUM projects?', /\b(gallery|images?|pictures?|photos?|portfolio)\b.*\b(real|actual|completed|illustrat\w*|ai.generated|stock)\b|\b(real|actual|completed|illustrat\w*|ai.generated|stock)\b.*\b(gallery|images?|pictures?|photos?|portfolio)\b/,
    'The gallery contains illustrative examples of construction and design possibilities, not a record of completed AXIUM projects. Ask the team about documented experience relevant to your plans.'),
  faq('AXIUM', 'How can I read customer reviews?', /\b(review\w*|testimonial\w*|ratings?|stars?|customer feedback)\b/,
    'Our What Sets Us Apart section describes the standards we aim to bring to each project; it is not a collection of customer reviews. Verified customer reviews and project references may be added as they become available.'),
  faq('AXIUM', 'What does the team experience section mean?', /\b(team experience|years of experience|trade experience|projects worked on|clients served|experience numbers|experience stats)\b/,
    'The experience section describes the team’s trade experience, including work performed before AXIUM was established. It does not represent projects completed or clients served by AXIUM as a company.'),
  faq('AXIUM', 'Is this a live AI chat or a person?', /\b(live chat|live ai|real person|chatbot|ai assistant|automated assistant|who are you|are you (a |an )?(robot|bot|person|ai))\b/,
    'I am AXIUM’s automated FAQ assistant. I use predefined information and do not provide live AI or project-specific professional advice. To speak with the team, use the contact options below.'),
  faq('AXIUM', 'Can I send plans or photos?', /\b(send|upload|attach|share|email)\b.*\b(plans|drawings|blueprints|photos|pictures|files|documents)\b/,
    'The quote form does not accept attachments. Describe your project first or email axiumgc@gmail.com to discuss how to share relevant drawings or photos securely. Do not send sensitive personal information.'),
  faq('AXIUM', 'Is my information private?', /\b(privacy|personal information|store my (information|data|messages)|save my (chat|messages)|track me|data protection)\b/,
    'This FAQ assistant runs in your browser and does not automatically send your chat messages to AXIUM. Contact form submissions are handled separately. See our Privacy Policy for details about the website and its service providers.', ['AXIUM Privacy Policy', './privacy.html']),
  faq('AXIUM', 'Do you offer emergency repair services?', /\b(emergency repair|emergency service|24.hour|24\/7|urgent repair)\b/,
    'Emergency response or round-the-clock service is not confirmed. If there is an immediate threat to safety, leave the affected area and contact the appropriate emergency services. For non-emergency construction inquiries, contact our team.'),
  faq('Planning & Budget', 'Can I request a quote without finished plans?', /\b(without (finished |final |approved )?(plans|drawings|blueprints)|no (plans|drawings|blueprints)|dont have (any )?(plans|drawings)|before (plans|drawings) (are|are ready))\b/,
    'Yes, you can discuss a project at the concept stage. Preliminary information helps identify next steps, but reliable construction pricing usually requires a defined scope, property review and any necessary drawings.'),
  faq('Planning & Budget', 'What is the difference between an estimate and a contract?', /\b(difference between|estimate vs|quote vs|binding estimate)\b.*\b(estimate|quote|contract|proposal)\b/,
    'An estimate is an initial assessment of likely cost based on available information. A signed contract establishes the agreed scope, price, terms and obligations. Confirm what each document includes and whether it creates binding obligations before signing.', CSLB),
  faq('Planning & Budget', 'Should I include a contingency in my budget?', /\b(contingenc\w*|budget buffer|reserve fund|unexpected costs|cost overrun)\b/,
    'A contingency is money set aside for unforeseen conditions or approved scope changes. The appropriate amount depends on the project and existing conditions. It should not replace a clear scope, written pricing or an agreed change-order process.'),
  faq('Planning & Budget', 'How can I obtain lien releases?', /\b(lien\w*|waiver|waivers)\b/,
    'California has statutory conditional and unconditional lien waiver forms for progress and final payments. Ask which releases are appropriate for the contractor, subcontractors and suppliers, and review CSLB’s guidance before making payments.', LIENS),
  faq('Planning & Budget', 'Can I cancel a home improvement contract?', /\b(cancel\w*|rescind|cooling.off|right to cancel)\b.*\b(contract|agreement|job|project)\b|\b(contract|agreement)\b.*\b(cancel\w*|rescind)\b/,
    'Many California home improvement transactions have a cancellation period, with different rules for certain contracts and consumers age 65 or older. Review the cancellation notice in your signed agreement and current CSLB guidance promptly. Seek qualified legal advice for a specific dispute.', CANCEL),
  faq('Planning & Budget', 'Are permit fees included in the estimate?', /\b(permit fees?|permit costs?|plan check fees?)\b.*\b(includ\w*|estimat\w*|quote|budget|pay|separate)\b|\b(includ\w*|who pays|pay for|quote|estimate)\b.*\b(permit fees?|permit costs?|plan check fees?)\b/,
    'Permit, plan review, agency and utility fees should be identified as included, excluded or allowances in the written proposal. Confirm who is responsible for each charge before signing.', CSLB),
  faq('Planning & Budget', 'How will I receive project updates?', /\b(project updates|progress updates|communication|keep me informed|how often.*update|point of contact)\b/,
    'Before work begins, discuss the designated point of contact and how progress, upcoming decisions and proposed changes will be communicated. The agreed communication arrangements should reflect your project’s needs.'),
  faq('Planning & Budget', 'What documents should I receive at project closeout?', /\b(closeout documents|final documents|warranty documents|handover|project handover|completion documents)\b/,
    'Depending on the scope, closeout may include final inspection records, relevant warranties, product manuals and applicable payment or lien-release documents. Clarify required handover items in your written agreement.', LIENS),
  faq('ADU & JADU', 'Are there impact fees or utility charges for an ADU?', /\b(adu|jadu|adus|jadus)\b.*\b(impact fee|impact fees|connection fee|connection fees|capacity charge|capacity charges|school fee|school fees)\b|\b(impact fees?|connection fees?|capacity charges?|school fees?)\b.*\b(adu|jadu|adus|jadus)\b/,
    'California generally exempts qualifying ADUs of 750 square feet or less and JADUs of 500 square feet or less from specified development impact fees. School fees, permit charges and utility connection fees are separate and may be governed by other rules. Ask the relevant agencies for a property-specific breakdown.', HCD),
  faq('ADU & JADU', 'Do I have to live on the property if I build an ADU or JADU?', /\b(owner.occup\w*|live on (the|my) property|owner (must|has to) live|live in (the|my) main house)\b/,
    'California generally prohibits local owner-occupancy requirements for ADUs, except certain separately sold affordable units. For JADUs sharing sanitation facilities with the primary residence, owner occupancy generally applies; other JADUs are exempt under current state law. Check the HCD handbook for the applicable ownership and unit-specific exceptions.', HCD),
  faq('ADU & JADU', 'Can I build an ADU on a multifamily property?', /\b(multifamily|multi.family|apartment building|duplex)\b.*\b(adu|adus|jadu)\b|\b(adu|adus|jadu)\b.*\b(multifamily|multi.family|apartment building|duplex)\b/,
    'Multifamily properties may qualify for ADUs under rules that differ from single-family lots. The permitted configurations and number depend on existing or proposed buildings and site conditions. Review the current state rules and local requirements.', HCD),
  faq('ADU & JADU', 'Are preapproved ADU plans available?', /\b(pre.approved|standard plans?|permit.ready plans?|stock plans?)\b.*\b(adu|adus)\b|\b(adu|adus)\b.*\b(pre.approved|standard plans?|permit.ready plans?|stock plans?)\b/,
    'Some jurisdictions publish standardized or preapproved ADU plans. These may simplify some design work, but the proposed location, foundation, utilities and other property-specific requirements still need applicable review and approvals.', HCD),
  faq('Permits & Codes', 'Which building department handles my property?', /\b(which|what|find|nearest)\b.*\b(building department|permitting agency|permit office|jurisdiction)\b|\b(city or county|unincorporated area|different cities)\b/,
    'The authority depends on the property’s actual jurisdiction, not just its postal address. LADBS serves the City of Los Angeles, while other incorporated cities and unincorporated county areas have their own processes. Confirm the responsible agency before applying.', ZONING),
  faq('Permits & Codes', 'Can I start construction before permits are issued?', /\b(start|begin|do|perform)\b.*\b(before (a |the )?permits?|without (a |the )?permits?|while waiting for (a |the )?permits?)\b/,
    'Do not begin work that requires a permit until the appropriate permit is issued and any prerequisites are met. Starting early may result in enforcement action, rework or additional costs. Confirm whether the specific activity requires a permit.', LADBS),
  faq('New Construction', 'Do I need a soil report or survey?', /\b(soil report|soils report|geotechnical|land survey|property survey|boundary survey|soil test)\b/,
    'A survey or geotechnical report may be needed depending on the proposed work, site conditions and agency requirements. Qualified surveyors, engineers or geotechnical professionals should determine the necessary documentation.'),
  faq('New Construction', 'How is construction site safety managed?', /\b(site safety|construction safety|jobsite safety|site protection|child safety|pets during construction)\b/,
    'The work plan should address controlled access, safe separation from occupied areas, equipment and material storage, and applicable safety requirements. Keep children, pets and unauthorized visitors out of active construction areas.'),
  faq('Remodeling', 'Can I remodel in phases?', /\b(phased remodel|phased renovation|remodel in phases|renovate in stages|one room at a time)\b/,
    'Phasing may be practical if priorities, sequencing, permits, utilities and safe access can be coordinated. Compare the overall cost and disruption of separate phases with a single coordinated project before deciding.'),
  faq('Remodeling', 'How do you manage dust and protect an occupied home?', /\b(dust|dust control|protect (my |the )?home|floor protection|keep (my |the )?house clean)\b/,
    'Discuss protective coverings, work-zone separation, cleanup, access and appropriate dust controls before work begins. Occupied homes and projects involving potentially hazardous materials require additional safety planning and qualified evaluation.'),
  faq('Remodeling', 'What if we discover water damage or mold?', /\b(mold|mould|water damage|water intrusion|dry rot|termites?)\b/,
    'Unexpected moisture, pests or damaged materials should be assessed before work continues in the affected area. Qualified specialists may be needed to identify the cause and appropriate remediation. Any revised scope or pricing should be documented.'),
  faq('Commercial', 'Can I obtain a quote from preliminary commercial plans?', /\b(preliminary|concept|schematic)\b.*\b(commercial|tenant|office|retail)\b|\b(commercial|tenant|office|retail)\b.*\b(preliminary|concept|schematic)\b/,
    'Preliminary plans can support an initial discussion of scope and budget. More reliable pricing generally requires owner and landlord requirements, site conditions, building-system information and sufficiently developed drawings.'),
  faq('Commercial', 'Can I open my business before final inspections?', /\b(open|operate|occupy)\b.*\b(before (the )?final|before inspection|before approval|before occupancy|before certificate)\b/,
    'Do not assume the space may open or be occupied before required approvals. Confirm building, fire, health and other applicable requirements, including any necessary occupancy approval, with the responsible authority.', PERMITS),

  faq('Planning & Budget', 'What affects the cost of an ADU?', /\b(adus?|jadus?|garage conversion)\b.*\b(cost|price|budget|estimate)\b|\b(how much|cost|price|budget)\b.*\b(adus?|jadus?|garage conversion)\b/,
    'ADU pricing depends on whether it is a conversion, attached unit or detached build, its size, foundation, site access, utility capacity, finishes and permit/design costs. Share the location and proposed scope to obtain a tailored estimate.'),
  faq('Planning & Budget', 'What affects the cost of a kitchen remodel?', /\b(kitchen|bathroom)\b.*\b(cost|price|budget)\b|\b(how much|cost|price|budget)\b.*\b(kitchen|bathroom)\b/,
    'Remodel costs depend on the layout, cabinetry or fixtures, finishes, plumbing and electrical changes, structural work and existing conditions. Keeping an existing layout can reduce some work; request a scope-specific estimate.'),
  faq('Planning & Budget', 'What affects the cost of a new home?', /\b(new home|custom home|new construction|build a house|ground.up)\b.*\b(cost|price|budget)\b|\b(how much|cost|price|budget)\b.*\b(new home|custom home|new construction|build a house|ground.up)\b/,
    'New-build pricing reflects site preparation, foundation, structural design, total area, building systems, finish level and approvals. Land, design and utility fees may be separate; confirm inclusions in a proposal.'),
  faq('Planning & Budget', 'How long does an ADU take to build?', /\b(how long|timeline|duration|months|weeks)\b.*\b(adus?|jadus?|garage conversion)\b|\b(adus?|jadus?|garage conversion)\b.*\b(timeline|duration|how long)\b/,
    'An ADU schedule includes design, permit review, site preparation, building work and final approvals. A garage conversion usually has a different scope from a new detached unit. Site conditions and utility work can change the schedule; ask for a property-specific timeline.'),
  faq('Planning & Budget', 'How long does a remodeling project take?', /\b(how long|timeline|duration|weeks|months)\b.*\b(remodel|renovation|kitchen|bathroom|addition)\w*\b/,
    'A remodeling schedule depends on the rooms affected, structural changes, permits, selections, trade availability and whether the home remains occupied. Plan for design and materials procurement as well as on-site construction.'),
  faq('Planning & Budget', 'How do I compare contractor bids?', /\b(compare (bids|quotes|estimates)|multiple bids|cheapest bid|low bid)\b/,
    'Compare bids using the same drawings and scope. Check inclusions, excluded fees, materials, allowances, timeline, payment terms and contractor credentials before comparing total cost.', CSLB),
  faq('Planning & Budget', 'What is an allowance in an estimate?', /\b(allowance|allowances|provisional sum)\b/,
    'An allowance is a budget amount for an item that is not fully selected or priced yet. Ask what it covers and how differences between actual cost and the allowance will be handled in writing.'),
  faq('Permits & Codes', 'Who handles permits for my project?', /\b(who|you handle|you get|you pull|you obtain)\b.*\b(permit|permits)\b/,
    'Permit responsibilities should be agreed in the written scope, including who prepares plans, submits applications, pays fees and schedules inspections. Ask AXIUM to confirm the arrangement for your project.', PERMITS),
  faq('Permits & Codes', 'Do kitchen and bathroom remodels need permits?', /\b(permit|permits)\b.*\b(kitchen|bathroom)\b|\b(kitchen|bathroom)\b.*\b(permit|permits)\b/,
    'In the City of Los Angeles, some residential kitchen and bathroom renovations without structural modifications qualify for express permits. Structural or layout changes may need a more detailed review. Other cities have separate procedures.', LADBS),
  faq('New Construction', 'Do you handle demolition?', /\b(demolition|demolish|tear down|demo work)\b/,
    'Demolition may be part of an approved construction scope. Required permits, utility coordination, hazardous material assessment and site protection should be addressed before work starts. Discuss the site with AXIUM.'),
  faq('New Construction', 'What is rough-in work?', /\b(rough.in|rough plumbing|rough electrical|rough mechanical)\b/,
    'Rough-in is the installation of concealed building systems before finishes are installed. The applicable inspections should be completed before work is covered.', INSPECTIONS),
  faq('ADU & JADU', 'Can an ADU have a separate entrance?', /\b(adu|jadu)\b.*\b(entrance|entry|door)\b|\b(entrance|entry)\b.*\b(adu|jadu)\b/,
    'Independent access is an important part of ADU and JADU design. The required layout and entrances depend on the unit type and property. Confirm the design with the local permitting agency.', HCD),
  faq('ADU & JADU', 'Does an ADU need fire sprinklers?', /\b(adu|jadu)\b.*\b(sprinkler|sprinklers)\b|\b(sprinkler|sprinklers)\b.*\b(adu|jadu)\b/,
    'California ADU law has specific limits on requiring sprinklers when the primary residence does not require them. Site and building conditions still need fire and life-safety review. Consult the applicable authority.', HCD),
  faq('Commercial', 'What is required before signing a commercial lease?', /\b(before signing a lease|before leasing|lease a space|sign a commercial lease)\b/,
    'Check whether the planned business use is permitted, the premises can support required systems and accessibility, and the landlord agrees to proposed improvements. Review the lease and agency requirements with qualified advisers.', LADBS),

  // AXIUM and contact
  faq('AXIUM', 'How can I contact your team?', /\b(contact|phone|telephone|call|email|speak to|talk to|human|representative)\b/,
    'Call (818) 238-7558, email axiumgc@gmail.com, or use our quote request form. Tell us the project type and location so the team can follow up.'),
  faq('AXIUM', 'What areas do you serve?', /\b(service area|areas? do you|do you serve|do you work in|do you cover|where are you|where do you|where is your|based in)\b/,
    'We serve Greater Los Angeles, including the San Fernando Valley, Hollywood, Glendale, Burbank, Pasadena, Santa Monica and surrounding communities. Contact us to confirm your specific location.'),
  faq('AXIUM', 'Can I schedule a consultation?', /\b(appointment|consultation|site visit|meet with|schedule a meeting)\b/,
    'Use the contact form or call us to discuss your project and arrange the next steps. The team will confirm availability and any consultation arrangements.'),
  faq('AXIUM', 'What are your business hours?', /\b(business hours|office hours|open today|weekends|hours of operation)\b/,
    'Please call (818) 238-7558 or email axiumgc@gmail.com to confirm current business hours and availability.'),
  faq('AXIUM', 'What is your contractor license number?', /\b(licen[sc]e number|licensed|licen[sc]e status|have (a |your )?licen[sc]e|contractor licen[sc]e|cslb|licen[sc]e verify|check.*licen[sc]e|verify.*licen[sc]e)\b/,
    'AXIUM’s California contractor license is pending. We will publish the verified license number once issued and active. Work requiring a contractor license must not be offered or undertaken before the applicable license is active. Verify license status with CSLB.', LICENSE),
  faq('AXIUM', 'Are you insured and bonded?', /\b(insur\w*|bonded|bond number|workers compensation|workers comp)\b/,
    'Please request current bonding and insurance documentation from our team before entering a construction agreement. Coverage and applicable requirements must be verified; the assistant cannot confirm policy details.', LICENSE),
  faq('AXIUM', 'Do you offer warranties?', /\b(warrant\w*|guarantee\w*)\b/,
    'Warranty terms depend on the work, materials, manufacturer coverage and written contract. Ask the team to explain the applicable warranty and exclusions before signing.'),
  faq('AXIUM', 'Can I see examples of your work?', /\b(portfolio|examples? of (your )?work|past projects|photos|references|reviews|testimonials)\b/,
    'Explore the Project Gallery for illustrative construction and design examples. These are not presented as completed AXIUM projects. Contact our team about documented trade experience relevant to your proposed work.'),

  // Estimates, schedules and contracts
  faq('Planning & Budget', 'How can I request a quote?', /\b(request|get|need|want|provide|send)\b.*\b(quote|estimate|bid|proposal)\b|\b(free estimate|free quote)\b/,
    'Use Request a Quote to share your project type, location, approximate size, plans if available, and desired timeline. AXIUM can discuss scope and estimate arrangements with you.'),
  faq('Planning & Budget', 'How much will my project cost?', /\b(how much|cost|costs|price|pricing|budget|per square foot|expensive|afford)\b/,
    'Pricing depends on scope, size, site access, existing conditions, labor, materials, design, permits and utility work. A site-specific written estimate is more useful than a generic price per square foot. Share your plans and budget with our team.'),
  faq('Planning & Budget', 'How long does construction take?', /\b(how long|timeline|duration|how many (days|weeks|months)|completion date|finish by)\b/,
    'Timing depends on design, approvals, material lead times, construction scope, inspections and site conditions. A small renovation and a ground-up building have very different schedules. The team can develop a project-specific schedule.'),
  faq('Planning & Budget', 'What causes construction delays?', /\b(delay\w*|behind schedule|lead time|backorder)\b/,
    'Common delays include plan corrections, material availability, weather, concealed conditions, inspections and late design decisions. Early selections and clear coordination can reduce avoidable delays.'),
  faq('Planning & Budget', 'When can you start my project?', /\b(when can you start|start date|availability|available to start|start construction|how soon)\b/,
    'Start dates depend on current availability, project readiness, contracts, materials and required approvals. Contact AXIUM to discuss your preferred schedule.'),
  faq('Planning & Budget', 'What information do I need for an estimate?', /\b(what (information|documents|details)|what do (i|we) need|prepare for|bring to)\b.*\b(estimate|quote|consultation|meeting)\b/,
    'Prepare your property city, project goals, approximate dimensions, photos, existing plans if available, preferred materials, budget range and timeline. You can begin even without final drawings.'),
  faq('Planning & Budget', 'How do construction payments work?', /\b(payment\w*|progress billing|installment\w*|pay schedule)\b/,
    'Payment terms belong in the written agreement. For California home improvement contracts, progress payments generally cannot exceed the value of completed work and materials delivered, apart from the permitted down payment. Review the schedule and applicable requirements before signing.', CSLB),
  faq('Planning & Budget', 'How much is the down payment?', /\b(down payment|deposit|upfront|up front)\b/,
    'For California home improvement contracts, the general down-payment limit is the lesser of $1,000 or 10% of the contract price, excluding finance charges. Special-order materials do not create an exception. Confirm the applicable contract type and any legally authorized exceptions using CSLB guidance.', CSLB),
  faq('Planning & Budget', 'Do you offer financing?', /\b(financ\w*|loan\w*|credit card|credit score)\b/,
    'Contact AXIUM to confirm available payment options. The assistant cannot promise financing, approval, interest rates or lender arrangements.'),
  faq('Planning & Budget', 'What is a change order?', /\b(change order|change the scope|additional work|extra work|scope change)\b/,
    'A change order records a modification of the agreed work, cost or schedule. For California home improvement contracts, agreed changes to the scope or price must be recorded in a written change order signed by both parties before changed work begins.', CSLB),
  faq('Planning & Budget', 'What should a construction contract include?', /\b(contract|written agreement|agreement|cancellation|cancel contract)\b/,
    'California generally requires a written home improvement contract for work over $500. It should identify the contractor, scope, materials, price, payment schedule, required dates, permit responsibilities and applicable disclosures. Review CSLB’s checklist before signing.', CSLB),
  faq('Planning & Budget', 'What happens if hidden damage is discovered?', /\b(hidden|concealed|unexpected|unforeseen)\b.*\b(damage|condition|problem|rot|issue)\b/,
    'Concealed conditions may require evaluation and a revised scope. Work affecting safety should be assessed by qualified professionals; agree on any price or schedule changes in writing before proceeding.'),
  faq('Planning & Budget', 'Can I supply my own materials?', /\b(my own materials|owner supplied|supply my own|buy my own|customer supplied)\b/,
    'Discuss owner-supplied materials in advance, including compatibility, delivery, storage, installation responsibilities and warranty coverage. Include the agreed responsibilities in the contract.'),
  faq('Planning & Budget', 'What is a punch list?', /\b(punch list|final walkthrough|walk through|closeout)\b/,
    'A punch list records remaining corrections or finishing items identified toward project completion. Review applicable final approvals, agreed corrections and closeout documents before closing the project.'),
  faq('Planning & Budget', 'Can I make changes during construction?', /\b(change my mind|change during|make changes|modify plans after)\b/,
    'Changes may be possible, but can affect cost, timing and approvals. Discuss them before work is changed and document agreed changes through the applicable written process.', CSLB),

  // ADU rules before general permit and remodel questions
  faq('ADU & JADU', 'What is a JADU?', /\b(jadu|jdu|junior accessory dwelling)\b.*\b(what|mean|definition|size|square feet|sq ft|maximum|how big)\b|\b(what|define|difference)\b.*\b(jadu|jdu|junior accessory dwelling)\b/,
    'A Junior Accessory Dwelling Unit is a smaller living unit inside a single-family home, with no more than 500 square feet of interior livable space. It has an efficiency kitchen and may use its own bathroom or share the existing home’s bathroom.', HCD),
  faq('ADU & JADU', 'Can I rent out my ADU?', /\b(rent\w*|airbnb|short.term|lease\w*|rental income)\b.*\b(adu|jadu|jdu|granny flat)\b|\b(adus?|jadus?|jdu)\b.*\b(rent\w*|airbnb|short.term|lease\w*)\b/,
    'ADUs may provide long-term housing. California requires JADU rentals to exceed 30 days, and local rules may restrict short-term rentals of ADUs. Verify the applicable restrictions with the city before offering any unit for rent.', HCD),
  faq('ADU & JADU', 'Do ADUs require parking?', /\b(parking|replacement parking|parking space)\b.*\b(adu|jadu|garage)\b|\b(adus?|jadus?|garage conversion)\b.*\bparking\b/,
    'Many California ADUs qualify for parking exemptions, including certain units near transit or within existing structures. Other ADUs may have limited parking requirements. The exact rule depends on the property and type of unit.', HCD),
  faq('ADU & JADU', 'How large can an ADU be?', /\b(adu|accessory dwelling)\b.*\b(size|square feet|sq ft|square footage|maximum|how big|sizes?)\b|\b(how big|maximum|size limit|square footage)\b.*\badu\b/,
    'California law establishes protections for ADU sizes, but allowable size depends on the unit type, bedrooms, local ordinance and site. Do not assume a universal maximum. JADUs are limited to 500 square feet. A site review can confirm what is feasible.', HCD),
  faq('ADU & JADU', 'What are ADU setback requirements?', /\b(setback\w*|property line|distance from fence)\b.*\badu\b|\badu\b.*\b(setback\w*|property line|distance from fence)\b/,
    'State ADU law generally limits side and rear setbacks for new attached or detached ADUs to four feet, with exceptions and separate rules for certain conversions and coastal locations. Building separation and fire safety can also affect placement.', HCD),
  faq('ADU & JADU', 'How long does ADU permit approval take?', /\b(adus?|jadus?)\b.*\b(permit approval|plan check|approval time|permit timeline|60 days|permit take|permit processing)\b|\b(permit approval|plan check|approval time|60 days)\b.*\b(adus?|jadus?)\b|\b(how long|how many days|how many weeks)\b.*\b(permit|approval)\b.*\b(adus?|jadus?)\b|\b(how long|how many days|how many weeks)\b.*\b(adus?|jadus?)\b.*\b(permit|approval)\b/,
    'California generally requires a decision within 60 days after a complete qualifying ADU or JADU application is received on a lot with an existing dwelling. Exceptions and separate review processes may apply. Design, application preparation and construction are not included.', HCD),
  faq('ADU & JADU', 'Can I convert a garage into an ADU?', /\b(garage conversion|convert\w* (my |a |the |an |existing )*garage|garage.*\badu\b)\b/,
    'A garage may be eligible for conversion into an ADU. Existing construction, foundation, ceiling height, fire separation, ventilation and utility connections must be evaluated for dwelling standards. Obtain the required approvals before converting.', HCD),
  faq('ADU & JADU', 'What is a detached ADU?', /\b(detached adu|backyard cottage|backyard adu|standalone adu|separate adu)\b/,
    'A detached ADU is a separate dwelling on the same property as an existing or proposed primary residence. Its design and location must meet applicable dwelling and site requirements.', HCD),
  faq('ADU & JADU', 'What is an attached ADU?', /\b(attached adu|attached accessory dwelling|adu attached)\b/,
    'An attached ADU connects to the main residence or an eligible structure, while providing independent living facilities. Its feasibility depends on the layout, structural conditions and applicable rules.', HCD),
  faq('ADU & JADU', 'Can I build more than one ADU?', /\b(multiple adus|two adus|more than one adu|how many adus|multifamily adu|adu and jadu)\b/,
    'State law allows different ADU combinations on single-family and multifamily lots. The number and configuration depend on existing or proposed housing, site conditions and the applicable provisions of state law. Verify the rules for your property.', HCD),
  faq('ADU & JADU', 'Do ADUs require separate utility meters?', /\b(utility meter|separate meter|separate utilities|utility connection|sewer connection)\b/,
    'Utility connection and metering requirements depend on the unit type, existing services, local agency and utility provider. Review water, sewer, electrical capacity and possible fees before construction.', HCD),
  faq('ADU & JADU', 'Can I build an ADU on my property?', /\b(can i|can we|can you|allowed|eligible|qualify|feasib\w*)\b.*\b(adu|jadu|jdu|granny flat)\b/,
    'Many California residential properties may qualify for an ADU, but zoning, existing dwellings, site conditions, safety rules and other requirements must be checked. AXIUM can discuss the next steps for a property-specific review.', HCD),
  faq('ADU & JADU', 'Do I need a permit for an ADU?', /\b(adus?|jadus?|jdu)\b.*\b(permit|approval)\b|\b(permit|approval)\b.*\b(adus?|jadus?|jdu)\b/,
    'ADU and JADU projects require applicable building approvals. The required documents and permits depend on the unit and jurisdiction. Confirm with your local building department before construction.', HCD),
  faq('ADU & JADU', 'What is the difference between an ADU and a JADU?', /\b(difference between|compare)\b.*\b(adu|jadu)\b/,
    'An ADU provides independent dwelling facilities and may be detached, attached or converted. A JADU must be inside a single-family residence and cannot exceed 500 square feet of interior living space.', HCD),
  faq('ADU & JADU', 'What is an ADU?', /\b(what is an? adu|adu meaning|accessory dwelling unit|granny flat|in law unit|in-law suite|adu construction|build adu|build an adu|adus?)\b/,
    'An Accessory Dwelling Unit is an additional residence with its own living, sleeping, cooking and sanitation facilities. It may be freestanding, attached or created from an eligible existing structure. Project feasibility and applicable approvals should be confirmed before construction.', HCD),

  // Permitting
  faq('Permits & Codes', 'Do I need a building permit?', /\b(permit\w*|permission to build)\b/,
    'New buildings, additions and many alterations require permits. The City of Los Angeles offers different permit routes depending on the work; nearby cities have their own building departments. Verify the requirements before work begins.', LADBS),
  faq('Permits & Codes', 'What is building plan check?', /\b(plan check|plan review|building department review|approved plans)\b/,
    'Plan check is the building department review of drawings and supporting documents before permit issuance where required. Corrections, agency clearances and resubmittals may be needed.', PERMITS),
  faq('Permits & Codes', 'What happens during inspections?', /\b(inspection\w*|inspector|inspect the work)\b/,
    'Required inspections occur at appropriate construction milestones. Work may need to remain visible until inspected, and applicable final approvals are needed before closeout.', INSPECTIONS),
  faq('Permits & Codes', 'How can I check my property zoning?', /\b(zoning|zimas|land use|lot coverage|setback\w*|property line)\b/,
    'For properties in the City of Los Angeles, ZIMAS provides parcel and zoning information. Other cities and unincorporated areas use their own tools. A zoning search is a starting point, not a project approval.', ZONING),
  faq('Permits & Codes', 'What is Title 24?', /\b(title\s*24|energy code|energy efficiency|calgreen|green building)\b/,
    'Title 24 is California’s Building Standards Code; its energy standards are in Part 6 and CALGreen is Part 11. The 2025 California Energy Code applies to covered permit applications from January 1, 2026. Confirm the applicable code edition and local requirements for your project.', ENERGY),
  faq('Permits & Codes', 'What is a Certificate of Occupancy?', /\b(certificate of occupancy|occupancy certificate|\bcofo\b|occupancy permit)\b/,
    'A Certificate of Occupancy documents approval for an applicable building or occupancy after required construction and final inspections. Ask the building department whether one is needed for your scope.', PERMITS),
  faq('Permits & Codes', 'Do I need an architect or engineer?', /\b(architect\w*|engineer\w*|structural calculations|drawings|blueprints|design plans)\b/,
    'Many additions, structural alterations and new buildings require drawings and sometimes licensed design professionals. The necessary documentation depends on your project and local agency. Discuss designer responsibilities and fees with the team.', LADBS),
  faq('Permits & Codes', 'Can unpermitted work be legalized?', /\b(unpermitted|illegal addition|legaliz\w*|without a permit|existing violation)\b/,
    'Existing unpermitted work may need a permit, as-built plans, inspections and corrective construction. Approval is not guaranteed. Contact the jurisdiction for the applicable legalization process.', LADBS),

  // Residential and new builds
  faq('New Construction', 'What is included in ground-up construction?', /\b(ground.up|new construction|custom home|build a house|build a home|new home)\b/,
    'Ground-up construction can include site preparation, foundation, framing, exterior enclosure, building systems, interiors and final inspections. Exact work, exclusions and responsibilities should be defined in the project agreement.'),
  faq('New Construction', 'What are the main construction phases?', /\b(construction phases|construction process|construction stages|steps of construction|how does construction work)\b/,
    'A typical sequence includes planning and approvals, site work, foundation, structural framing, rough utilities, enclosure, insulation and finishes, followed by required inspections and closeout.'),
  faq('New Construction', 'Do you build foundations?', /\b(foundation\w*|concrete slab|footing\w*|rebar|concrete work)\b/,
    'Foundation work may form part of a new building, addition or ADU. Type and design depend on loads, soils and site conditions. A qualified design professional and required inspections should guide the work.', LADBS),
  faq('New Construction', 'Do you handle structural framing?', /\b(framing|wood frame|structural frame|steel framing)\b/,
    'Framing is the structural framework for floors, walls and roofs. It is coordinated with approved plans, structural requirements and building inspections. Contact AXIUM to discuss your scope.'),
  faq('New Construction', 'What about hillside or difficult lots?', /\b(hillside|steep lot|sloping lot|slope|grading|retaining wall)\b/,
    'Difficult sites may need additional survey information, geotechnical review, engineered foundations or retaining structures. Access, grading, drainage and required approvals affect feasibility and cost. Contact the team to review the site.'),
  faq('New Construction', 'Can construction include electrical and plumbing?', /\b(electrical|plumbing|hvac|heating|air conditioning|mechanical)\b/,
    'New construction and major renovations may include coordination of electrical, plumbing and mechanical trades. Exact systems and specialized work depend on approved plans, permits and contract scope.'),

  // Remodeling
  faq('Remodeling', 'What is a home addition?', /\b(home addition|room addition|second story|second floor|add a room|expand my home|add square footage|home additions)\b/,
    'An addition enlarges the existing building, such as a bedroom, family room or other living space. Feasibility depends on site limits, structural design, utilities and permits.'),
  faq('Remodeling', 'Do you remodel kitchens?', /\b(kitchen\w*|cabinet\w*|countertop\w*)\b/,
    'Kitchen remodeling can include layout changes, cabinetry, countertops, flooring, lighting and plumbing coordination. In Los Angeles, certain nonstructural kitchen remodels may qualify for express permits; more extensive work may need plan review.', LADBS),
  faq('Remodeling', 'Do you remodel bathrooms?', /\b(bathroom\w*|shower\w*|bathtub|vanity)\b/,
    'Bathroom remodeling may cover fixtures, tile, waterproofing, ventilation, lighting and layout improvements. In Los Angeles, some nonstructural residential bathroom projects qualify for express permits.', LADBS),
  faq('Remodeling', 'Can you remove a load-bearing wall?', /\b(load.bearing|bearing wall|remove a wall|open concept|knock down a wall|structural wall)\b/,
    'A structural wall may be altered only after qualified evaluation and appropriate approved design and permits. Never remove or modify a potentially load-bearing wall without professional review.', LADBS),
  faq('Remodeling', 'Can I live at home during remodeling?', /\b(live (in|at)|stay (in|at)|move out|occupied home|remain in)\b/,
    'It depends on the scope, dust isolation, safe access, noise and whether essential utilities and bathrooms remain available. Major structural work or hazardous conditions may make temporary relocation appropriate. Discuss a safe plan before work starts.'),
  faq('Remodeling', 'What about lead paint in older homes?', /\b(lead paint|lead.based paint|pre.1978|asbestos|hazardous materials)\b/,
    'Older buildings may contain hazardous materials. For covered projects disturbing paint in pre-1978 housing, EPA lead-safe requirements may apply. Suspected lead or asbestos should be assessed by appropriately qualified professionals before disturbance.', LEAD),
  faq('Remodeling', 'Can you renovate my entire home?', /\b(whole home|full home|complete home|entire home|remodel\w*|renovat\w*)\b/,
    'Whole-home renovation may include layout, interior finishes, building systems and structural changes. The plan should define priorities, approvals, phasing and budget before work begins.'),
  faq('Remodeling', 'How do I choose finishes?', /\b(finishes|material selection|choose materials|flooring|tile|paint colors)\b/,
    'Select finishes based on durability, budget, maintenance, appearance and availability. Confirm product specifications and ordering deadlines early to reduce delays.'),

  // Commercial
  faq('Commercial', 'What is a commercial tenant improvement?', /\b(tenant improvement|tenant build.out|commercial build.out|commercial remodel|ti construction)\b/,
    'A tenant improvement adapts an existing commercial space for a business. Depending on the scope, work may include partitions, finishes, lighting, plumbing, mechanical systems and applicable accessibility upgrades.'),
  faq('Commercial', 'Do you renovate offices and retail spaces?', /\b(office\s+(remodel|renovation|build|space)|retail|storefront|commercial construction|commercial space|office build.out)\b/,
    'Commercial tenant improvements can involve new layouts, finishes and building-system coordination according to approved plans and the agreed scope. Contact the team to discuss project fit.'),
  faq('Commercial', 'Can you build out a restaurant?', /\b(restaurant|commercial kitchen|food service|cafe)\b/,
    'Restaurant build-outs can require specialized ventilation, plumbing, electrical, health department and fire approvals. Contact AXIUM to confirm whether your proposed scope is a fit.', LADBS),
  faq('Commercial', 'What about ADA accessibility?', /\b(ada|accessibility|accessible restroom|wheelchair|disabled access)\b/,
    'Commercial alterations may trigger applicable accessibility obligations. Accessible routes, entrances, restrooms and other elements should be reviewed against current federal, California and local requirements by qualified professionals.', ADA),
  faq('Commercial', 'What if I change the use of a commercial space?', /\b(change of use|change of occupancy|occupancy classification|new use|business use)\b/,
    'A change in use or occupancy can trigger plan review and building, fire, accessibility or other requirements. Confirm the proposed business use with the jurisdiction before leasing or starting construction.', LADBS),
  faq('Commercial', 'Can work be phased around business hours?', /\b(after hours|night work|business remains open|phased construction|keep my business open)\b/,
    'Phased or off-hours work may be possible depending on access, lease conditions, site rules, safety and crew availability. Discuss the operating requirements before establishing a schedule.'),
  faq('Commercial', 'Who approves tenant improvements?', /\b(landlord|lease approval|property manager|tenant approval)\b/,
    'Tenant improvements may require property-owner or landlord approval in addition to permits and other applicable agency approvals. Review your lease and obtain necessary authorizations before work starts.'),

  // General
  faq('AXIUM', 'What services do you offer?', /\b(what services|services do|what do you do|services|what kind of projects|general contractor)\b/,
    'AXIUM’s website describes new construction, home additions and remodeling, ADU and JADU construction, and commercial tenant improvements. Confirm the applicable license and project scope before arranging construction.'),
  faq('AXIUM', 'Do you work on residential and commercial projects?', /\b(residential|commercial)\b/,
    'The website describes residential and commercial construction project types. Please confirm the applicable license, scope and availability before arranging work.'),
];

export const categories = [
  'AXIUM', 'Planning & Budget', 'ADU & JADU', 'Permits & Codes',
  'New Construction', 'Remodeling', 'Commercial'
];

export const popular = [
  'How can I request a quote?',
  'How much will my project cost?',
  'Can I build an ADU on my property?',
  'What areas do you serve?',
  'Do I need a building permit?',
  'How does the AXIUM construction process work?',
];

const normalize = text => text.toLowerCase()
  .replace(/[’']/g, '').replace(/[^a-z0-9\s-]/g, ' ')
  .replace(/\s+/g, ' ').trim();

const fallback = {
  answer: 'I don\'t have a specific FAQ answer for that question. Please contact the AXIUM team for information tailored to your project.',
  contact: true
};

export function getReply(question) {
  const q = normalize(question);
  if (!q) return fallback;
  if (/^(hi|hello|hey|good morning|good evening|good afternoon)$/.test(q))
    return { answer: 'Hello! What are you planning? You can ask about ADUs, remodels, estimates, permits or commercial construction.' };
  if (/^(thanks|thank you|thank you so much)$/.test(q))
    return { answer: 'You’re welcome! Ask another question whenever you’re ready.' };

  const exact = faqs.find(item => normalize(item.question) === q);
  if (exact) return exact;

  // Avoid answering unrelated questions with broad construction keywords.
  if (/\b(spaceship|stock market|crypto|politics|medical|weather forecast)\b/.test(q))
    return fallback;

  // Explicit questions about deposits, financing, scope, ADU permit timing,
  // etc. must take precedence over generic price, schedule or permit matches.
  const priority = [
    'What is your contractor license number?',
    'Are you insured and bonded?',
    'How much is the down payment?',
    'Can I cancel a home improvement contract?',
    'How can I obtain lien releases?',
    'Are permit fees included in the estimate?',
    'Are there impact fees or utility charges for an ADU?',
    'Can I request a quote without finished plans?',
    'Can I send plans or photos?',
    'Is my information private?',
    'How can I read customer reviews?',
    'What does the team experience section mean?',
    'Are your project gallery images actual AXIUM projects?',
    'Can I start construction before permits are issued?',
    'Can I open my business before final inspections?',
    'Can I build an ADU on a multifamily property?',
    'Do I have to live on the property if I build an ADU or JADU?',
    'Are preapproved ADU plans available?',
    'How long does ADU permit approval take?',
    'Do ADUs require parking?',
    'What are ADU setback requirements?',
    'Do you offer financing?',
    'What is a change order?',
    'What information do I need for an estimate?',
    'What is the difference between an ADU and a JADU?',
    'What if I change the use of a commercial space?',
    'Can you build out a restaurant?',
  ];
  for (const name of priority) {
    const item = faqs.find(row => row.question === name);
    if (item && item.match.test(q)) return item;
  }
  // A specific construction subtype should win over broad permit or price terms.
  if (/\b(adu|adus|jadu|jadus|jdu)\b/.test(q)) {
    const specific = faqs.find(item =>
      item.category === 'ADU & JADU' &&
      item.question !== 'What is an ADU?' &&
      item.question !== 'What is a JADU?' &&
      item.match.test(q)
    );
    // Keep cost and construction schedule questions in their intended category.
    if (specific && !/\b(cost|price|budget|estimate|how much)\b/.test(q) &&
      !(/\b(how long|timeline|duration)\b/.test(q) && !/\b(permit|approval)\b/.test(q)))
      return specific;
  }
  return faqs.find(item => item.match.test(q)) || fallback;
}

export const getAnswer = question => getReply(question).answer;
