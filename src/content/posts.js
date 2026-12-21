// Original blog articles. Body format (also shown in the admin panel):
// ## heading, ### sub-heading, - list, 1. numbered list, > highlighted note, | table | row |, **bold**, [link](/path)
// ::bars Title | Label 40 | Label 90*      a small bar chart, * marks the highlighted bar
// ::pair Avoid: text | Prefer: text        two options side by side
// ::image name-or-address | Caption        an image from /public/work or any address
export default [
  {
    slug: 'choose-the-right-chart', t: 'How to choose the right chart for your data', c: 'Data', d: '2026-12-21', art: 'visuals', svc: 'Excel', img: '/photos/team-charts.webp', alt: 'Business team discussing pie charts at a meeting table',
    s: 'Start with the question, not the chart menu. A practical guide to matching bar, line, scatter and table formats to what your reader needs to know.',
    key: ['Write the question first, then choose the chart that answers it.', 'Bars compare, lines show change, scatter plots show relationships.', 'If the reader needs exact values, use a table.'],
    body: `Most unclear charts are not badly drawn. They are the wrong type of chart for the question. Excel and Power BI will happily turn any selection into a pie, a radar or a stacked area, so the decision has to be made before the chart menu is opened.

## Begin with one question

Write down what the reader should be able to answer after looking at the chart. "Sales data" is a topic. "Which region grew fastest this year?" is a question, and it already suggests the answer: a sorted comparison of growth by region.

| The question | The chart to use |
| Which is largest? | Sorted horizontal bars |
| How has it changed over time? | Line chart |
| Are we ahead of plan? | Bars showing the variance |
| Do these two measures move together? | Scatter plot |
| What makes up the total? | Stacked bar, or a pie with two or three parts |
| What is the exact figure? | Table |

## Comparing items: use bars

People judge length very accurately, which is why bars are the safest choice for comparison. Horizontal bars leave room for long labels. Sort them by value and highlight only the one the text discusses.

::bars Example: enquiries by channel | Referral 128* | Search 96 | Social 61 | Events 34

Always start the axis of a bar chart at zero. The length of the bar is the message, and a shortened axis changes it.

## Showing change: use a line

A line tells the reader that the points are connected in time. Keep it to four lines or fewer. When there are more, show one in a strong colour and the rest in light grey, or split them into a row of small charts that share the same scale.

> A line chart does not have to start at zero, but the axis should always be labelled so that a small movement is not mistaken for a large one.

## Showing parts of a whole

Pie charts work when there are two or three clearly different parts. Beyond that, the reader is comparing angles, which is difficult to do well.

::pair Avoid: A pie chart with nine slices and a legend. | Prefer: A sorted bar chart with nine labelled bars.

## When a table is the better chart

If the reader will look up individual values, copy them or check them against another document, give them a table. Align numbers to the right, use the same number of decimals throughout, and remove heavy borders.

## A final check

1. Cover the title. Is the main point still visible?
2. Remove one element at a time. Did anything become less clear?
3. Ask someone else what the chart says. Their first sentence should match your title.

If you have a report that needs this kind of review, see our [Excel data analysis service](/data-analysis-excel).`,
    faq: ['What is the best chart for comparing categories? | A horizontal bar chart sorted by value. It is easy to read accurately and leaves enough space for long category names.', 'When should I use a pie chart? | Only when there are two or three parts of a single total and their sizes are clearly different. For anything more detailed, use a sorted bar chart.'],
  },
  {
    slug: 'clean-data-in-excel', t: 'How to clean messy data in Excel: a practical checklist', c: 'Excel', d: '2026-12-21', art: 'story', svc: 'Excel', img: '/photos/desk-notes.webp', alt: 'Two people reviewing printed figures beside their laptops',
    s: 'Duplicate rows, hidden spaces and dates stored as text cause most reporting errors. Work through these steps before you build a single chart.',
    key: ['Keep the original file untouched and work on a copy.', 'Fix structure first, then text, dates, numbers and duplicates.', 'Use Power Query when the same cleaning is needed every month.'],
    body: `A dashboard is only as reliable as the table behind it. Data exported from accounting, sales or survey systems almost always needs preparation, and the same few problems appear every time. This checklist deals with them in an order that avoids repeating work.

## 1. Protect the original

Save the export as it arrived and never edit it. Copy the data to a new sheet and clean the copy. If a figure is questioned later, you can always return to the source.

## 2. Fix the structure

Formulas, PivotTables and Power BI all expect the same simple layout: one row for each record, one column for each type of information, and one header row.

- Remove title rows, blank rows and subtotals.
- Undo merged cells and fill the empty cells that remain.
- Give every column a short, unique heading.

Then select the range and press **Ctrl + T** to turn it into an Excel table. Formulas and charts will expand automatically as rows are added.

## 3. Clean the text

"London", "london " and "LONDON" may look the same to a reader, but trailing spaces make Excel treat them as different entries in lookups. Three functions solve most cases.

| Problem | Function | Result |
| Extra spaces | =TRIM(A2) | Removes leading, trailing and repeated spaces |
| Hidden characters | =CLEAN(A2) | Removes non-printing characters |
| Inconsistent capitals | =PROPER(A2) | Capitalises each word |

> Data copied from a web page may contain non-breaking spaces, which TRIM does not remove. Use =TRIM(SUBSTITUTE(A2, CHAR(160), " ")) instead.

## 4. Check dates and numbers

A date stored as text will not sort or group correctly. By default, real dates and numbers align to the right of the cell, and text aligns to the left, which makes a quick visual check possible.

To convert a column of text dates, select it and use **Data > Text to Columns**, then choose the matching date format on the last step. Take care with exports that mix day-first and month-first dates, because 03/04 is valid in both.

## 5. Remove duplicates carefully

**Data > Remove Duplicates** deletes rows immediately. Before using it, highlight the repeated values with conditional formatting and decide what makes a record unique. Two orders from one customer on the same day may both be correct.

## 6. Reconcile the total

Compare the row count and the main total with the original file. If they differ, you should be able to explain every difference.

::pair Avoid: Repeating these steps by hand every month. | Prefer: Recording them once in Power Query and refreshing.

## Make it repeatable

Power Query, found under **Data > Get & Transform Data**, records each cleaning step and applies it again when a new file arrives. For a monthly report, the time spent setting it up is usually recovered quickly.

If you would prefer to hand over the preparation, our [Excel data analysis service](/data-analysis-excel) covers cleaning, formulas and dashboards.`,
    faq: ['Why is my VLOOKUP not finding a value that clearly exists? | The most common causes are extra spaces and numbers stored as text. Clean both columns with TRIM and make sure they have the same data type.', 'Is Power Query better than formulas for cleaning data? | For a single file, formulas are often faster. For a task that repeats every week or month, Power Query is more reliable because it applies the same recorded steps each time.'],
  },
  {
    slug: 'one-page-monthly-report', t: 'The one-page monthly report managers will actually read', c: 'Data', d: '2026-12-21', art: 'visuals', svc: 'Power BI', img: '/photos/printed-report.webp', alt: 'Printed charts and notes spread across a desk',
    s: 'A monthly report should tell a manager what changed, why it changed and what to do next. Here is a one-page structure that does all three.',
    key: ['Open with a written summary, not a chart.', 'Compare every figure with a target or an earlier period.', 'End with decisions and owners.'],
    body: `Monthly reports tend to grow. A chart is added for one meeting, a table for another, and within a year the document has twenty pages that few people open. A single page forces the useful question: what does the reader need in order to act?

## The structure

1. **Summary.** Three sentences: what happened, why, and what happens next.
2. **Headline figures.** Three to five measures, each with a comparison.
3. **One main chart.** The trend that matters most this month.
4. **What changed.** Two or three short explanations.
5. **Decisions.** Actions, owners and dates.

The order matters. A reader who stops after the first section should still leave with the right understanding.

## Write the summary last, place it first

The summary is easiest to write once the figures are final, but it belongs at the top. Use complete sentences and plain words.

::pair Avoid: Revenue performance was impacted by a number of factors. | Prefer: Revenue fell 4% because two large orders moved into January.

## Give every figure a reference point

A number without a comparison cannot be judged. Choose one reference and keep it the same every month, so that readers learn how to read the page.

| Measure | This month | Target | Difference |
| Revenue | $482,000 | $500,000 | -4% |
| New clients | 23 | 20 | +15% |
| On-time delivery | 96% | 95% | +1 pt |

*The figures above are an example.*

## Choose one chart

::image /photos/laptop-report.webp | A single, clear view is easier to discuss than a page of small charts.

Select the chart that supports the first sentence of the summary. Other charts can be kept in an appendix or in an interactive Power BI report, where the people who need the detail can find it.

> If a chart has not led to a question or a decision in the last three months, remove it.

## Finish with decisions

Reports are read more carefully when they lead to something. Close with a short list of actions, and give each one an owner and a date. Next month, begin by confirming whether they were completed.

## Keep the layout fixed

Use the same positions, colours and measures each month. Familiarity lets readers go straight to what is different, which is the purpose of the report.

Our [Power BI service](/data-analysis-power-bi) can turn this structure into a report that updates from your live data.`,
    faq: ['How long should a monthly management report be? | One page is enough for most teams, with supporting detail in an appendix or an interactive report for the people who need it.', 'How many KPIs should a monthly report include? | Three to five headline measures. More than that makes it difficult for the reader to see what matters most.'],
  },
  {
    slug: 'how-to-brief-a-presentation-designer', t: 'How to brief a presentation designer', c: 'Presentations', d: '2026-12-21', art: 'pitch', svc: 'PowerPoint', img: '/photos/team-planning.webp', alt: 'Team planning a presentation with notes on a wall',
    s: 'A clear brief saves revisions, time and cost. These are the seven points to prepare before you hand over a presentation, with a template to copy.',
    key: ['Describe the audience and the decision before the design.', 'Mark content as final, draft or missing.', 'Agree on one person who gives the feedback.'],
    body: `When a presentation needs several rounds of changes, the cause is usually found at the beginning. Something important was known to the client and not to the designer. A brief does not need to be long, but it should answer the questions below.

## 1. Who is the audience?

A board, an investor and a training group need different levels of detail. Say who they are, what they already know and what they are likely to question.

## 2. What should happen afterwards?

Name the decision or action you want. "Approve the budget for phase two" gives a designer far more direction than "present the project".

## 3. How will it be used?

::pair Avoid: We need about fifteen slides by Friday. | Prefer: A 20-minute talk on a large screen, then sent as a PDF.

Slides that support a speaker carry little text. Slides that are read alone need more. If you need both, say so at the start.

## 4. What is the state of the content?

Mark each part as final, draft or missing. Design work based on draft figures often has to be repeated, so it is better to be open about what may change.

## 5. What are the brand requirements?

Send the logo in a vector format, the brand colours, the fonts and any existing template. If there are no guidelines, share two or three presentations you like and explain what you like about each.

::image /photos/wireframes.webp | Agreeing the structure before the design keeps later changes small.

## 6. What is the timeline?

Give the date of the meeting and the date you need the final file, which should be earlier. Allow time for at least one round of comments and a rehearsal.

## 7. Who gives feedback?

Comments from several people often conflict. Collect them in one place and let one person send a single, agreed list.

> Specific feedback is quicker to act on. "The revenue figure should stand out more" is easier to follow than "make it pop".

## A brief you can copy

- **Audience:**
- **Decision or action required:**
- **Setting and length:**
- **Content status:**
- **Brand files:**
- **Deadline and review dates:**
- **Contact for feedback:**

Our [quotation page](/get-a-quote) asks for most of these points, so a completed brief makes the request quick to submit. You can also read more about our [PowerPoint presentation service](/powerpoint-presentation).`,
    faq: ['What should I send to a presentation designer? | Your content in its current state, brand files, the presentation date, and a short note on the audience and the decision you need from them.', 'Should the content be final before design begins? | Ideally, yes. If some of it is still a draft, mark those parts clearly so that the design can allow for changes.'],
  },
  {
    slug: '10-20-30-rule-presentations', t: 'The 10-20-30 rule is dead. Here is what works now.', c: 'Presentations', d: '2026-12-01', art: 'rule', svc: 'PowerPoint', img: '/photos/stage.webp', alt: 'Speaker presenting on a large screen to a full audience',
    s: 'Ten slides, twenty minutes, thirty-point text: a useful rule for its time. These are the principles that suit presentations today.',
    key: ['Plan around decisions, not a slide count.', 'Give each slide one message and write that message as the title.', 'Prepare two versions: one to present and one to read.'],
    body: `The 10-20-30 rule was popularised by the investor Guy Kawasaki: no more than ten slides, no longer than twenty minutes, and no text smaller than thirty points. It was a sensible answer to long pitches filled with small text.

The problem it addressed has not gone away, but the way presentations are used has changed. Most are now shared before the meeting, viewed on a laptop during it, and forwarded afterwards to people who were never in the room.

## Why a fixed slide count no longer helps

A slide count measures the wrong thing. Ten crowded slides take longer to understand than twenty clear ones. When a team is told to stay within ten, the usual result is not a sharper message but smaller text and more columns.

::pair Avoid: One slide containing market size, growth rate and three competitors. | Prefer: Three slides, each making one point in a few seconds.

Audiences do not count slides. They notice when they are lost, and they notice when a slide stays on screen for four minutes.

## Start with the decision

Before opening PowerPoint, write one sentence: *after this presentation, the audience will agree to…* Every slide should move the audience closer to that sentence. If a slide does not, it belongs in the appendix.

1. Write the decision you need.
2. List the questions a careful person would ask before agreeing.
3. Put those questions in the order they would naturally arise.
4. Answer each one with a single slide.

This produces a structure that is as long as it needs to be, and no longer.

## Write titles that make the point

A title such as "Q3 results" names a topic. A title such as "Q3 revenue grew 14%, led by returning clients" delivers a message. Read only the titles of your presentation, in order. If they tell the full story, the structure works.

> A simple test: send a colleague the titles alone. If they can explain your argument back to you, the presentation is ready for design.

## Prepare for both the room and the inbox

A presentation that supports a speaker needs very little text. A presentation that is read without a speaker needs enough text to stand on its own. One file rarely does both well.

| | To present | To read |
| Text per slide | One short statement | Two or three sentences |
| Smallest text | 24 points | 12 points |
| Charts | One highlighted figure | Full labels and source |
| Length | Set by the time available | Set by the questions to answer |

The practical approach is to design the reading version first, then remove text for the live version and move the detail into the speaker notes.

## What to keep from the original rule

The intent behind the rule remains correct: respect the audience's time and make the text readable. Keep the discipline and drop the arithmetic.

If you have an important presentation ahead, our [PowerPoint presentation service](/powerpoint-presentation) covers structure, writing and design.`,
    faq: ['How many slides should a 20-minute presentation have? | There is no correct number. Between ten and twenty simple slides is typical, provided each one makes a single point and can be understood in a few seconds.', 'What is the minimum font size for a presentation? | For a presentation shown in a room, 24 points is a safe minimum. For a document that will be read on a screen, 12 points is acceptable.'],
  },
  {
    slug: 'power-bi-visuals-executives-read', t: 'Five Power BI visuals executives actually read', c: 'Data', d: '2026-11-01', art: 'visuals', svc: 'Power BI', img: '/photos/analytics.webp', alt: 'Analytics dashboard on a dark screen',
    s: 'Executives give a report a short first look. These five Power BI visuals answer their questions quickly, with guidance on when to use each one.',
    key: ['Lead with a small number of headline figures, each with a comparison.', 'Choose visuals that answer a question at a glance.', 'Keep detail one click away, not on the first page.'],
    body: `Power BI offers dozens of visuals, and it is tempting to use them all. Senior readers want something simpler: what happened, whether it is good or bad, and where to look next. Five visuals answer those questions in almost every report.

## 1. The card with a comparison

A headline figure on its own says very little. "Revenue: $4.2M" leaves the reader asking whether that is good. Add the target or the previous period, and the figure becomes information.

::pair Avoid: Revenue $4.2M | Prefer: Revenue $4.2M, 6% above target

Limit the first page to between three and five cards. More than that, and nothing stands out.

## 2. The line chart

For anything measured over time, a line chart is the clearest option. Use one strong colour for the current year and a light neutral for the comparison. Remove data labels except at the points that matter.

## 3. The sorted bar chart

Use horizontal bars to compare regions, products or teams. Always sort by value, because an alphabetical order hides the answer.

::bars Revenue by region, $ thousands | North 412* | West 305 | Central 241 | South 198 | East 182

Sorting takes two clicks in Power BI and does more for readability than any formatting change.

## 4. The variance chart

When performance is judged against a plan, show the difference rather than the two totals. Bars that extend above or below a zero line make each shortfall visible immediately. A waterfall chart serves the same purpose when the reader needs to see how one total became another.

## 5. The matrix with conditional formatting

Some readers want the table, and they should have it. A matrix with light conditional formatting gives them the figures and still directs attention to the exceptions. Format only one column, otherwise the colour loses its meaning.

> Place the cards at the top, the trend in the middle and the breakdown below. Readers scan from top to bottom, so the page should move from summary to detail.

## Visuals to use with care

- **Gauges** occupy a large area to show one figure. A card with a target does the same job.
- **Pie charts** become difficult to read beyond three categories. Use a sorted bar chart.
- **Maps** are useful only when location itself explains the result.

## Design the page around questions

Write down the three questions the report must answer, then give each one a visual. Anything else can move to a second page, reached through drill-through.

Our [Power BI service](/data-analysis-power-bi) includes this planning stage before any report is built.`,
    faq: ['How many visuals should a Power BI page contain? | Between five and eight is a practical limit for an executive page. Fewer visuals also help the report load faster.', 'Should an executive dashboard include slicers? | Yes, but only a few. Period and business unit are usually enough, and the default view should be useful before anything is selected.'],
  },
  {
    slug: 'tell-a-story-with-a-spreadsheet', t: 'How to tell a story with a spreadsheet', c: 'Excel', d: '2026-10-01', art: 'story', svc: 'Excel', img: '/photos/graph-paper.webp', alt: 'Hand-drawn line chart on paper beside a ruler and pens',
    s: 'A spreadsheet holds the facts, but readers need the message. Follow these five steps to turn an Excel workbook into a report people understand.',
    key: ['Separate raw data, calculations and the report into different sheets.', 'State the conclusion first and support it with one chart.', 'Use a single highlight colour to direct attention.'],
    body: `Most spreadsheets are built in the order the work was done: data first, formulas next, and the answer somewhere below row 200. The reader has to repeat the analysis to find the conclusion. A good workbook does the opposite.

## Step 1: Clean before you calculate

Inconsistent entries cause most reporting errors. Before any analysis, check for dates stored as text, mixed currencies, duplicate rows and different spellings of the same name.

- Convert the range to an Excel Table, so formulas extend automatically.
- Use Power Query to repeat the same cleaning steps each month.
- Keep an untouched copy of the original export.

## Step 2: Separate the workbook into three parts

| Sheet | Purpose | Who uses it |
| Data | The cleaned export, never edited by hand | The analyst |
| Calculations | Pivot tables and formulas | The analyst |
| Report | The message, charts and key figures | Everyone else |

This separation protects the figures and makes the workbook easy to hand over.

## Step 3: Decide what the data says

Finish this sentence before drawing a chart: *the most important thing this data shows is…* If you cannot finish it, the analysis is not complete. The sentence becomes the title of your report.

## Step 4: Choose one chart that proves it

One well-chosen chart is more persuasive than six average ones. In the example below, the title carries the message and the highlighted bar provides the proof.

::bars August set the record at $412k | Apr 241 | May 236 | Jun 288 | Jul 305 | Aug 412*

Remove gridlines, borders and legends that do not help the reader. In Excel, select the chart, delete those elements and set every series except one to a neutral grey.

> Colour is an instruction to look. When everything is coloured, the reader receives no instruction at all.

## Step 5: Explain the cause and the next step

A number becomes a story when the reader knows why it happened and what to do next. Add two short lines beneath the chart: one for the cause and one for the recommendation.

::pair Avoid: August revenue: 412,000 | Prefer: Revenue reached $412k after the July campaign. We recommend repeating it in November.

## A short checklist before you share

1. Does the first sheet show the conclusion?
2. Do all charts have a title that states a message?
3. Are units and time periods clear?
4. Can the file be refreshed without rebuilding it?

If your team spends hours on the same report every month, our [Excel data analysis service](/data-analysis-excel) can turn it into a workbook that updates in minutes.`,
    faq: ['What is the best chart for monthly data in Excel? | A line chart suits a long period, and a column chart suits fewer than about twelve periods, particularly when one month needs to stand out.', 'When should I move from Excel to Power BI? | Consider Power BI when several people need the same live report, when data comes from more than one system, or when the workbook has become slow to open.'],
  },
  {
    slug: 'pitch-deck-investors-remember', t: 'Designing a pitch deck investors remember', c: 'Presentations', d: '2026-09-01', art: 'pitch', svc: 'PowerPoint', img: '/photos/boardroom.webp', alt: 'Presenter speaking to a group around a meeting table',
    s: 'Investors review many decks and remember few. Learn how to structure and design a pitch deck that makes your case clear and easy to repeat.',
    key: ['Make the first slide explain the business in one sentence.', 'Build the case in the order an investor would question it.', 'Give the most important figure a slide of its own.'],
    body: `An investor who likes your deck will need to describe it to someone else. That is the real test of a pitch: not whether it was impressive on the day, but whether it can be repeated accurately by a person who heard it once.

## Explain the business in one sentence

The opening slide should state what you do, for whom, and why it matters. Avoid slogans. A clear sentence is more memorable than a clever one.

::pair Avoid: Reimagining the future of logistics. | Prefer: We help small retailers deliver on the same day, at the cost of standard post.

## Follow the order of an investor's questions

Most early-stage decks cover the same topics. What matters is the sequence, because each slide should answer the question raised by the one before it.

| Slide | The question it answers |
| Problem | Is this worth solving? |
| Solution | Does this approach solve it? |
| Market | How large could it become? |
| Traction | Is it working already? |
| Business model | How does it earn money? |
| Competition | Why this company? |
| Team | Can these people deliver it? |
| The request | What is needed, and what will it achieve? |

If traction is your strongest evidence, move it forward. The order is a guide, not a rule.

## Give your strongest figure its own slide

Every company has one figure that changes the conversation: retention, growth or a signed contract. Do not place it in a list. Show it alone, large, with a short line of context and the source.

::bars Monthly active customers | Q1 120 | Q2 210 | Q3 390 | Q4 720*

The chart above uses sample data, but the principle applies to any deck: one message, one highlight and no decoration.

## Keep the design quiet and consistent

- Use one typeface in two weights.
- Use one brand colour for emphasis and neutrals for everything else.
- Align every slide to the same grid, so nothing moves unexpectedly.
- Use photographs of your product or customers instead of stock images.

> Consistency signals care. An investor cannot inspect your operations in a first meeting, but they can see how carefully the deck was prepared.

## Prepare a version for email

Many decks are read before a meeting is agreed. The emailed version needs slightly more explanation than the one you present, and it should be exported as a PDF so that fonts and layout do not change.

## End with a clear request

State the amount, what it will fund and the milestone it will reach. A closing slide that says only "Thank you" wastes the moment when attention is highest.

We design [investor and pitch presentations](/powerpoint-presentation) from first draft to final file, and you can [review examples in our portfolio](/portfolio).`,
    faq: ['How long should a pitch deck be? | Most fall between ten and fifteen main slides, with supporting detail in an appendix. Clarity matters more than the exact number.', 'Should a pitch deck include financial projections? | Yes. Include a concise projection with the main assumptions, and keep the full model available for later discussion.'],
  },
  {
    slug: 'google-slides-vs-powerpoint', t: 'Google Slides vs PowerPoint: picking the right tool', c: 'Tools', d: '2026-08-01', art: 'tools', svc: 'Google Slides', img: '/photos/collaboration.webp', alt: 'Three colleagues working together on laptops',
    s: 'Google Slides or PowerPoint? Compare collaboration, design control, charts and offline use, and choose the right tool for your next presentation.',
    key: ['Choose Google Slides when several people edit at the same time.', 'Choose PowerPoint for advanced design, animation and complex charts.', 'Decide before design begins, because converting later costs time.'],
    body: `Both tools can produce an excellent presentation, and both can produce a poor one. The better question is which one suits the way your team works.

## A direct comparison

| | Google Slides | PowerPoint |
| Working together | Excellent, in any browser | Strong when stored in OneDrive or SharePoint |
| Design control | Good | Excellent |
| Animation | Basic | Advanced, including Morph |
| Charts | Linked to Google Sheets | Linked to Excel, with more chart types |
| Offline use | Must be enabled in advance | Available in the desktop application |
| Cost | Free with a Google account | Free online, paid for the full desktop version |

## When Google Slides is the better choice

- Several people write and edit the same presentation.
- The content changes often, such as training material or weekly updates.
- Viewers need a link rather than a file.
- Your organisation already works in Google Workspace.

Version history and comments are simple to use, and everyone always sees the current version.

## When PowerPoint is the better choice

- The presentation is high-stakes and the design must be exact.
- You need motion, detailed charts or custom brand fonts.
- The venue has an unreliable internet connection.
- Clients expect an editable .pptx file.

> If a presentation will be delivered on an unfamiliar computer, carry a PDF copy as well. It opens anywhere and never changes its layout.

## What happens when you convert between them

Google Slides opens PowerPoint files, and exports to the same format. Simple slides convert well. Custom fonts, detailed animation and some chart formatting often do not.

::pair Avoid: Designing in PowerPoint and converting the day before the meeting. | Prefer: Agreeing the final format at the start and designing in it.

## Our recommendation

Choose according to who will edit the file after it is delivered. If that is a team, choose Google Slides. If it is one presenter who needs full control, choose PowerPoint.

We design in both. See our [Google Slides](/google-slides-presentation) and [PowerPoint](/powerpoint-presentation) services, or [request a quotation](/get-a-quote).`,
    faq: ['Can Google Slides open PowerPoint files? | Yes. You can upload a .pptx file to Google Drive and open it in Google Slides. Check fonts, animation and charts afterwards, because these are the elements most likely to change.', 'Is Google Slides suitable for professional presentations? | Yes. With a well-built template and consistent layouts, it is suitable for proposals, training and corporate presentations.'],
  },
  {
    slug: 'dashboard-colour-best-practice', t: 'Dashboard colour: less is always more', c: 'Design', d: '2026-07-01', art: 'colour', svc: 'Power BI', img: '/photos/laptop-dashboard.webp', alt: 'Dashboard with charts on a laptop',
    s: 'Colour can explain a dashboard or confuse it. Apply these practical rules to choose a palette that is clear, accessible and consistent.',
    key: ['Begin in grey and add colour only where it carries meaning.', 'Use one colour per meaning across every page.', 'Never rely on colour alone to show good or bad.'],
    body: `Open a typical dashboard and count the colours. There are often ten or more, and most of them mean nothing. Each one asks the reader to stop and wonder whether it matters.

## Begin with grey

Build the whole dashboard in neutral tones first. If it cannot be understood in grey, the problem is the layout or the choice of chart, and colour will not solve it. Then add a single accent colour to the most important element on each chart.

::bars Orders by channel | Email 82 | Search 96 | Partners 61 | Direct 148*

The highlighted bar is seen first, without a legend or an explanation.

## Give every colour one meaning

If amber represents your company on the first page, it should not represent a region on the second. Write down the meaning of each colour before building.

| Role | Use | How many |
| Neutral | Text, axes and comparison data | Two or three greys |
| Accent | The figure you want noticed | One |
| Status | Good, warning and critical | Up to three |
| Categories | Separate groups in one chart | No more than five |

## Match the palette to the data

- **Ordered values**, such as low to high, need one hue that moves from light to dark.
- **Values around a midpoint**, such as profit and loss, need two hues with a neutral centre.
- **Separate categories** need distinct hues of similar strength.

A rainbow scale suits none of these, because the order of its colours is not obvious to the eye.

## Design for every reader

Red and green are the most common pair in business reports, and also the pair most often confused by people with a colour vision deficiency, which affects roughly one man in twelve.

::pair Avoid: A red figure and a green figure with no other difference. | Prefer: An arrow, a plus or minus sign and a colour together.

Check contrast as well. The widely used WCAG guideline asks for a ratio of at least 4.5 to 1 for normal text and 3 to 1 for large text and chart elements.

> Print the dashboard in black and white. If the message survives, the colour is doing its proper job of support.

## Save the palette as a theme

In Power BI, store your colours in a theme file and apply it to every report. In Excel, define them under Page Layout, Colors. The next dashboard will then be consistent without additional effort.

If you would like your reports reviewed and redesigned, [schedule a consultation](/book) with our team.`,
    faq: ['How many colours should a dashboard use? | One accent colour with a small set of greys is enough for most dashboards. Add status colours only when the report tracks targets or alerts.', 'Which colours are safe for colour-blind readers? | Blue and orange are a dependable pair. Whichever colours you choose, add labels, icons or signs so that the meaning never depends on colour alone.'],
  },
]
