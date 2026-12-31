// Specialist service pages. Each sits under its main service (svc) at /<main service address>/<slug>.
// Editable in Admin > Services > Specialist pages. match: words that pick matching portfolio projects. reads: related article addresses.
const faq = (...l) => l

export default [
  {
    svc: 'PowerPoint', slug: 'pitch-deck-design', title: 'Pitch Deck Design', heading: 'Pitch Deck Design Services for Startups and Founders',
    text: 'Investor-ready pitch decks that explain your business in minutes. We shape the story, sharpen the numbers and design every slide, so investors remember you after the meeting.',
    seoT: 'Pitch Deck Design Services for Startups | Hashtarg', seoD: 'Professional pitch deck design for startups and founders. Clear story, strong financial slides and investor-ready design in PowerPoint or Google Slides.',
    cover: 'pp-nuvarelo', match: 'startup, fintech, ai, saas, investor', reads: ['demo-day-pitch-deck', 'monthly-investor-update', 'pitch-deck-design-cost-usa', 'series-a-pitch-deck', 'google-slides-pitch-deck-startups', 'startup-financial-model-excel', 'how-many-slides-pitch-deck', 'pitch-deck-investors-remember', 'powerpoint-presentation-design-cost'],
    points: ['Story structure from problem to ask', 'Market, traction and financial slides', 'Custom slide design on your brand', 'Charts built from your real figures', 'Speaker notes for the pitch', 'Short teaser version for email'],
    fit: ['Pre-seed and seed rounds', 'Series A and later rounds', 'Accelerator and grant applications', 'Investor update meetings', 'Demo days and pitch competitions', 'Partnership and acquisition talks'],
    deliver: ['Editable PowerPoint or Google Slides file', 'PDF version for sending to investors', 'Short teaser deck of 8 to 10 slides', 'Speaker notes on every slide', 'All charts editable with your data', 'Three rounds of revisions'],
    time: 'Most pitch decks are delivered within 3 to 5 working days. Urgent requests can be arranged.', price: '',
    faq: faq(
      'How many slides should a pitch deck have? | Most investor decks work best with 10 to 15 main slides. We add an appendix for detail investors may ask for, such as unit economics or the full financial model.',
      'Can you help with the story as well as the design? | Yes. We review your content first and restructure it where needed, so the deck moves clearly from the problem to the solution, the market, traction, the team and the ask.',
      'Do you create the financial slides? | Yes. Send your model or figures and we turn them into clear charts and tables: revenue projections, use of funds, unit economics and key metrics.',
      'Will the deck be in PowerPoint or Google Slides? | Either. You receive a fully editable file in the format you prefer, plus a PDF for sending to investors.',
      'Do you sign an NDA? | Yes. We are happy to sign your non-disclosure agreement before you share confidential information.',
      'Can you design a teaser deck too? | Yes. Many founders send a short teaser first and keep the full deck for the meeting. We can create both from the same content.',
      'How much does pitch deck design cost? | It depends on the number of slides, how complete your content is and the deadline. You receive a clear quotation before work begins.'),
    about: `A pitch deck has one job: to earn the next meeting. Investors see hundreds of decks every month and often decide within the first few slides whether to read on. A clear story, credible numbers and a confident design show that your team is organized and serious. Our pitch deck design service brings together the three things that matter: the narrative, the data and the slides.

We work with founders at every stage, from pre-seed startups preparing their first round to growing companies raising a Series A or B. Whether you have a rough draft, a set of notes or a finished deck that needs a professional finish, we turn it into a presentation investors understand quickly and remember after the meeting.

## What makes a pitch deck investors remember

The strongest decks follow a simple logic. Each slide answers the question the previous slide raised, and each slide carries one main message. We build your deck around the structure investors expect:

- **Problem:** the pain your customers feel, explained in plain language.
- **Solution:** what you offer and why it works better than the alternatives.
- **Market:** the size of the opportunity, with sources investors can trust.
- **Product:** screenshots or visuals that make the product easy to picture.
- **Traction:** revenue, users, growth and partnerships, shown as clear charts.
- **Business model:** how you make money and what each customer is worth.
- **Competition:** an honest comparison that shows your advantage.
- **Team:** the people who will deliver the plan, and why they are the right ones.
- **Financials and the ask:** projections, use of funds and how much you are raising.

If your content does not yet follow this order, we suggest changes before we design. You can read more in our article on [how many slides a pitch deck needs](/blog/how-many-slides-pitch-deck).

## Financial slides that build confidence

Numbers are where many decks lose investors. Dense spreadsheets pasted onto slides are hard to read and raise doubts. Because Hashtarg is also a [data analysis team](/raw-data-to-boardroom-deck), we turn your financial model into charts that make the key point obvious: growth over time, revenue by segment, customer acquisition cost against lifetime value, and how the investment will be spent. Every chart is built from your real figures and stays editable, so you can update it before each meeting.

## Design that matches your brand and your stage

A pitch deck should feel like your company. We design within your brand guidelines, or create a clean visual style if you do not have one yet. Typography, color, icons and layouts are chosen for clarity first. Slides stay readable on a laptop screen, a projector and a phone, because many investors first open your deck on their phone.

## Our pitch deck design process

1. **Brief:** you send your current deck, notes or business plan, and tell us about the round and the audience.
2. **Story review:** we suggest a structure and point out gaps, such as missing traction data or an unclear ask.
3. **Design:** we design the full deck on your brand, including charts and diagrams.
4. **Revisions:** three rounds of revisions are included, so the deck is exactly right before you present.
5. **Delivery:** you receive the editable file, a PDF and, if you need one, a short teaser version for email.

## Who we design pitch decks for

We have designed decks for technology startups, fintech and SaaS companies, AI products, consumer brands, renewable energy projects and social enterprises. See examples in our [portfolio](/portfolio), or explore our wider [PowerPoint presentation design](/powerpoint-presentation) service.

## Ready to raise?

Send us your current deck or notes and the date of your first investor meeting. We will reply with a clear quotation, a timeline and suggestions to strengthen the story. [Request a pitch deck quote](/get-a-quote) today.`,
  },
  {
    svc: 'PowerPoint', slug: 'sales-presentation-design', title: 'Sales Presentation Design', heading: 'Sales Presentation Design That Helps You Win More Deals',
    text: 'Sales decks that move buyers from interest to decision. Clear value, proof and pricing slides, designed on brand and easy for your whole sales team to use.',
    seoT: 'Sales Presentation Design Services for B2B Teams | Hashtarg', seoD: 'Sales presentation and sales deck design for B2B teams. Clear value, proof and pricing slides your sales team can reuse for every client. Get a quote.',
    cover: 'pp-quorvane-security', match: 'marketing, franchise, security, logistics, coffee', reads: ['customer-case-study-presentation', 'rfp-finalist-presentation', 'product-launch-presentation', 'sales-kickoff-presentation', 'webinar-presentation-design', 'sales-presentation-structure', '10-20-30-rule-presentations', 'how-to-brief-a-presentation-designer'],
    points: ['Sales story built around the buyer', 'Value, proof and case study slides', 'Pricing and package slides', 'Editable master deck for the team', 'Industry versions on request', 'Leave-behind PDF for prospects'],
    fit: ['First meetings and discovery calls', 'Product demos', 'Proposals and pitches to buyers', 'Trade shows and events', 'Partner and reseller training', 'Account reviews with clients'],
    deliver: ['Editable master sales deck', 'Slide library for different buyers', 'Leave-behind PDF version', 'Brand template for future decks', 'Short guide for the sales team', 'Three rounds of revisions'],
    time: 'Most sales decks are delivered within 3 to 5 working days, depending on the number of slides.', price: '',
    faq: faq(
      'What makes a sales presentation effective? | It focuses on the buyer, not the product. The best decks show that you understand the problem, prove the result with evidence and make the next step clear.',
      'Can my sales team edit the deck? | Yes. We build a master deck with layouts and a slide library, so each salesperson can tailor it to a client without breaking the design.',
      'Can you create versions for different industries? | Yes. We design a core deck and add industry or buyer-specific slides, so your team can choose the right story for each meeting.',
      'Do you write the content? | We restructure and tighten your existing content so each slide carries one clear message. If content is missing, we tell you what is needed.',
      'Can you include case studies and client logos? | Yes. Proof slides such as case studies, results, testimonials and client logos are among the most important parts of a sales deck.',
      'Will it work for online meetings? | Yes. We design for screen sharing as well as projectors, with readable text and clear visuals on any screen.'),
    about: `A sales presentation is often the first real look a buyer gets at your company. It must show that you understand their problem, prove that you can solve it and make the next step easy. A cluttered or generic deck makes even a strong offer look ordinary. Our sales presentation design service gives your team a clear, persuasive deck that helps them win more deals.

We design sales decks for B2B companies, agencies, software providers, manufacturers and professional services firms. Sales teams present often, so we build decks that are easy to reuse and adapt, not one-off files that fall apart after the first edit.

## A sales story built around the buyer

Buyers care about their own goals, not your feature list. We structure your deck to follow the way buyers make decisions:

1. **Their situation:** the challenge or opportunity the buyer is facing.
2. **The cost of doing nothing:** what the problem is costing them today.
3. **Your solution:** how your product or service solves it, in simple terms.
4. **Proof:** case studies, results, testimonials and client logos.
5. **How it works:** the process, timeline and what the client needs to do.
6. **Investment:** clear packages or pricing, presented with confidence.
7. **Next step:** one clear action, such as a trial, a proposal or a follow-up meeting.

Read our guide on [how to structure a sales presentation](/blog/sales-presentation-structure) for more detail.

## Proof slides that close the gap

Buyers believe evidence more than claims. We turn your results into clear visuals: before and after figures, return on investment, time saved and growth achieved. As a [data and presentation agency](/raw-data-to-boardroom-deck), we can also analyze your raw sales or customer data to find the strongest proof points.

## A deck your whole team can use

A sales deck is a working tool. We design a master deck with consistent layouts, then add a slide library with versions for different industries, buyer roles and products. Your salespeople can build a tailored presentation in minutes while the design stays consistent and on brand. On request, we include a short guide that explains which slides to use in which meeting.

## Built for in-person and online meetings

Many sales meetings now take place over video. We design for screen sharing as well as large screens: readable text, strong contrast and visuals that work at any size. You also receive a leave-behind PDF that prospects can share with colleagues who were not in the meeting.

## Our sales deck design process

- **Brief:** you share your current deck, your offer, your typical buyers and your best results.
- **Structure:** we propose a sales story and identify missing proof or unclear messages.
- **Design:** we design the master deck and the slide library on your brand.
- **Revisions:** three rounds of revisions are included.
- **Handover:** you receive editable files, a PDF and a template for future decks.

See more of our work in the [portfolio](/portfolio), or learn about our full [PowerPoint presentation design](/powerpoint-presentation) service.

## Give your sales team a better deck

Send us your current sales presentation and tell us what you sell and who you sell to. We will reply with a quotation, a timeline and first suggestions. [Request a sales deck quote](/get-a-quote).`,
  },
  {
    svc: 'PowerPoint', slug: 'company-profile-design', title: 'Company Profile Design', heading: 'Company Profile Presentation Design for Established Businesses',
    text: 'A professional company profile that introduces your business with confidence. Your story, services, track record and team, designed as a presentation and a PDF you can send anywhere.',
    seoT: 'Company Profile Design Services | Hashtarg', seoD: 'Professional company profile design as a PowerPoint presentation and PDF. Present your story, services, projects and team to clients and partners.',
    cover: 'pp-fennimark-group', match: 'group, construction, build, logistics, finance, energy', reads: ['brand-guidelines-presentation', 'government-capability-statement', 'nonprofit-annual-report-presentation', 'company-profile-presentation', 'powerpoint-template-for-teams', 'freelancer-vs-agency-presentation-design'],
    points: ['Company story and values', 'Services and capabilities', 'Projects, clients and results', 'Team and leadership', 'Key figures as clear visuals', 'Contact and next steps'],
    fit: ['Meetings with new clients', 'Tenders and supplier applications', 'Partner and investor introductions', 'Trade shows and events', 'Website download and email', 'New employee onboarding'],
    deliver: ['Editable PowerPoint company profile', 'High-quality PDF for email and print', 'Shorter one-page or two-page version', 'Reusable brand layouts', 'Icons and charts in your style', 'Three rounds of revisions'],
    time: 'Most company profiles are delivered within 4 to 7 working days, depending on length and content.', price: '',
    faq: faq(
      'What should a company profile include? | Usually your story, mission, services, key figures, selected projects, clients, team and contact details. We advise on what to include for your audience.',
      'Do you create a PDF version as well? | Yes. You receive an editable PowerPoint file and a high-quality PDF suitable for email, download and print.',
      'Can you write or improve the content? | Yes. We restructure and tighten your existing text so it reads clearly. If something important is missing, we tell you.',
      'Can the profile follow our brand guidelines? | Yes. We design within your logo, colors and fonts, or create a clean style if you do not have guidelines.',
      'How long should a company profile be? | Most profiles are 10 to 25 pages. We can also create a shorter version for quick introductions.',
      'Can we update it ourselves later? | Yes. The layouts are built so your team can update figures, projects and team members without design skills.'),
    about: `Your company profile is often the first document a potential client, partner or investor sees. It should explain who you are, what you do and why you can be trusted, in a few minutes of reading. A well-designed company profile builds confidence before the first meeting. A weak one suggests a company that is less established than it really is.

We design company profiles for construction firms, consultancies, logistics companies, financial services firms, manufacturers, agencies and many other established businesses. Each profile is delivered as an editable presentation and a polished PDF, so you can present it in meetings, send it by email and publish it on your website.

## What we include in a company profile

Every business is different, but most strong profiles cover the same ground. We help you choose and order the content for your audience:

- **Introduction:** who you are, where you work and what makes you different.
- **Mission and values:** what drives the company, written in plain language.
- **Services:** what you offer, explained by the result for the client.
- **Key figures:** years in business, projects delivered, team size and locations, shown as clear visuals.
- **Selected projects:** short case studies with images and results.
- **Clients and partners:** logos and testimonials that show your track record.
- **Team and leadership:** the people behind the work.
- **Certifications and awards:** proof of quality and compliance.
- **Contact:** a clear next step for the reader.

Our article on [how to create a company profile presentation](/blog/company-profile-presentation) explains each section in more detail.

## Design that reflects an established business

Clients judge quality by presentation. We design your profile with consistent layouts, strong photography, clear typography and plenty of space, so it feels confident rather than crowded. Key figures become simple visuals, and long paragraphs become short, scannable sections. The result reads well on screen and in print.

## Built for every situation

A company profile is used in many ways, so we design it to adapt:

1. **Full profile:** the complete presentation for meetings and tenders.
2. **PDF version:** optimized for email and website download.
3. **Short version:** a one-page or two-page summary for quick introductions.
4. **Reusable layouts:** pages your team can update as projects and people change.

If your team needs a consistent look across all presentations, we can also design a [PowerPoint template](/powerpoint-presentation/template-design) from the same style.

## Our company profile design process

- **Brief:** you share existing materials, brand files and your target audience.
- **Content plan:** we propose a structure and list anything that is missing.
- **Design:** we design the full profile on your brand.
- **Revisions:** three rounds of revisions are included.
- **Delivery:** you receive the editable file, the PDF and the short version if requested.

Browse examples in our [portfolio](/portfolio) or read about our complete [PowerPoint presentation design](/powerpoint-presentation) service.

## Introduce your business with confidence

Send us your current profile, brochure or website text, and tell us who will read it. We will reply with a quotation and a timeline. [Request a company profile quote](/get-a-quote).`,
  },
  {
    svc: 'Excel', slug: 'dashboard-design', title: 'Excel Dashboard Design', heading: 'Excel Dashboard Design for Managers and Finance Teams',
    text: 'Custom Excel dashboards that turn your spreadsheets into a clear one-page view of performance. Clean data, reliable formulas and charts your team can update every month.',
    seoT: 'Excel Dashboard Design Services | Hashtarg', seoD: 'Custom Excel dashboard design for sales, finance and operations. Clean data, KPIs, slicers and clear charts that update each month. Request a quote.',
    cover: 'xl-saffrelle-kitchens', match: 'dashboard, retail, sales, fitness, telecoms', reads: ['inventory-dashboard-excel', 'kpi-examples-small-business', 'sales-forecast-in-excel', 'excel-cash-flow-dashboard', 'kpi-dashboard-in-excel', 'sales-dashboard-in-excel', 'excel-dashboard-examples-small-business'],
    points: ['Data cleaning and structure', 'KPI selection with your team', 'Interactive slicers and filters', 'Clear charts and tables', 'Monthly update process', 'Instructions for your team'],
    fit: ['Sales performance tracking', 'Monthly management reports', 'Budget and cost control', 'Operations and stock tracking', 'HR and headcount reporting', 'Marketing and campaign results'],
    deliver: ['Excel workbook with the dashboard', 'Cleaned and structured data tabs', 'Slicers and filters for quick views', 'Documented formulas and steps', 'Short video or written guide', 'Three rounds of revisions'],
    time: 'Most Excel dashboards are delivered within 3 to 7 working days, depending on the data.', price: '',
    faq: faq(
      'What is an Excel dashboard? | A single sheet that summarizes your key figures with charts, tables and filters, so you can see performance at a glance instead of searching through raw data.',
      'Can you work with messy data? | Yes. We clean duplicates, gaps and inconsistent entries first, and structure the data so the dashboard stays reliable.',
      'Will I be able to update it myself? | Yes. We design the workbook so new data can be added each month with a simple, documented process.',
      'Which version of Excel do I need? | Microsoft 365 or Excel 2019 and later work best. Tell us your version and we will build for it.',
      'Should I use Excel or Power BI? | Excel suits smaller data sets and teams that already work in spreadsheets. Power BI suits live data and many readers. We recommend the right tool after reviewing your needs.',
      'Do you use macros? | Only when they are needed. Most dashboards use formulas, pivot tables, Power Query and slicers, which are easier to maintain.'),
    about: `Most businesses already have the data they need to make better decisions. The problem is that it sits in large spreadsheets that take hours to read and are easy to misunderstand. An Excel dashboard brings the most important figures onto one clear page. Managers see what is happening, spot problems early and act with confidence.

We design custom Excel dashboards for managers, finance teams, sales leaders and business owners. Every dashboard is built around your own data and the decisions you need to make, not a generic template. It stays in Excel, the tool your team already knows, so there is no new software to buy or learn.

## What a good Excel dashboard shows

A good dashboard answers a few important questions quickly. Before we build, we agree with you which key performance indicators matter most. Typical examples include:

- **Sales:** revenue by month, product, region and salesperson, against target.
- **Finance:** budget against actual, costs by category, cash flow and margins.
- **Operations:** orders, stock levels, delivery times and service levels.
- **Customers:** new and returning customers, average order value and churn.
- **People:** headcount, absence, hiring and training.

See real examples in our article on [Excel dashboard examples for small businesses](/blog/excel-dashboard-examples-small-business).

## Clean data first

A dashboard is only as reliable as the data behind it. Before designing, we check and clean your data: duplicates, missing values, inconsistent names and incorrect formats. We then structure it into clear tables, so formulas stay accurate as new data arrives. Where it helps, we use Power Query to automate the import and cleaning steps.

## Designed to be read in seconds

We design every dashboard for quick reading. The most important figures sit at the top, charts are chosen for the question they answer, and color highlights only what needs attention. Slicers let users filter by period, region or product with one click. The layout fits a laptop screen and prints cleanly on one page for meetings.

## Easy to update every month

A dashboard should not depend on the person who built it. We document how to add new data and refresh the results, and we keep formulas simple and transparent. Many clients update their dashboard in a few minutes each month. If you prefer, we can [automate the monthly report](/blog/automate-monthly-reports-power-query) with Power Query.

## Our Excel dashboard process

1. **Discovery:** we review your data and agree the questions the dashboard must answer.
2. **Data preparation:** we clean and structure the data.
3. **Build:** we create calculations, charts, tables and slicers.
4. **Review:** you test the dashboard and we refine it, with three rounds of revisions.
5. **Handover:** you receive the workbook and clear instructions.

## Excel or Power BI?

Excel dashboards suit most small and medium-sized teams. If you need live data connections, large data sets or reports shared with many people, a [Power BI dashboard](/data-analysis-power-bi) may be better. Read our comparison of [Power BI and Excel](/blog/power-bi-vs-excel), or ask us during a free consultation.

Explore our full [Excel data analysis](/data-analysis-excel) service, or [request a quote](/get-a-quote) for your dashboard today.`,
  },
  {
    svc: 'PowerPoint', slug: 'redesign', title: 'PowerPoint Redesign', heading: 'PowerPoint Redesign Services: Turn Old Slides into a Modern Presentation',
    text: 'Send us your existing presentation and we will redesign it into a clear, modern and on-brand deck. Same message, stronger structure and slides your audience will actually read.',
    seoT: 'PowerPoint Redesign Services | Hashtarg', seoD: 'Professional PowerPoint redesign. We turn outdated, text-heavy slides into clear, modern and on-brand presentations. Send your deck for a quote.',
    cover: 'ba-05-loopkite-media', match: 'before', reads: ['ai-presentation-makers-vs-designer', 'consulting-style-slides', 'outsource-powerpoint-design', 'redesign-old-powerpoint-presentation', 'common-powerpoint-design-mistakes', 'turn-word-report-into-presentation'],
    points: ['Review of structure and message', 'Text cut into clear slide messages', 'Modern layouts on your brand', 'Charts and tables rebuilt', 'Icons, images and diagrams', 'Consistent master slides'],
    fit: ['Outdated company presentations', 'Text-heavy training decks', 'Sales decks that no longer convert', 'Board and investor presentations', 'Conference talks', 'Reports turned into slides'],
    deliver: ['Redesigned editable PowerPoint file', 'PDF version', 'Updated master slides and layouts', 'Rebuilt editable charts', 'Before and after review notes', 'Three rounds of revisions'],
    time: 'Most redesigns are delivered within 2 to 5 working days, depending on the number of slides.', price: '',
    faq: faq(
      'What do you need to redesign my presentation? | Your current file, your brand guidelines if you have them, and a short note about the audience and purpose of the presentation.',
      'Will you change my content? | We keep your message but improve how it is presented. We shorten long text, split crowded slides and suggest structural changes, which you approve.',
      'Can you redesign charts and tables? | Yes. We rebuild charts and tables so they are clear, editable and consistent with the new design.',
      'Can you redesign only some of the slides? | Yes. We can redesign a selection of key slides or the whole deck, depending on your budget and deadline.',
      'Will the file stay editable? | Yes. You receive a fully editable PowerPoint file with master slides, so future changes are easy.',
      'Can you convert a Word document or PDF into a presentation? | Yes. We can turn reports and documents into presentation slides as part of a redesign.'),
    about: `Many organizations already have presentations with valuable content: company introductions, training decks, sales presentations and reports. Over time, these files collect inconsistent fonts, crowded slides, old logos and charts that no one can read from the back of the room. A professional PowerPoint redesign keeps your message and gives it a clear, modern and consistent form.

Redesign is often the fastest way to improve how your organization presents itself. You already have the content. We bring the structure, design and clarity, so your audience understands and remembers the message.

## Signs your presentation needs a redesign

You may need a redesign if any of these sound familiar:

- Slides are full of text and the audience reads instead of listening.
- Fonts, colors and layouts change from slide to slide.
- Charts are copied from Excel and hard to read.
- The deck still uses an old logo or brand colors.
- Each team member has their own version of the same presentation.
- The presentation looks dated next to your competitors.

Our article on [common PowerPoint design mistakes](/blog/common-powerpoint-design-mistakes) explains these problems and how to fix them.

## What we change, and what we keep

A redesign is not decoration. We start by reviewing the structure and the message of each slide. Then we:

1. **Clarify the message:** each slide gets one clear headline that states its point.
2. **Reduce text:** long paragraphs become short points, diagrams or visuals.
3. **Split crowded slides:** dense slides become two or three readable ones.
4. **Rebuild charts:** data is redrawn as clear, editable charts that highlight the insight.
5. **Apply consistent design:** layouts, typography, colors and icons follow your brand.
6. **Rebuild the master slides:** so future slides stay consistent.

Your key content and message stay the same. Where we suggest bigger changes, such as a new order of sections, we explain why and you decide.

## See the difference

Our [portfolio](/portfolio) includes before and after examples from real redesign projects, showing how cluttered slides become clear and confident presentations. You can also read our guide to [redesigning an old PowerPoint presentation](/blog/redesign-old-powerpoint-presentation).

## Redesign at any scale

We redesign single key slides, complete presentations and libraries of decks used across a company. For teams that present often, we recommend combining a redesign with a [PowerPoint template](/powerpoint-presentation/template-design), so every future presentation starts from the new standard.

## Our redesign process

- **Send your file:** share the current presentation and tell us about the audience.
- **Review:** we confirm the scope, the slide count and a timeline.
- **Redesign:** we redesign the deck and rebuild charts and master slides.
- **Revisions:** three rounds of revisions are included.
- **Delivery:** you receive the editable PowerPoint file and a PDF.

Explore our full [PowerPoint presentation design](/powerpoint-presentation) service, or [send your presentation for a quote](/get-a-quote) today.`,
  },
  {
    svc: 'PowerPoint', slug: 'template-design', title: 'PowerPoint Template Design', heading: 'Custom PowerPoint Template Design for Consistent Branding',
    text: 'A custom PowerPoint template that keeps every presentation on brand. Master slides, layouts, charts and icons your whole team can use, without design skills.',
    seoT: 'Custom PowerPoint Template Design | Hashtarg', seoD: 'Custom branded PowerPoint template design with master slides, layouts, charts and icons. Help your whole team create consistent presentations.',
    cover: 'ba-03-brindlework', match: 'education, academy, human resources, corporate, college', reads: ['brand-guidelines-presentation', 'copilot-in-powerpoint', 'outsource-powerpoint-design', 'powerpoint-template-for-teams', 'google-slides-template-for-your-brand', 'common-powerpoint-design-mistakes'],
    points: ['Master slides built on your brand', 'Title, section and content layouts', 'Chart and table styles', 'Icon and image style', 'Placeholders that keep alignment', 'Usage guide for the team'],
    fit: ['Company-wide presentation standards', 'Sales and marketing teams', 'Consultancies and agencies', 'Training and education', 'Internal reports and updates', 'Rebrands and new identities'],
    deliver: ['Custom .potx template file', 'Example presentation using the template', '20 to 40 ready-made layouts', 'Theme colors and fonts set up', 'Icon and chart library', 'Short guide for your team'],
    time: 'Most templates are delivered within 5 to 7 working days, depending on the number of layouts.', price: '',
    faq: faq(
      'What is included in a custom PowerPoint template? | Master slides, a set of layouts for titles, sections, content, charts, tables, images and quotes, plus theme colors, fonts and an example presentation.',
      'Will the template work for everyone in my company? | Yes. We set up theme colors, fonts and placeholders correctly, so the template works on any computer with PowerPoint.',
      'Can you use our existing brand guidelines? | Yes. We design the template from your logo, colors and fonts. If you do not have guidelines, we create a clean style for you.',
      'Can you also make a Google Slides template? | Yes. We can design a matching Google Slides theme so teams using both tools stay consistent.',
      'Can you convert our existing presentations to the new template? | Yes. We can move existing decks into the new template as an additional service.',
      'How many layouts do we need? | Most teams need 20 to 40 layouts. We recommend the right number after learning how your team presents.'),
    about: `When every team member builds slides in their own way, presentations quickly become inconsistent. Fonts change, logos are stretched, colors drift away from the brand and charts look different in every deck. A custom PowerPoint template solves this. It gives your whole organization one professional starting point, so every presentation looks consistent without depending on design skills.

We design custom PowerPoint templates for companies, consultancies, agencies, schools and public organizations. Each template is built properly with master slides and layouts, not just a background image, so it is easy to use and hard to break.

## What a professional template includes

A good template anticipates the slides your team creates most often. A typical template includes:

- **Title and closing slides** in several styles.
- **Section dividers** to structure longer presentations.
- **Content layouts** for text, bullet points and two or three columns.
- **Image layouts** with placeholders that crop pictures correctly.
- **Chart and table styles** that use your brand colors automatically.
- **Diagrams** for processes, timelines, comparisons and organization charts.
- **Quote, team and contact slides.**

We also set up theme colors and fonts, so any new chart, shape or table automatically follows your brand.

## Built correctly, so it stays consistent

Many templates fail because they are built incorrectly. Text boxes placed directly on slides, unlocked logos and missing placeholders make it easy for users to break the design. We build every layout with proper placeholders in the slide master, so users only need to click and type. Logos and brand elements are placed in the master and cannot be moved by accident.

Read more in our guide to [creating a PowerPoint template for your team](/blog/powerpoint-template-for-teams).

## A template your team will actually use

A template is only useful if people use it. We keep the layouts intuitive and name them clearly, so users can find the right one quickly. You also receive an example presentation that shows each layout in use, and a short guide that explains how to work with the template. For larger teams, we can run a short online training session.

## PowerPoint and Google Slides

If some teams work in Google Slides, we can create a matching Google Slides theme, so presentations look the same in both tools. Learn more about our [Google Slides design service](/google-slides-presentation) or read about [Google Slides templates for your brand](/blog/google-slides-template-for-your-brand).

## Our template design process

1. **Discovery:** we review your brand guidelines and the presentations your team creates.
2. **Design concept:** we design key slides for your approval.
3. **Build:** we build the full template with masters, layouts and styles.
4. **Testing:** we test the template on Windows and Mac.
5. **Delivery:** you receive the template, an example deck and a guide.

Many clients combine a new template with a [redesign of their key presentations](/powerpoint-presentation/redesign). Explore our full [PowerPoint presentation design](/powerpoint-presentation) service, or [request a template quote](/get-a-quote) today.`,
  },
  {
    svc: 'PowerPoint', slug: 'conference-presentation-design', title: 'Conference Presentation Design', heading: 'Conference and Keynote Presentation Design for Speakers',
    text: 'Stage-ready presentations for keynotes, conferences and events. Bold visuals, clear messages and slides that support the speaker, from the first slide to the final applause.',
    seoT: 'Conference and Keynote Presentation Design | Hashtarg', seoD: 'Conference and keynote presentation design for speakers and event teams. Bold, clear slides that work on large screens and support your talk.',
    cover: 'gs-intersection-electric', match: 'public speaking, events, live, sports, travel', reads: ['product-launch-presentation', 'training-presentation-design', 'conference-keynote-slide-design', 'sales-kickoff-presentation', '10-20-30-rule-presentations', 'choose-the-right-chart', 'how-to-brief-a-presentation-designer'],
    points: ['Talk structure and key messages', 'Bold visuals for large screens', 'Minimal text, maximum impact', 'Charts that read from a distance', 'Animations and transitions', 'Event template on request'],
    fit: ['Keynote speeches', 'Industry conferences', 'Company events and town halls', 'Product launches', 'Panels and workshops', 'Award ceremonies'],
    deliver: ['Editable PowerPoint or Keynote-ready file', '16:9 or event-specific screen size', 'Speaker notes', 'PDF handout version', 'Embedded video and animations', 'Three rounds of revisions'],
    time: 'Most conference presentations are delivered within 3 to 5 working days. Tight event deadlines can be arranged.', price: '',
    faq: faq(
      'How is a conference presentation different from a business deck? | Conference slides are viewed on large screens by many people at once. They need less text, larger visuals and a clear rhythm that supports the speaker.',
      'Can you work with the event screen size? | Yes. Tell us the screen format required by the event, such as 16:9 or an ultra-wide screen, and we design to it.',
      'Can you design slides for several speakers? | Yes. We can create an event template and design the presentations for all speakers in a consistent style.',
      'Do you add animations and video? | Yes. We use animation where it helps the story and embed video files so they play reliably.',
      'Can you help with the structure of my talk? | Yes. We review your outline and help shape it into a clear story with a strong opening and a memorable ending.',
      'Can you deliver close to the event date? | Yes. We work to event deadlines. Tell us the date when you request a quote.'),
    about: `A conference presentation has to work in a very different setting from a meeting room. The screen is large, the room is full and the audience sees each slide for only a few seconds. Slides must support the speaker, not compete with them. Our conference presentation design service creates bold, clear and memorable slides for keynotes, industry events and company conferences.

We design for professional speakers, executives, academics, event organizers and companies presenting at trade shows. Whether you are giving a 15-minute talk or opening a major event, your slides will look as confident as you sound.

## Designed for the stage

Slides that work on a laptop often fail on a stage. We design specifically for large screens and live audiences:

- **Fewer words:** one idea per slide, with short headlines that the audience can read instantly.
- **Large visuals:** full-screen images, bold numbers and simple diagrams that are visible from the back row.
- **High contrast:** colors and type sizes chosen for projectors and LED walls.
- **Clear charts:** data simplified to the one point that matters, as explained in our guide to [choosing the right chart](/blog/choose-the-right-chart).
- **Rhythm:** a visual pace that matches the talk, with moments of emphasis and pause.

## A talk with a clear story

Great talks follow a simple path: a strong opening that earns attention, a few key ideas supported by evidence and stories, and an ending people remember. If you have an outline or a draft, we help shape it into this structure before we design. Our article on the [10-20-30 rule](/blog/10-20-30-rule-presentations) explains why fewer, clearer slides make stronger talks.

## Animation and video that work on the day

Movement can make a talk memorable, but it must be reliable. We use animation and transitions with purpose, and embed video files so they play without an internet connection. Before delivery, we test the file and give you a version suitable for the event's technical team.

## For speakers and for event teams

1. **Single speakers:** a complete keynote or talk designed around your message.
2. **Speaker teams:** a consistent design across several presenters.
3. **Event templates:** a branded template for all speakers at your conference.
4. **Handouts:** a PDF version for attendees after the event.

## Our conference presentation process

- **Brief:** share your outline, the event, the audience, the screen format and the date.
- **Story:** we refine the structure and identify the key moments.
- **Design:** we design the full presentation for the stage.
- **Revisions:** three rounds of revisions are included, with priority for tight event deadlines.
- **Delivery:** you receive the editable file, speaker notes and a PDF.

See our work in the [portfolio](/portfolio), or explore our full [PowerPoint presentation design](/powerpoint-presentation) service. Speaking soon? [Request a quote](/get-a-quote) and tell us the event date.`,
  },
  {
    svc: 'Power BI', slug: 'financial-dashboard-design', title: 'Financial Dashboard Design', heading: 'Financial Dashboard Design for Finance Teams and Business Owners',
    text: 'Financial dashboards that show revenue, costs, cash and margins at a glance. Built in Power BI or Excel from your accounting data, with clear KPIs leaders can trust.',
    seoT: 'Financial Dashboard Design in Power BI and Excel | Hashtarg', seoD: 'Financial dashboard design for finance teams and business owners. Revenue, costs, cash flow, budget vs actual and margins in Power BI or Excel.',
    cover: 'bi-kestrelrow-bank', match: 'bank, insurance, finance, group, capital', reads: ['microsoft-fabric-for-small-business', 'marketing-dashboard-power-bi', 'quickbooks-to-power-bi-dashboard', 'power-bi-consultant-cost', 'investor-relations-earnings-presentation', 'budget-vs-actual-report-excel', 'power-bi-dashboard-cost', 'present-financial-data-to-non-finance-people'],
    points: ['Profit and loss overview', 'Budget against actual', 'Cash flow and working capital', 'Margins by product or client', 'Drill-down by period and entity', 'Automatic data refresh'],
    fit: ['Monthly management accounts', 'Board and investor reporting', 'Budget and forecast tracking', 'Cash flow monitoring', 'Multi-entity group reporting', 'Profitability analysis'],
    deliver: ['Power BI report or Excel dashboard', 'Data model connected to your sources', 'KPI definitions agreed with you', 'Scheduled refresh where supported', 'Mobile view for key pages', 'Handover session and guide'],
    time: 'Most financial dashboards are delivered within 1 to 3 weeks, depending on data sources and complexity.', price: '',
    faq: faq(
      'Which accounting systems can you work with? | We work with exports from most systems, including Xero, QuickBooks, Sage and ERP platforms. Power BI can also connect directly to many of them.',
      'Should my financial dashboard be in Power BI or Excel? | Power BI suits live data, larger data sets and many readers. Excel suits smaller teams and monthly reporting. We recommend the right tool after reviewing your needs.',
      'Can the dashboard compare budget and actual? | Yes. Budget against actual, with variance by month, department and account, is one of the most common views we build.',
      'Is my financial data kept confidential? | Yes. Your files are used only to deliver your project, and we are happy to sign a non-disclosure agreement.',
      'Can the dashboard refresh automatically? | Yes. Power BI reports can refresh on a schedule from supported sources. Excel dashboards can be updated with a simple monthly process.',
      'Can non-finance managers understand it? | Yes. We design for clarity, with plain labels, simple charts and short explanations, so every manager can read the figures.'),
    about: `Financial information drives every important business decision, yet many leaders still receive it as long spreadsheets or static reports at the end of the month. A financial dashboard brings revenue, costs, margins and cash into one clear view, updated as often as you need. Finance teams spend less time preparing reports, and managers spend more time acting on them.

We design financial dashboards for finance teams, CFOs, business owners, accountants and investors. Every dashboard is built from your own accounting and operational data, with figures your team can trust and a design that non-finance managers can understand.

## What a financial dashboard can show

We agree the key measures with you before building. Typical views include:

- **Profit and loss:** revenue, cost of sales, gross margin, overheads and net profit over time.
- **Budget against actual:** variances by month, department and account, with clear highlights.
- **Cash flow:** cash in and out, cash balance, runway and forecast.
- **Working capital:** debtors, creditors, days sales outstanding and stock.
- **Profitability:** margin by product, client, project or region.
- **Group reporting:** consolidated figures across companies and currencies.

Learn how to build one of the most useful views in our guide to the [budget against actual report in Excel](/blog/budget-vs-actual-report-excel).

## Accurate figures you can trust

A financial dashboard must be correct to the penny. We start by reconciling the data with your accounts, defining every measure clearly and documenting how each figure is calculated. Totals match your management accounts, so leaders can rely on the dashboard in board meetings and investor reviews.

## Clear for finance and non-finance readers

Financial reports often lose readers who are not accountants. We design for everyone at the table: plain labels, simple charts, consistent colors for good and bad variances, and short notes that explain what changed. Our article on [presenting financial data to non-finance people](/blog/present-financial-data-to-non-finance-people) shows the principles we follow.

## Power BI or Excel

We build financial dashboards in both tools:

1. **[Power BI](/data-analysis-power-bi):** best for live connections to accounting systems, large data sets, drill-down and sharing with many people.
2. **[Excel](/data-analysis-excel):** best for smaller teams, monthly reporting and finance teams who prefer to work in spreadsheets.

Not sure which is right? Read our comparison of [Power BI and Excel](/blog/power-bi-vs-excel), or ask us during a free consultation.

## Our financial dashboard process

- **Discovery:** we review your data sources, reports and the decisions the dashboard must support.
- **Data model:** we connect, clean and structure your financial data.
- **Design and build:** we create the pages, measures and visuals.
- **Validation:** we reconcile the figures with your accounts.
- **Handover:** we publish or deliver the dashboard and train your team.

See examples of our financial and banking reports in the [portfolio](/portfolio). [Request a quote](/get-a-quote) for your financial dashboard today.`,
  },
  {
    svc: 'PowerPoint', slug: 'real-estate-presentation-design', title: 'Real Estate Presentation Design', heading: 'Real Estate Presentation Design for Developers and Property Agencies',
    text: 'Property presentations that sell the vision. Development brochures, investor decks and listing presentations with strong imagery, clear figures and a premium finish.',
    seoT: 'Real Estate Presentation Design | Hashtarg', seoD: 'Real estate presentation design for developers, agencies and property investors. Investor decks, development brochures and listing presentations.',
    cover: 'ba-01-marrowfield-thistle', match: 'real estate, homes, housebuilding, lettings, construction', reads: ['real-estate-syndication-investor-deck', 'company-profile-presentation', 'pitch-deck-investors-remember', 'choose-the-right-chart'],
    points: ['Project vision and location story', 'Floor plans, maps and renders', 'Investment figures and returns', 'Market and comparable analysis', 'Timeline and phasing', 'Developer track record'],
    fit: ['Investor and funding presentations', 'Off-plan sales brochures', 'Listing and pitch presentations', 'Planning and community consultations', 'Lender and bank meetings', 'Property portfolio reports'],
    deliver: ['Editable PowerPoint presentation', 'High-quality PDF brochure', 'Investor version with financials', 'Sales version for buyers', 'Maps and data visuals', 'Three rounds of revisions'],
    time: 'Most real estate presentations are delivered within 4 to 7 working days, depending on length and materials.', price: '',
    faq: faq(
      'What materials do you need? | Renders, photos, floor plans, location details, key figures and your brand files. If something is missing, we advise on what will strengthen the presentation.',
      'Can you create investor and buyer versions? | Yes. We often design one presentation for investors with financial detail and a second for buyers focused on lifestyle and features.',
      'Can you present investment returns clearly? | Yes. We turn yields, returns, costs and timelines into clear charts and tables investors can understand quickly.',
      'Do you design property brochures as PDFs? | Yes. You receive a high-quality PDF suitable for email and print, as well as the editable presentation.',
      'Can you work with our architect\'s renders? | Yes. We design around your renders and plans, and present them at the best possible quality.',
      'Do you work with estate agents? | Yes. We design listing and pitch presentations that help agents win instructions and present properties professionally.'),
    about: `In real estate, presentation influences value. Investors, buyers, lenders and planning committees all form their first impression from the way a project is presented. A clear, premium presentation makes a development easier to understand and easier to believe in. Our real estate presentation design service helps developers, agencies and property investors present their projects with confidence.

We design investor decks, development brochures, listing presentations and portfolio reports for residential, commercial and mixed-use projects. Each presentation combines strong visuals with clear figures, because property decisions depend on both emotion and numbers.

## Presentations for every audience

Different readers need different information. We design for each audience:

- **Investors and lenders:** the opportunity, the figures, the risks and the track record.
- **Buyers and tenants:** the lifestyle, the location, the features and the floor plans.
- **Planning and communities:** the vision, the benefits and the design approach.
- **Landlords and sellers:** your agency's approach, results and marketing plan.

Many clients ask for two versions from the same project: an investor deck with financial detail and a sales brochure focused on lifestyle.

## The story of the place

Every strong property presentation tells the story of a place. We bring together location maps, transport links, local amenities, renders, photography and floor plans into a clear sequence. The reader understands where the project is, what it offers and why it matters, before they reach the numbers.

## Investment figures investors can trust

Because Hashtarg is also a [data analysis team](/raw-data-to-boardroom-deck), we present the financial side with the same care as the design:

1. **Costs and funding:** land, construction, fees and funding structure.
2. **Returns:** yields, internal rate of return, profit on cost and exit values.
3. **Market evidence:** comparable sales, rents and demand trends.
4. **Timeline:** phases, milestones and expected completion.

We turn these figures into simple charts and tables. Read our guide to [choosing the right chart](/blog/choose-the-right-chart) to see how we decide.

## A premium finish

Property buyers and investors expect quality. We use generous space, refined typography and large images, and we present renders and photography at the best possible resolution. The result feels as premium as the development itself, on screen and in print.

## Our real estate presentation process

- **Brief:** share the project details, materials and target audience.
- **Structure:** we propose the sections and the order of the story.
- **Design:** we design the presentation with maps, plans and data visuals.
- **Revisions:** three rounds of revisions are included.
- **Delivery:** you receive the editable presentation and a high-quality PDF.

See real estate examples, including before and after redesigns, in our [portfolio](/portfolio). Explore our full [PowerPoint presentation design](/powerpoint-presentation) service, or [request a quote](/get-a-quote) for your project.`,
  },
  {
    svc: 'PowerPoint', slug: 'healthcare-presentation-design', title: 'Healthcare Presentation Design', heading: 'Healthcare Presentation Design for Clinics and Healthcare Companies',
    text: 'Clear, accurate and trustworthy presentations for clinics, hospitals and healthcare companies. Complex medical and performance data explained simply, for patients, partners and boards.',
    seoT: 'Healthcare Presentation Design Services | Hashtarg', seoD: 'Healthcare presentation design for clinics, hospitals, pharma and health tech. Clear medical data, patient information and board presentations.',
    cover: 'ba-02-caremelle-health', match: 'health, hospital, clinic, dental, care', reads: ['hipaa-healthcare-dashboards', 'present-survey-results', 'power-bi-dashboard-examples-by-department', 'choose-the-right-chart'],
    points: ['Complex information made simple', 'Clinical and performance data visuals', 'Patient-friendly explanations', 'Accessible colors and type', 'Medical diagrams and icons', 'Brand-consistent design'],
    fit: ['Clinic and practice introductions', 'Board and performance reports', 'Health tech investor decks', 'Medical conferences', 'Staff training', 'Patient education materials'],
    deliver: ['Editable PowerPoint presentation', 'PDF version for sharing', 'Data charts and medical diagrams', 'Accessible design checks', 'Speaker notes on request', 'Three rounds of revisions'],
    time: 'Most healthcare presentations are delivered within 3 to 7 working days, depending on length and data.', price: '',
    faq: faq(
      'Do you work with confidential health data? | We only need anonymised or aggregated data for presentations. Please remove patient-identifiable information before sending files, and we are happy to sign a non-disclosure agreement.',
      'Can you present clinical or research data? | Yes. We turn study results, outcomes and performance figures into clear charts while keeping the data accurate.',
      'Do you check medical accuracy? | You remain responsible for medical content. We keep your wording and figures accurate and flag anything that seems unclear for your review.',
      'Can you design patient-friendly materials? | Yes. We simplify complex information with plain language, diagrams and accessible design for patients and families.',
      'Do you design for accessibility? | Yes. We use readable type sizes, strong contrast and color combinations that work for color-blind readers.',
      'Who do you work with in healthcare? | Clinics, dental practices, hospitals, care providers, pharmaceutical and medical device companies, and health technology startups.'),
    about: `Healthcare organizations communicate complex information to many different audiences: patients, clinicians, boards, regulators, investors and partners. Each audience needs clarity and accuracy, and each must be able to trust what it sees. Our healthcare presentation design service turns complex medical and performance information into clear, professional presentations.

We design presentations for clinics, dental practices, hospitals, care providers, pharmaceutical and medical device companies, and health technology startups. Whether you are presenting results to a board, introducing a clinic to partners or explaining a treatment to patients, we make the message easy to follow.

## Clarity for complex information

Healthcare content is often technical. We make it understandable without losing accuracy:

- **Plain headlines:** each slide states its main point in simple language.
- **Diagrams:** processes, pathways and treatments shown visually.
- **Data visuals:** outcomes, waiting times, satisfaction and performance shown as clear charts.
- **Structure:** information ordered so each slide builds on the last.

Our article on [presenting survey results](/blog/present-survey-results) explains how we turn patient and staff feedback into clear findings.

## Accurate data, presented responsibly

Healthcare decisions depend on correct information. We keep your figures and wording accurate, label every chart clearly and avoid visuals that exaggerate results. Because Hashtarg is also a [data analysis team](/raw-data-to-boardroom-deck), we can analyze raw performance data and present the findings. For ongoing reporting, we also build [Power BI dashboards](/data-analysis-power-bi) for healthcare teams. See examples in our guide to [Power BI dashboards by department](/blog/power-bi-dashboard-examples-by-department).

## Designed for trust and accessibility

Trust is essential in healthcare. We use calm, professional design, consistent colors and readable typography. Every presentation is checked for accessibility: large enough text, strong contrast and color combinations that work for color-blind readers. Patient materials use plain language and simple visuals.

## Healthcare presentations we design

1. **Board and performance reports** for hospitals and care providers.
2. **Clinic and practice presentations** for partners and referrers.
3. **Health tech and life sciences pitch decks** for investors.
4. **Conference and research presentations** for medical events.
5. **Training materials** for clinical and administrative staff.
6. **Patient education** presentations and handouts.

## Confidentiality

We only need anonymised or aggregated data for presentations. Please remove any patient-identifiable information before sending files. We are happy to sign a non-disclosure agreement, and your files are used only to deliver your project.

## Our healthcare presentation process

- **Brief:** share your content, data, audience and brand guidelines.
- **Structure:** we propose a clear order for the information.
- **Design:** we design the presentation with charts and diagrams.
- **Review:** you check medical accuracy, with three rounds of revisions included.
- **Delivery:** you receive the editable presentation and a PDF.

See healthcare examples in our [portfolio](/portfolio), explore our full [PowerPoint presentation design](/powerpoint-presentation) service, or [request a quote](/get-a-quote) today.`,
  },
  {
    svc: 'PowerPoint', slug: 'presentation-design-agency-usa', title: 'Presentation Design in the USA', heading: 'Presentation Design Agency for US Businesses, Startups and Teams',
    text: 'PowerPoint and Google Slides design, pitch decks, Excel dashboards and Power BI reports for companies across the United States. Fast turnaround, US English and calls in your business hours.',
    seoT: 'Presentation Design Agency USA | PowerPoint & Pitch Decks | Hashtarg', seoD: 'Presentation design agency for US companies: PowerPoint and Google Slides decks, pitch decks, Excel dashboards and Power BI reports. Delivered in 48 to 72 hours.',
    cover: 'pp-nuvarelo', match: 'startup, fintech, saas, investor, sales', reads: ['pitch-deck-design-cost-usa', 'powerpoint-presentation-design-cost', 'outsource-powerpoint-design', 'freelancer-vs-agency-presentation-design', 'series-a-pitch-deck', 'power-bi-consultant-cost'],
    points: ['Pitch decks for US investors and accelerators', 'Sales, board and conference presentations', 'Company templates for PowerPoint and Google Slides', 'Excel dashboards and financial models', 'Power BI reports connected to your data', 'Raw data turned into a boardroom deck'],
    fit: ['Startups raising pre-seed to Series B', 'Sales and marketing teams', 'Consulting and professional services firms', 'Real estate and investment firms', 'Healthcare and life sciences', 'Nonprofits and associations'],
    deliver: ['Editable PowerPoint or Google Slides file', 'PDF version for sending', 'Charts built from your own figures', 'Master slides and layouts for future decks', 'US Letter or 16:9 formats as needed', 'Three rounds of revisions'],
    time: 'Most presentations and dashboards are delivered within 48 to 72 hours. Urgent requests can be arranged.', price: '',
    faq: faq(
      'Do you work with companies across the United States? | Yes. We work remotely with clients in every US state and time zone, and schedule calls during your business hours.',
      'Is the work written in US English? | Yes. Slides, charts and copy use US spelling, number and date formats, and US currency.',
      'How fast can you deliver a presentation? | Most decks are delivered within 48 to 72 hours, depending on the number of slides. Urgent requests can be arranged.',
      'Can you sign an NDA before we share files? | Yes. Many clients share investor, financial or customer data, and we are happy to sign your NDA before any files are sent.',
      'Do you also build dashboards and reports? | Yes. Besides presentations we build Excel dashboards, Power BI reports and custom web portals, and can turn the results into a deck.'),
    about: `US companies hire a presentation design agency when a deck has to win something: an investment round, a major client, a board decision or a conference audience. Hashtarg designs those presentations and the data behind them, for startups, sales teams and executives across the United States.

## What US clients ask us for

- **Pitch decks** for pre-seed to Series B rounds, demo days and accelerator applications. See our [pitch deck design](/powerpoint-presentation/pitch-deck-design) service and our guide to [pitch deck design cost in the US](/blog/pitch-deck-design-cost-usa).
- **Sales presentations** that move a buyer from problem to proposal, built on the [sales presentation design](/powerpoint-presentation/sales-presentation-design) method.
- **Board and quarterly decks** that put the numbers and the decision first.
- **Company templates** in PowerPoint and Google Slides, so every team presents the same way.
- **Excel dashboards and Power BI reports** that leadership can read in minutes. See [Excel data analysis](/data-analysis-excel) and [Power BI reporting](/data-analysis-power-bi).

## How we work with US teams

1. **Brief:** send your current file, data or notes. A short call is scheduled in your time zone if needed.
2. **Storyline:** we agree the structure and the key message of each slide before design begins.
3. **Design:** custom slides on your brand, with native, editable charts built from your figures.
4. **Revisions:** three rounds are included, and most projects are delivered within 48 to 72 hours.

## Why an agency instead of a template

A template gives you a look. An agency gives you a story, accurate charts and a file your team can keep using. Our article on [freelancer vs agency presentation design](/blog/freelancer-vs-agency-presentation-design) explains when each option makes sense.

Explore our [portfolio](/portfolio), read about [PowerPoint presentation design](/powerpoint-presentation), or [request a free quote](/get-a-quote?service=PowerPoint).`,
  },
  {
    svc: 'PowerPoint', slug: 'presentation-design-agency-uk', title: 'Presentation Design in the UK', heading: 'Presentation Design Agency for UK Businesses, Startups and Public-Sector Suppliers',
    text: 'PowerPoint and Google Slides design, investor decks, tender presentations, Excel dashboards and Power BI reports for organizations across the United Kingdom. Calls in UK hours, prices in GBP.',
    seoT: 'Presentation Design Agency UK | PowerPoint & Pitch Decks | Hashtarg', seoD: 'Presentation design agency for UK businesses: PowerPoint and Google Slides decks, SEIS and EIS pitch decks, tender presentations, Excel and Power BI. Quotes in GBP.',
    cover: 'pp-fennimark-group', match: 'group, construction, finance, energy, logistics', reads: ['seis-eis-pitch-deck-uk', 'pitch-deck-design-cost-uk', 'public-sector-tender-presentation-uk', 'board-pack-presentation-uk', 'how-to-choose-presentation-design-agency-uk', 'power-bi-consultant-cost-uk', 'management-accounts-excel-template-uk', 'cash-flow-forecast-template-uk', 'client-portal-for-accountants-uk', 'crowdfunding-pitch-deck-uk'],
    points: ['Investor decks for UK startups and scale-ups', 'Tender and bid presentations', 'Board and investor relations decks', 'Corporate templates in PowerPoint and Google Slides', 'Excel dashboards and management accounts packs', 'Power BI reports for finance and operations'],
    fit: ['Startups raising SEIS, EIS or venture rounds', 'Suppliers bidding for public and private contracts', 'Professional services and consultancies', 'Property, construction and engineering firms', 'Charities and membership bodies', 'Finance, operations and marketing teams'],
    deliver: ['Editable PowerPoint or Google Slides file', 'PDF version for sending or uploading', 'Charts built from your own figures in GBP', 'Master slides and brand layouts', '16:9 or A4 formats as needed', 'Three rounds of revisions'],
    time: 'Most presentations and dashboards are delivered within 48 to 72 hours. Bid deadlines and urgent requests can be arranged.', price: '',
    faq: faq(
      'Do you work with companies in the UK? | Yes. We work remotely with clients across England, Scotland, Wales and Northern Ireland, and schedule calls in UK working hours.',
      'Can you quote in pounds sterling? | Yes. We quote in GBP on request, and all charts and financial slides use your own figures and currency.',
      'Can you use British English in the slides? | Yes. Our house style is US English, but we write your slides in British English spelling and date formats on request.',
      'Do you help with tender and bid presentations? | Yes. We design shortlist and finalist presentations that follow the buyer\'s evaluation criteria, so the panel can score your answers easily.',
      'Do you sign NDAs? | Yes. We are happy to sign your NDA before you share investor, financial or tender documents.'),
    about: `UK organizations hire a presentation design agency when a deck carries real weight: an investor meeting, a tender shortlist, a board pack or a client pitch. Hashtarg designs those presentations, and the dashboards and reports behind them, for clients across the United Kingdom.

## What UK clients ask us for

- **Investor decks** for startups and scale-ups, including SEIS and EIS rounds, angel networks and venture funds. See our [pitch deck design](/powerpoint-presentation/pitch-deck-design) service.
- **Tender and bid presentations** for shortlisted suppliers. Our guide to the [RFP finalist presentation](/blog/rfp-finalist-presentation) explains how to structure one around the scoring criteria.
- **Board packs and investor relations decks** that lead with the decision and the key figures. Read [what to include in a board presentation](/blog/what-to-include-in-a-board-presentation).
- **Corporate templates and company profiles**, so every office presents the same way. See [company profile design](/powerpoint-presentation/company-profile-design).
- **Excel dashboards and Power BI reports** for management accounts, sales and operations. See [Excel data analysis](/data-analysis-excel) and [Power BI reporting](/data-analysis-power-bi).

## How we work with UK teams

1. **Brief:** send your file, data or bid documents. A call is scheduled in UK hours if needed.
2. **Storyline:** we agree the structure and the key message of each slide before design.
3. **Design:** slides on your brand, with editable charts in GBP and British English if you prefer it.
4. **Revisions:** three rounds are included, and most projects are delivered within 48 to 72 hours.

> Bid deadline coming up? Tell us the submission date when you request a quote, and we plan the work backwards from it.

## British or American English

Our house style is US English, but slides are your words, not ours. Tell us your preference and we use British spelling, date formats and terminology throughout the deck.

Explore our [portfolio](/portfolio), read about [PowerPoint presentation design](/powerpoint-presentation), or [request a free quote](/get-a-quote?service=PowerPoint).`,
  },
  {
    svc: 'PowerPoint', slug: 'presentation-design-agency-canada', title: 'Presentation Design in Canada', heading: 'Presentation Design Agency for Canadian Businesses, Startups and Nonprofits',
    text: 'PowerPoint and Google Slides design, investor decks, bilingual presentations, Excel dashboards and Power BI reports for organizations across Canada. Calls in your time zone, figures in CAD.',
    seoT: 'Presentation Design Agency Canada | PowerPoint & Pitch Decks | Hashtarg', seoD: 'Presentation design agency for Canadian businesses: PowerPoint and Google Slides, pitch decks, English and French versions, Excel dashboards and Power BI reports.',
    cover: 'pp-quorvane-security', match: 'marketing, franchise, security, logistics, retail', reads: ['pitch-deck-design-cost-canada', 'investor-pitch-deck-canada', 'irap-funding-presentation-canada', 'bilingual-presentation-english-french-canada', 'agm-presentation-canada', 'power-bi-consultant-cost-canada', '13-week-cash-flow-forecast-canada', 'board-pack-from-raw-data-canada', 'client-portal-accounting-firms-canada', 'real-estate-listing-presentation-canada'],
    points: ['Pitch decks for Canadian investors and accelerators', 'English and French versions of the same deck', 'Sales and company presentations', 'Templates for PowerPoint and Google Slides', 'Excel dashboards and financial models', 'Power BI reports for finance and operations'],
    fit: ['Startups raising angel and venture rounds', 'Companies presenting to government programs and partners', 'Nonprofits and charities', 'Sales and marketing teams', 'Real estate and construction', 'Healthcare and technology firms'],
    deliver: ['Editable PowerPoint or Google Slides file', 'Matching English and French layouts on request', 'PDF version for sending', 'Charts built from your own figures in CAD', 'Master slides and brand layouts', 'Three rounds of revisions'],
    time: 'Most presentations and dashboards are delivered within 48 to 72 hours. Urgent requests can be arranged.', price: '',
    faq: faq(
      'Do you work with companies in Canada? | Yes. We work remotely with clients from Vancouver to Halifax and schedule calls in your time zone.',
      'Can you make bilingual English and French decks? | Yes. We design matching English and French layouts. You provide or approve the French text, and we make sure both versions fit the design.',
      'Can you quote in Canadian dollars? | Yes. We quote in CAD on request, and financial slides use your own figures and currency.',
      'How fast can you deliver? | Most decks are delivered within 48 to 72 hours, depending on the number of slides.',
      'Do you also build dashboards? | Yes. We build Excel dashboards, Power BI reports and custom web portals, and can turn the findings into a presentation.'),
    about: `Canadian organizations hire a presentation design agency when a deck has to persuade: investors, a government program, a board or a major customer. Hashtarg designs those presentations, and the data work behind them, for clients across Canada.

## What Canadian clients ask us for

- **Pitch decks** for angel, venture and accelerator rounds. See our [pitch deck design](/powerpoint-presentation/pitch-deck-design) service and [how many slides a pitch deck needs](/blog/how-many-slides-pitch-deck).
- **Bilingual presentations**, with matching English and French layouts that keep the same structure and charts.
- **Sales and company presentations** that explain your offer in minutes. See [sales presentation design](/powerpoint-presentation/sales-presentation-design).
- **Nonprofit and annual report decks** for boards, funders and members. Read our guide to the [nonprofit annual report presentation](/blog/nonprofit-annual-report-presentation).
- **Excel dashboards and Power BI reports** for finance, sales and operations. See [Excel data analysis](/data-analysis-excel) and [Power BI reporting](/data-analysis-power-bi).

## Designing bilingual decks

French text is often longer than English, so a layout designed only for English can break when it is translated. We plan both versions together: text boxes, chart labels and tables are sized for the longer language, and both files share the same master slides.

::pair Avoid: translating a finished English deck slide by slide | Prefer: designing both languages on one set of master slides

## How we work with Canadian teams

1. **Brief:** send your file, data or notes. A call is scheduled in your time zone if needed.
2. **Storyline:** we agree the structure and the key message of each slide.
3. **Design:** slides on your brand, with editable charts in CAD.
4. **Revisions:** three rounds are included, and most projects are delivered within 48 to 72 hours.

Explore our [portfolio](/portfolio), read about [PowerPoint presentation design](/powerpoint-presentation), or [request a free quote](/get-a-quote?service=PowerPoint).`,
  },
  {
    svc: 'PowerPoint', slug: 'presentation-design-agency-australia', title: 'Presentation Design in Australia', heading: 'Presentation Design Agency for Australian Businesses, Startups and Tenderers',
    text: 'PowerPoint and Google Slides design, investor decks, tender presentations, Excel dashboards and Power BI reports for organizations across Australia. Calls in AEST and other Australian time zones.',
    seoT: 'Presentation Design Agency Australia | PowerPoint & Pitch Decks | Hashtarg', seoD: 'Presentation design agency for Australian businesses: PowerPoint and Google Slides decks, pitch decks, tender presentations, Excel dashboards and Power BI in AUD.',
    cover: 'ba-01-marrowfield-thistle', match: 'real estate, construction, homes, energy, finance', reads: ['pitch-deck-australia', 'presentation-design-cost-australia', 'government-tender-presentation-australia', 'capability-statement-australia', 'real-estate-listing-presentation-australia', 'grant-application-presentation-australia', 'power-bi-consultant-cost-australia', 'xero-power-bi-dashboard-australia', 'nfp-board-report-google-slides-australia', 'client-portal-australia'],
    points: ['Investor decks for Australian startups', 'Tender and capability presentations', 'Company profiles and corporate templates', 'Real estate and property presentations', 'Excel dashboards and cash flow reports', 'Power BI reports for finance and operations'],
    fit: ['Startups raising angel and venture rounds', 'Suppliers bidding for government and corporate contracts', 'Property, construction and mining services', 'Professional services firms', 'Not-for-profits', 'Finance, sales and operations teams'],
    deliver: ['Editable PowerPoint or Google Slides file', 'PDF version for sending or uploading', 'Charts built from your own figures in AUD', 'Master slides and brand layouts', '16:9 or A4 formats as needed', 'Three rounds of revisions'],
    time: 'Most presentations and dashboards are delivered within 48 to 72 hours. Tender deadlines and urgent requests can be arranged.', price: '',
    faq: faq(
      'Do you work with companies in Australia? | Yes. We work remotely with clients in every state and territory and schedule calls in your local time.',
      'Can you quote in Australian dollars? | Yes. We quote in AUD on request, and financial slides use your own figures and currency.',
      'Can you use Australian English? | Yes. Our house style is US English, but we write your slides in Australian spelling and date formats on request.',
      'Do you design tender presentations? | Yes. We design shortlist presentations and capability statements that follow the buyer\'s evaluation criteria.',
      'How fast can you deliver? | Most decks are delivered within 48 to 72 hours. Tell us your deadline and we plan the work around it.'),
    about: `Australian organizations hire a presentation design agency when a deck has to win: a funding round, a tender shortlist, a board decision or a major client. Hashtarg designs those presentations, and the dashboards behind them, for clients across Australia.

## What Australian clients ask us for

- **Pitch decks** for angel, venture and accelerator rounds. See our [pitch deck design](/powerpoint-presentation/pitch-deck-design) service.
- **Tender presentations and capability statements** for government and corporate buyers. Our guide to the [RFP finalist presentation](/blog/rfp-finalist-presentation) explains how to present against the evaluation criteria.
- **Company profiles and templates** that keep every office on brand. See [company profile design](/powerpoint-presentation/company-profile-design).
- **Property and development presentations** for investors and buyers. See [real estate presentation design](/powerpoint-presentation/real-estate-presentation-design).
- **Excel dashboards and Power BI reports** for cash flow, sales and operations. See [Excel data analysis](/data-analysis-excel) and [Power BI reporting](/data-analysis-power-bi).

## Working across time zones

Australian business hours overlap well with our working day, so questions asked in the morning are usually answered the same day. Calls are scheduled in AEST, ACST or AWST, whichever suits your team.

## How we work with Australian teams

1. **Brief:** send your file, data or tender documents.
2. **Storyline:** we agree the structure and the key message of each slide.
3. **Design:** slides on your brand, with editable charts in AUD and Australian English if you prefer it.
4. **Revisions:** three rounds are included, and most projects are delivered within 48 to 72 hours.

> Working towards the end of the financial year on 30 June? Book early: board, investor and budget decks cluster in May and June.

Explore our [portfolio](/portfolio), read about [PowerPoint presentation design](/powerpoint-presentation), or [request a free quote](/get-a-quote?service=PowerPoint).`,
  },
  {
    svc: 'PowerPoint', slug: 'presentation-design-agency-europe', title: 'Presentation Design in Europe', heading: 'Presentation Design Agency for European Companies, Startups and International Teams',
    text: 'PowerPoint and Google Slides design, investor decks, multilingual presentations, Excel dashboards and Power BI reports for companies across Europe. Calls in CET and other European time zones, figures in EUR.',
    seoT: 'Presentation Design Agency Europe | PowerPoint & Pitch Decks | Hashtarg', seoD: 'Presentation design agency for European companies: PowerPoint and Google Slides, investor decks, multilingual presentations, Excel dashboards and Power BI in EUR.',
    cover: 'bi-kestrelrow-bank', match: 'bank, finance, insurance, capital, group', reads: ['pitch-deck-design-cost-europe', 'eic-accelerator-pitch-deck-europe', 'multilingual-presentations-europe', 'eu-ai-act-board-briefing-europe', 'trade-fair-presentation-germany', 'investor-pitch-deck-ireland', 'supervisory-board-report-germany', 'csrd-esg-dashboard-power-bi-europe', 'gdpr-compliant-power-bi-europe', 'investor-reporting-portal-europe'],
    points: ['Investor decks for European startups and scale-ups', 'Multilingual versions of the same deck', 'Board and investor relations presentations', 'Corporate templates for international teams', 'Excel dashboards and financial reports', 'Power BI reports with privacy-conscious design'],
    fit: ['Startups raising angel, venture and EU-funded rounds', 'International companies with teams in several countries', 'Consulting and professional services', 'Banking, insurance and fintech', 'Technology and SaaS companies', 'Finance, sales and operations teams'],
    deliver: ['Editable PowerPoint or Google Slides file', 'Language versions on shared master slides', 'PDF version for sending', 'Charts built from your own figures in EUR or local currency', 'Master slides and brand layouts', 'Three rounds of revisions'],
    time: 'Most presentations and dashboards are delivered within 48 to 72 hours. Urgent requests can be arranged.', price: '',
    faq: faq(
      'Do you work with companies across Europe? | Yes. We work remotely with clients across the EU, the UK, Switzerland and the Nordics, and schedule calls in your time zone.',
      'Can you design decks in several languages? | Yes. We design language versions on shared master slides. You provide or approve the translated text, and we fit each version to the design.',
      'Can you quote in euros? | Yes. We quote in EUR on request, and financial slides use your own figures and currency.',
      'How do you handle confidential or personal data? | We work only with the data needed for the project, are happy to sign your NDA, and can work with anonymized or aggregated data for dashboards.',
      'How fast can you deliver? | Most decks are delivered within 48 to 72 hours, depending on the number of slides.'),
    about: `European companies hire a presentation design agency when a deck has to work across borders: an investor round, a group board meeting, a client pitch in several markets. Hashtarg designs those presentations, and the data work behind them, for clients across Europe.

## What European clients ask us for

- **Investor decks** for startups and scale-ups raising angel, venture or publicly funded rounds. Read [investor presentation vs pitch deck](/blog/investor-presentation-vs-pitch-deck) and see our [pitch deck design](/powerpoint-presentation/pitch-deck-design) service.
- **Multilingual presentations**, with English, German, French, Dutch or other language versions on one set of master slides.
- **Board and group presentations** that align several subsidiaries on one format. See our guide to the [quarterly board deck](/blog/board-deck-quarterly-board-meeting).
- **Corporate templates** for international teams. See [PowerPoint template design](/powerpoint-presentation/template-design).
- **Excel dashboards and Power BI reports**, designed with data minimization in mind. See [Excel data analysis](/data-analysis-excel) and [Power BI reporting](/data-analysis-power-bi).

## Designing for several languages

German and French text often runs longer than English, and number formats differ between countries (1,000.50 or 1.000,50). We size text boxes, tables and chart labels for the longest language and set number formats per version, so no slide breaks after translation.

::pair Avoid: one English deck translated slide by slide | Prefer: language versions planned together on shared master slides

## Data and privacy

Dashboards often touch personal data. We work only with the data a report needs, can use aggregated or anonymized extracts, and sign your NDA before any files are shared. This is general information, not legal advice: your data protection officer decides what may be shared.

## How we work with European teams

1. **Brief:** send your file, data or notes. A call is scheduled in your time zone if needed.
2. **Storyline:** we agree the structure and the key message of each slide.
3. **Design:** slides on your brand, with editable charts in EUR or local currency.
4. **Revisions:** three rounds are included, and most projects are delivered within 48 to 72 hours.

Explore our [portfolio](/portfolio), read about [PowerPoint presentation design](/powerpoint-presentation), or [request a free quote](/get-a-quote?service=PowerPoint).`,
  },
]
