const insightCatalog=[
  {id:'sales',name:'Sales dashboard',image:'sales-dashboard.png',alt:'Sales dashboard view',visuals:[
    {id:'sales-segment',name:'Sales by customer segment',caption:'Segment share chart from the Sales Dashboard.',questions:[['Which segment has the largest plotted share?','Corporate leads at 33.37%. Home Office is 24.82%, Small Business 21.09%, and Consumer 20.73%.'],['How can the strongest segment be investigated further?','Compare the segment with the category, date, region, state, and city filters to see where the mix changes.']],lenses:[
      {label:'Compare segment share',badge:'SEGMENT MIX',headline:'Corporate leads the captured segment view.',summary:'The dashboard shows Corporate at 33.37%, with Home Office, Small Business, and Consumer making up the remaining shares.',metrics:[['33.37%','Corporate'],['24.82%','Home Office'],['21.09%','Small Business'],['20.73%','Consumer']],takeaway:'The largest and smallest displayed shares are 12.64 percentage points apart. Use the dashboard filters to see how that gap varies by market.'},
      {label:'Investigate by market',badge:'FILTER LENS',headline:'The segment ranking is a starting point for drill-down.',summary:'The report supports date, region, state, and city filtering. The dashboard does not expose the segment mix for each filtered market.',metrics:[['4','Segment groups'],['4','Location / time filters'],['1.92M','Total sales'],['224.08K','Total profit']],takeaway:'Select one region or date range at a time, then compare segment shares and profit before drawing a market-level conclusion.'}
    ]},
    {id:'sales-trend',name:'Monthly sales and profit trend',caption:'Monthly sales and profit trend visuals; captured reporting window is January–June 2015.',questions:[['What period does this trend cover?','The dashboard shows January through June 2015. Use the date filter to select a comparable window.'],['How can a high-sales month be checked for profitability?','Compare the monthly sales and profit series together; sales growth alone does not establish that profit rose at the same pace.']],lenses:[
      {label:'Read the time window',badge:'TIME LENS',headline:'The visible report covers the first half of 2015.',summary:'Monthly sales and monthly profit are plotted separately for January–June 2015. Individual month values are not legible enough in this dashboard to quote reliably.',metrics:[['JAN–JUN','2015 window'],['Monthly','Sales series'],['Monthly','Profit series']],takeaway:'Keep the date range consistent when comparing periods. Pair each sales change with its profit change.'},
      {label:'Compare sales vs profit',badge:'MARGIN LENS',headline:'Revenue and profit need to be read together.',summary:'The dashboard includes separate monthly sales and profit trends, allowing a reviewer to spot months when the two series move differently.',metrics:[['1.92M','Sales total'],['224.08K','Profit total'],['25K','Orders']],takeaway:'Use the month filter and the sales-versus-profit visuals together to identify periods for further investigation; the dashboard alone does not explain the cause.'}
    ]},
    {id:'sales-state',name:'Profit by state',caption:'Top 15 states by profit and location filters.',questions:[['How can the strongest states be identified?','Use the Top 15 States by Profit visual to read the ranking, then select a state to inspect city and category context.'],['What should be checked before recommending a state for investment?','Compare its sales and profit over the same date range and inspect category and customer-segment mix.']],lenses:[
      {label:'State ranking',badge:'GEOGRAPHY LENS',headline:'The dashboard surfaces a ranked set of 15 states by profit.',summary:'The dashboard shows the ranking visual, but its state labels and values are too small to report accurately here.',metrics:[['15','States ranked'],['Region','Filter'],['State','Filter'],['City','Filter']],takeaway:'Use the dashboard itself to identify the state names and values; the portfolio preview does not invent unreadable rankings.'},
      {label:'Drill into location',badge:'DRILL-DOWN',headline:'Location filters can narrow the question from state to city.',summary:'Region, state, and city filters are available alongside the date filter, so a reviewer can compare performance at different geographic levels.',metrics:[['Region','Level 1'],['State','Level 2'],['City','Level 3'],['Date','Time filter']],takeaway:'Compare like-for-like periods and categories before treating one location as a stronger opportunity.'}
    ]}
  ]},
  {id:'dmart',name:'D-Mart sales dashboard',image:'dmart-sales-dashboard.png',alt:'D-Mart Excel sales dashboard view',visuals:[
    {id:'dmart-segment',name:'Segment-wise sales',caption:'Segment mix shown in the D-Mart Excel dashboard.',questions:[['Which customer segment has the largest sales share?','Consumer represents 50%, followed by Corporate at 31% and Home Office at 19%.'],['How can the segment mix be examined by market?','Use the date, region, and state slicers, then compare the segment chart for each selection.']],lenses:[
      {label:'Compare segment share',badge:'SEGMENT MIX',headline:'Consumer is half of the displayed segment mix.',summary:'The dashboard labels Consumer at 50%, Corporate at 31%, and Home Office at 19%.',metrics:[['50%','Consumer'],['31%','Corporate'],['19%','Home Office']],takeaway:'The mix is concentrated in Consumer in the overall view; use slicers before assuming the same pattern holds in every state or period.'},
      {label:'Compare sales and profit',badge:'PERFORMANCE LENS',headline:'Sales are higher than profit, so margin deserves a closer look.',summary:'The dashboard shows ₹22.97L in sales and ₹2,86,397.02 in profit. The Sales vs Profit visual can be compared by year.',metrics:[['₹22.97L','Sales'],['₹2,86,397','Profit'],['37,873','Quantity']],takeaway:'Review year, region, and state filters with the negative-profit chart to locate where sales are not translating into profit.'}
    ]},
    {id:'dmart-loss',name:'States with negative profits',caption:'Negative-profit state chart and region/state slicers.',questions:[['Which states are loss-making in this report?','The dashboard includes a States with Negative Profits chart, but individual labels are too small in this dashboard to transcribe reliably.'],['How can a loss be investigated?','Filter by region and state, then compare sales and profit for the same period and product mix.']],lenses:[
      {label:'Find loss-making states',badge:'PROFITABILITY',headline:'The dashboard explicitly flags states with negative profit.',summary:'Use the chart to identify the states, then apply the state and region slicers to focus the rest of the report.',metrics:[['State','Loss view'],['Region','Filter'],['Date','Filter'],['Sales vs Profit','Compare']],takeaway:'Treat the chart as a shortlist for investigation; inspect the underlying period and product mix before proposing a fix.'},
      {label:'Compare by region',badge:'REGION LENS',headline:'Regional filtering helps isolate where losses occur.',summary:'Central, East, South, and West region slicers are shown. Combine them with state selection and the negative-profit chart.',metrics:[['4','Regions'],['State','Drill-down'],['Top 15','Cities by sales'],['Top 10','Products by sales']],takeaway:'A high-sales city or product is not automatically profitable. Check its profit result alongside its sales.'}
    ]},
    {id:'dmart-rank',name:'Top cities and products',caption:'Top 15 cities by sales and top 10 products by sales.',questions:[['Which cities and products lead sales?','The dashboard ranks the top 15 cities and top 10 products; names and values are visible in the full dashboard.'],['How can a strong sales ranking be checked for quality?','Compare the selected city or product with profit and the negative-profit state view.']],lenses:[
      {label:'City ranking',badge:'CITY LENS',headline:'The report ranks 15 cities by sales.',summary:'Use the city chart together with date, region, and state slicers to compare locations within the same selection.',metrics:[['15','Cities ranked'],['Date','Slicer'],['Region','Slicer'],['State','Slicer']],takeaway:'Pair the sales ranking with profit to avoid treating sales volume as a complete performance measure.'},
      {label:'Product ranking',badge:'PRODUCT LENS',headline:'The top 10 products have a dedicated sales comparison.',summary:'The dashboard lists the highest-sales products and includes a separate Sales vs Profit view.',metrics:[['10','Products ranked'],['Sales','Ranking measure'],['Profit','Cross-check']],takeaway:'Compare leading products against their profit contribution before prioritizing inventory or promotion.'}
    ]}
  ]},
  {id:'covid',name:'COVID-19 pandemic report',image:'covid-dashboard.png',alt:'COVID-19 report dashboard view',visuals:[
    {id:'covid-overview',name:'Cases, recovery, and vaccination',caption:'Headline figures from the COVID-19 report dashboard.',questions:[['What recovery rate does the dashboard report?','76.58%, alongside 181M cases and 139M recovered.'],['What other headline measures should be considered?','The report also displays 43M deaths and 81.65M vaccinated; read them alongside the selected period and geography.']],lenses:[
      {label:'Recovery lens',badge:'HEALTH OUTCOME',headline:'The dashboard reports a 76.58% recovery rate.',summary:'Headline totals are 181M cases and 139M recovered. This dashboard also shows the recovery-rate card.',metrics:[['76.58%','Recovery rate'],['181M','Cases'],['139M','Recovered']],takeaway:'Use the state and time filters to compare like-for-like periods; the portfolio figures do not include a date stamp for the source dataset.'},
      {label:'Full KPI set',badge:'KPI OVERVIEW',headline:'The report combines case, death, vaccination, and recovery measures.',summary:'The resume lists 181M cases, 43M deaths, 81.65M vaccinated, and a 76.58% recovery rate; the dashboard shows 139M recovered.',metrics:[['181M','Cases'],['43M','Deaths'],['81.65M','Vaccinated'],['139M','Recovered']],takeaway:'Keep each measure’s definition and reporting period aligned before comparing rates or totals.'}
    ]},
    {id:'covid-region',name:'State map and yearly trends',caption:'State-level map, top-state chart, yearly trend, and state/year/month/week filters.',questions:[['How can high-case states be identified?','Use the Top 10 States by Cases chart and verify a selection on the state map.'],['How can changes over time be explored?','Compare the yearly trend, then narrow to a state, month, or week with the slicers.']],lenses:[
      {label:'Geographic comparison',badge:'STATE LENS',headline:'The report supports state-level comparison.',summary:'A map and Top 10 States by Cases chart are included. State labels in this dashboard are not clear enough to quote in this panel.',metrics:[['Top 10','States by cases'],['State','Filter'],['Map','Geographic view']],takeaway:'Select the state on the dashboard to inspect its case and death context rather than inferring a ranking from the small preview.'},
      {label:'Time comparison',badge:'TIME LENS',headline:'The dashboard can be narrowed from year to week.',summary:'Year, month, and week filters sit alongside the annual trend, helping the viewer inspect different time scales.',metrics:[['Year','Filter'],['Month','Filter'],['Week','Filter'],['Annual','Trend']],takeaway:'Compare consistent date windows and note that the supplied portfolio figures lack a source date.'}
    ]}
  ]},
  {id:'calculator',name:'Python GUI calculator',image:'python-calculator.png',alt:'Python calculator interface and code view',visuals:[
    {id:'calculator-interface',name:'Calculator interface',caption:'The supplied project image shows the calculator GUI beside its source code.',questions:[['How was the console script made easier to use?','The project adds a graphical interface for entering values and selecting arithmetic operations.'],['What basic operations are visible in the app?','The app shows addition, subtraction, multiplication, division, percentage, and decimal controls.']],lenses:[
      {label:'User interaction',badge:'APP WORKFLOW',headline:'The project moves the calculator from console input to a GUI.',summary:'The app presents visible operation controls, a result area, and a separate calculation-history panel.',metrics:[['GUI','Input method'],['Arithmetic','Operation controls'],['Python','Implementation']],takeaway:'A clear interface lowers the effort needed to enter values and understand the result.'},
      {label:'Calculation history',badge:'TRACEABILITY',headline:'Previous calculations remain available in the history panel.',summary:'The project description and app show a history area beside the calculator, making prior steps easier to review.',metrics:[['History','Built in'],['Result','Visible'],['Clear history','Control shown']],takeaway:'History supports review of prior calculations; the app does not provide usage or error-rate measurements.'}
    ]},
    {id:'calculator-history',name:'Calculation history panel',caption:'History list shown alongside the calculator.',questions:[['How can a previous result be checked?','Review the history list displayed beside the calculator.'],['How can the history be managed?','The app shows a Clear History control for removing prior entries from the app view.']],lenses:[
      {label:'Review prior work',badge:'HISTORY VIEW',headline:'The interface keeps a visible record of recent calculations.',summary:'The history panel shows earlier operations and their results next to the calculator.',metrics:[['History','Recent entries'],['Review','At a glance']],takeaway:'The feature improves traceability within the session; persistent storage is not claimed in the project notes.'},
      {label:'App usability',badge:'INTERACTION LENS',headline:'Calculation and review are available in one interface.',summary:'The calculator and history panel appear side by side, so users can continue calculating while referencing earlier results.',metrics:[['Calculator','Input'],['History','Review'],['GUI','Single app']],takeaway:'Keeping these views together reduces the need to repeat a calculation just to recall its output.'}
    ]}
  ]},
  {id:'ipl',name:'IPL dashboard',image:'ipl-dashboard.png',alt:'IPL Power BI dashboard view',visuals:[
    {id:'ipl-toss',name:'Toss results',caption:'Toss result chart in the dashboard is filtered to year 2024.',questions:[['Which toss choice appears more often in the 2024 dashboard?','Field is shown for 52 results (73.24%) and bat for 19 (26.76%).'],['How can that pattern be checked for another season?','Change the Year slicer and compare the same toss chart.']],lenses:[
      {label:'Decision mix',badge:'TOSS LENS · 2024',headline:'Field is the larger share in the captured 2024 view.',summary:'The chart shows field at 52 (73.24%) and bat at 19 (26.76%). This describes the selected view, not a general rule for every season.',metrics:[['52','Field · 73.24%'],['19','Bat · 26.76%'],['2024','Selected year']],takeaway:'Use the year slicer to test whether the mix persists across seasons.'},
      {label:'Match win type',badge:'OUTCOME LENS · 2024',headline:'Wins by wickets and runs are almost evenly split.',summary:'The adjacent chart shows 36 wins by wickets (50.7%) and 35 by runs (49.3%).',metrics:[['36','Wickets · 50.7%'],['35','Runs · 49.3%'],['1','Result difference']],takeaway:'the selected dashboard shows a near-even split; compare seasons before assuming one outcome dominates.'}
    ]},
    {id:'ipl-leaders',name:'Season leaders',caption:'Winner, Orange Cap, Purple Cap, most sixes, and most fours cards.',questions:[['Who is shown as the 2024 title winner?','Kolkata Knight Riders.'],['Which players lead the batting highlights in the dashboard?','Virat Kohli is shown for Orange Cap, Abhishek Sharma for most sixes, and TM Head for most fours.']],lenses:[
      {label:'Awards and leaders',badge:'PLAYER LENS · 2024',headline:'The 2024 snapshot highlights distinct leaders across measures.',summary:'Kolkata Knight Riders is the title winner; V Kohli is Orange Cap, HV Patel Purple Cap, Abhishek Sharma most sixes, and TM Head most fours.',metrics:[['KKR','Title winner'],['V Kohli','Orange Cap'],['HV Patel','Purple Cap'],['Abhishek Sharma','Most sixes']],takeaway:'These are the values in the captured year selection. Use the Year slicer to switch seasons.'},
      {label:'Batter detail',badge:'BATTER LENS',headline:'The batter card exposes several measures together.',summary:'The dashboard shows 741 runs, 479 balls, 38 sixes, 62 fours, and a 154.70 strike rate in the batter stats panel; the Batter slicer reads All, so do not attribute this card to one player.',metrics:[['741','Runs shown'],['479','Balls faced'],['154.70','Strike rate']],takeaway:'Set a specific batter in the slicer before interpreting player-level statistics.'}
    ]}
  ]},
  {id:'netflix',name:'Netflix catalog dashboard',image:'netflix-dashboard.png',alt:'Netflix catalog Power BI dashboard view',visuals:[
    {id:'netflix-format',name:'Movies and TV shows',caption:'Format mix and title cards from the Netflix catalog dashboard.',questions:[['Which format has the larger plotted share?','Movies are 67.47% of the mix; TV shows are 32.53%.'],['Do the displayed title totals reconcile?','No. The total is 5,838, while 3,937 movies plus 1,898 shows equals 5,835. Reconcile the source counts before publishing the total.']],lenses:[
      {label:'Format mix',badge:'CATALOG MIX',headline:'Movies form about two thirds of the displayed catalog mix.',summary:'The chart shows 67.47% movies and 32.53% TV shows.',metrics:[['67.47%','Movies'],['32.53%','TV shows'],['530','Unique countries']],takeaway:'The resume’s title subtotals are three below its stated total; reconcile before using the overall title count.'},
      {label:'Count reconciliation',badge:'DATA QUALITY',headline:'The title total and format subtotals differ by three.',summary:'The dashboard shows 5,838 total titles, 3,937 movies, and 1,898 shows. The two subtotals sum to 5,835.',metrics:[['5,838','Total titles'],['3,937','Movies'],['1,898','Shows'],['3','Count gap']],takeaway:'Confirm whether three titles are uncategorized, duplicated, or omitted from a format count.'}
    ]},
    {id:'netflix-country',name:'Country and maturity groups',caption:'Country, rating, maturity, and top-country visuals.',questions:[['Which country ranks highest in the supplied view?','The United States is at the top of the country chart.'],['How can a country’s catalog be compared?','Use the Country filter and review its rating and maturity-group charts.']],lenses:[
      {label:'Country ranking',badge:'GEOGRAPHY LENS',headline:'The United States leads the visible country chart.',summary:'The dashboard lists 530 unique countries and ranks the United States first; it does not provide a clean, verified count in this portfolio panel.',metrics:[['530','Unique countries'],['United States','Top visible rank'],['Country','Filter']],takeaway:'Compare country selections with the same date and content-type filters.'},
      {label:'Maturity and ratings',badge:'CONTENT LENS',headline:'The dashboard compares catalog maturity and rating groups.',summary:'Rating, maturity-group, and country visuals allow the catalog to be examined by content classification.',metrics:[['Rating','Breakdown'],['Maturity','Group view'],['Type','Movie / show']],takeaway:'Use these dimensions together to understand how content mix varies by market.'}
    ]},
    {id:'netflix-growth',name:'Catalog growth by year',caption:'Yearly growth chart, date filter, and content-type filter.',questions:[['What does the yearly chart help examine?','How the catalog grows over time and whether additions vary by content type.'],['How can a period be compared fairly?','Use the Date and Type filters to compare the same years and format.']],lenses:[
      {label:'Growth pattern',badge:'TIME LENS',headline:'Catalog growth rises sharply in later years.',summary:'The chart shows a stronger increase in the later portion of its timeline. Exact annual figures are not quoted here beyond the visible labels.',metrics:[['Yearly','Growth view'],['Date','Filter'],['Type','Filter']],takeaway:'Use consistent year ranges and separate movies from shows before interpreting the growth pattern.'},
      {label:'Compare formats over time',badge:'FORMAT + TIME',headline:'Date and type filters can separate catalog growth by format.',summary:'The dashboard includes both a yearly growth visual and a Movies / TV Shows split, with Date and Type filters.',metrics:[['Movies','Format'],['TV shows','Format'],['Year','Time dimension']],takeaway:'Compare each format over the same time window to avoid conflating catalog size with growth.'}
    ]}
  ]},
  {id:'credit',name:'Credit card transaction report',image:'credit-card-dashboard.png',alt:'Credit card transaction Power BI dashboard view',visuals:[
    {id:'credit-category',name:'Revenue by card category',caption:'Card-category revenue chart from the transaction report.',questions:[['Which card category contributes the most revenue in the dashboard?','Blue leads at about 46M, followed by Silver at 6M, Gold at 2M, and Platinum at 1M.'],['How can the category mix be compared over time?','Use the date and quarter slicers, then compare the category chart for each selection.']],lenses:[
      {label:'Category contribution',badge:'CARD LENS',headline:'Blue cards account for the largest displayed revenue.',summary:'The category chart labels Blue at about 46M, ahead of Silver, Gold, and Platinum.',metrics:[['46M','Blue'],['6M','Silver'],['2M','Gold'],['1M','Platinum']],takeaway:'The dashboard shows a concentrated category mix. Confirm against the selected date and quarter before applying it to other periods.'},
      {label:'Revenue context',badge:'KPI LENS',headline:'The report combines revenue with customer and transaction scale.',summary:'The headline cards show 55.32M revenue, 45M transactions, and 10K customers.',metrics:[['55.32M','Revenue'],['45M','Transactions'],['10K','Customers'],['7.84M','Interest earned']],takeaway:'Use quarter and date filters to see whether revenue mix and transaction activity move together.'}
    ]},
    {id:'credit-expense',name:'Revenue by expense type',caption:'Expense-type revenue chart and quarterly slicers.',questions:[['Which expense type has the highest displayed revenue?','Bills lead at 14M, followed by Entertainment at 10M.'],['How can spending mix be compared across periods?','Use the Quarter and Date slicers, then compare the same expense categories.']],lenses:[
      {label:'Expense ranking',badge:'SPENDING LENS',headline:'Bills lead the visible expense-type chart.',summary:'Bills are labeled 14M, Entertainment 10M, Fuel 9M, and Grocery 9M.',metrics:[['14M','Bills'],['10M','Entertainment'],['9M','Fuel'],['9M','Grocery']],takeaway:'Use the quarter filter to check whether the expense ranking changes between periods.'},
      {label:'Education breakdown',badge:'CUSTOMER LENS',headline:'Graduate is the largest shown education-level group.',summary:'The education-level chart labels Graduate at 22M and High School at 11M.',metrics:[['22M','Graduate'],['11M','High School'],['8M','Unknown'],['3M','Post-graduate']],takeaway:'This is a descriptive breakdown from the dashboard; it does not establish why groups spend differently.'}
    ]}
  ]},
  {id:'sql',name:'SQL data insights',image:'sql-1.png',alt:'SQL practice project view',visuals:[...sqlVisuals,
    {id:'sql-null',name:'NULL handling in student data',image:'sql-2.png',caption:'The student records include missing Email and Marks values.',questions:[['How can NULL handling change a conclusion?','Run the same analysis with missing values handled in different ways and compare the resulting counts or aggregates. The project note confirms that the conclusion can change.'],['How can the SQL result be made easier to trust?','Report the number of missing rows, state the treatment, and compare row counts before and after cleaning.']],lenses:[
      {label:'Missing-value impact',badge:'DATA QUALITY',headline:'NULL treatment is part of the analytical decision.',summary:'The project takeaway is that handling NULLs in the student dataset can change the conclusion. No row counts or measured effect were provided.',metrics:[['NULLs','Inspect'],['Row count','Compare'],['Conclusion','Re-check']],takeaway:'Document the chosen treatment and show how the conclusion changes across reasonable alternatives.'},
      {label:'Validation workflow',badge:'QUERY CHECK',headline:'Validate the records and logic before sharing the finding.',summary:'Check missingness, compare included and excluded rows, and confirm that the query matches the intended question.',metrics:[['1','Count missing rows'],['2','Compare results'],['3','Document method']],takeaway:'This project is a practice analysis; keep the takeaway tied to the dataset rather than extending it to other populations.'}
    ]}
  ]}
];

