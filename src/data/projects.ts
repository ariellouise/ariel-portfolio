export type Project = { id: string; title: string; category: 'product' | 'web' | 'creative'; eyebrow: string; summary: string; details: string; tags: string[]; status: string; url?: string; visual: string };
export const projects: Project[] = [
  { id:'my-food-fits', title:'My Food Fits', category:'product', eyebrow:'01 / PRODUCT DEVELOPMENT', summary:'A pantry-first recipe discovery app that helps households plan meals around available ingredients and dietary exclusions.', details:'Designed and developed a responsive recipe discovery experience with household food exclusions, ingredient matching, substitutions, serving adjustments and cooking filters. Barcode-assisted ingredient lookup is in beta testing. The deployed app is access-code protected; cloud profile persistence is still in development. Ingredient matches are not an allergy-safety guarantee.', tags:['Next.js / React','Product UX','API Integration','Vercel'], status:'Private beta', url:'https://www.myfoodfits.com', visual:'food' },
  { id:'service-ledger', title:'Service Ledger', category:'product', eyebrow:'02 / OPERATIONS SOFTWARE', summary:'Restaurant inventory and operations software designed to simplify stock management and reduce waste.', details:'A restaurant-focused application concept covering stock movements, counts, receiving, waste logging, and manager workflows. Features and integrations are being developed in phases.', tags:['Product Design','Restaurant Ops','SaaS'], status:'In development', visual:'ledger' },
  { id:'copper-city', title:'Copper City Landscaping', category:'web', eyebrow:'03 / CLIENT WEBSITE', summary:'A custom WordPress website and mobile-friendly instant estimate experience for a local service business.', details:'Rebuilt a client site with a custom WordPress theme, service pages, responsive styling, and an instant estimate workflow designed to avoid unnecessary personal-information collection. Developed Meet the Girls, a custom conversational WordPress plugin with approved local replies, route checks, branded tractor personalities, and optional AI intent-classification fallback. Explore the isolated demo and technical case study.', tags:['WordPress','Custom Plugin','Conversational UX','AI Integration'], status:'Client project', url:'https://coppercitylandscaping.com/', visual:'copper' },
  { id:'final-cycle', title:'FINAL CYCLE', category:'creative', eyebrow:'04 / INTERACTIVE DESIGN', summary:'A narrative horror-game concept centered on overnight laundromat operations and interactive storytelling.', details:'Designed the gameplay loop, environmental narrative, progression, and technical scope for a short first-person horror experience. Presented as a design-stage project, not a completed release.', tags:['Game Design','Narrative','Interactive Systems'], status:'Design stage', visual:'cycle' },
  {
    id: 'butternotes',
    title: 'ButterNotes by Ariel Louise',
    category: 'product',
    eyebrow: '05 / PRODUCT DEVELOPMENT',
    summary: 'An in-development bakery companion app for managing recipes, keeping a baking journal, costing recipes, planning bakes, and managing a bakery business.',
    details: 'ButterNotes brings recipe management, baking journals, recipe costing, production planning, and business management tools together for home bakers and small bakery owners.',
    tags: ['Product Design', 'Mobile UX', 'Bakery Operations'],
    status: 'In development',
    visual: 'butternotes'
  }
];
