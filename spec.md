# Aditattva Technocrats Corporate Website

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Multi-page corporate website for Aditattva Technocrats Private Limited
- Homepage with hero, about snapshot, 5 service pillars, industries, why us, digital/ESG highlights, and CTA
- About Us page: company identity, vision/mission/values, independence commitment, leadership, global presence
- Services section with 10 service subpages (engineering consulting, engineering design, PMC, EPCM, MEP, digital transformation, smart systems, ESG, training, international advisory)
- Industries page covering 10 sectors
- Innovation page: Aditattva Innovation Labs, three platforms (AditaSim™, AditaTwin™, AditaBuild™), tech partners
- Projects/Case Studies page with filterable portfolio cards
- Contact page with inquiry form (name, email, phone, company, inquiry type, message), address, phone, email
- Persistent navigation header with responsive mobile menu
- Footer with quick links, legal name, copyright
- Backend contact form submission storage (Motoko)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Select no additional components (contact form uses basic backend storage)
2. Generate Motoko backend: store contact form submissions with timestamp, query submissions (admin)
3. Build React frontend:
   - App router with pages: Home, About, Services (with sub-navigation), Industries, Innovation, Projects, Contact
   - Reusable components: Navbar, Footer, HeroSection, SectionHeader, ServiceCard, IndustryCard, StatCard
   - All content from the corporate profile document
   - Smooth scroll, hover effects, responsive design
   - Contact form wired to backend
4. Deploy