const salesProject=insightCatalog.find(project=>project.id==='sales');
salesProject.visuals.push({
  id:'sales-category',name:'Category demand',
  caption:'Category demand chart in the Sales dashboard.',
  questions:viewerQuestions['sales-category'],
  lenses:[{label:'Category demand',badge:'CATEGORY MIX',
    headline:'Office Supplies has the highest displayed demand.',
    summary:'Office Supplies is about 14.3K, compared with 5.9K for Technology and 5.1K for Furniture.',
    metrics:[['14.3K','Office Supplies'],['5.9K','Technology'],['5.1K','Furniture']],
    takeaway:'Technology and Furniture together total about 11.0K, below Office Supplies.'}]
});
insightCatalog.forEach(project=>project.visuals.forEach(visual=>{
  if(viewerQuestions[visual.id]) visual.questions=viewerQuestions[visual.id];
}));

const projectSelect=document.getElementById('studioProject');
const insightRoot=document.getElementById('studioAllInsights');
function makeElement(tag,cls,text){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text!==undefined)el.textContent=text;
  return el;
}

function setProject(projectId,visualId){
  const project=insightCatalog.find(p=>p.id===projectId)||insightCatalog[0];
  projectSelect.value=project.id;
  const overview=dashboardOverviews[project.id];
  insightRoot.replaceChildren();
  if(project.image){
    const img=makeElement('img','studio-full-image');
    img.src=project.image;img.alt=project.name+' overview';img.loading='lazy';
    const link=makeElement('a','studio-image-link');
    link.href=project.image;link.target='_blank';link.rel='noopener';
    link.setAttribute('aria-label','Open '+project.name+' image in a new tab');
    link.append(img);insightRoot.append(link);
  }
  const card=makeElement('article','studio-full-visual studio-overview');
  card.append(makeElement('h4','','Dashboard overview'),makeElement('h4','',overview.headline),makeElement('p','',overview.summary));
  const metrics=makeElement('div','studio-metrics');
  overview.metrics.forEach(([value,label])=>{
    const metric=makeElement('div','studio-metric');
    metric.append(makeElement('b','',value),makeElement('span','',label));metrics.append(metric);
  });
  card.append(metrics,makeElement('div','studio-questions-heading','TWO VIEWER QUESTIONS'));
  const questions=makeElement('div','studio-questions');
  overview.questions.forEach(([question,answer],i)=>{
    const item=makeElement('article','studio-question');
    const body=makeElement('div');
    body.append(makeElement('h5','',question),makeElement('p','',answer));
    item.append(makeElement('span','studio-question-number','0'+(i+1)),body);questions.append(item);
  });
  card.append(questions);insightRoot.append(card);
  document.dispatchEvent(new CustomEvent('studio:dashboard',{detail:{projectId:project.id}}));
}
insightCatalog.forEach(project=>{
  const option=makeElement('option','',project.name);option.value=project.id;projectSelect.append(option);
});
projectSelect.addEventListener('change',()=>setProject(projectSelect.value));
setProject('sales');
document.querySelectorAll('[data-select-project]').forEach(link=>{
  link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    setProject(link.dataset.selectProject,link.dataset.selectVisual);
  });
});












