const dashboardHotspots = (() => {
  const v=(x,y,name,headline,summary,metrics,takeaway)=>({
    x,y,name,headline,summary,metrics,takeaway,
    questions:[
      ['What does this visual show?',summary],
      ['Which figures support this finding?',metrics.map(([value,label])=>label+': '+value).join(' · ')+'.']
    ]
  });
  const ref=(x,y,id)=>({x,y,id});
  return {
    sales:[
      ref(28,43,'sales-trend'),
      v(56,43,'Monthly sales vs profit','Sales and profit follow different scales.','The monthly comparison plots revenue above profit across January–June 2015.',[['1.92M','Total sales'],['224.08K','Total profit']],'Read both series before interpreting a sales increase as a profit increase.'),
      ref(85,34,'sales-state'),ref(38,76,'sales-category'),ref(75,82,'sales-segment')
    ],
    dmart:[
      v(29,31,'Top cities','New York City leads the city chart.','New York City has the tallest bar, followed by Los Angeles.',[['15','Cities ranked']],'The ranking is by sales, not profit.'),
      v(62,31,'Top products','Canon imageCLASS 2200 Advanced Copier leads.','The copier has the longest sales bar in the top-ten products chart.',[['10','Products ranked']],'The product ranking shows sales contribution.'),
      ref(23,82,'dmart-segment'),
      v(42,82,'Sales vs profit by year','2017 has the highest displayed sales.','Sales rise from about 484.25K in 2014 to 733.22K in 2017, after dipping to 470.53K in 2015.',[['484.25K','2014'],['470.53K','2015'],['733.22K','2017']],'The first-to-last increase is about 248.97K.'),
      ref(65,80,'dmart-loss')
    ],
    covid:[
      ref(25,44,'covid-region'),
      v(56,44,'Death rate / cases rate','The gauge displays 23.42%.','The gauge is labeled Death rate / Cases rate and reads 23.42%.',[['23.42%','Gauge value']],'Verify the calculation and denominator before interpreting this as a death rate.'),
      v(84,44,'Death ratio','The largest death-ratio slice is about 40.07%.','The pie displays slices of about 40.07%, 28.36% and 9.98% among others.',[['40.07%','Largest slice'],['28.36%','Second largest slice']],'The ratio compares the categories shown in the report.'),
      v(30,80,'Yearly trends','The trend combines cases, deaths and recovered totals.','The area chart plots three series by year: total cases, total deaths and total recovered.',[['3','Plotted measures']],'The chart shows aggregate trends; check the source period before comparing rates.'),
      v(72,80,'State map','Wyoming is the most prominent map marker.','The map uses circles across the US; Wyoming has the largest visible circle.',[['US','Map extent']],'Circle size varies across states. Confirm the map measure before interpreting magnitude.')
    ],
    ipl:[
      ref(30,78,'ipl-toss'),
      v(78,35,'Type of match win','Wicket wins narrowly lead run wins.','The chart shows 36 wins by wickets and 35 by runs.',[['36','Wickets'],['35','Runs']],'The difference is one match.'),
      v(72,78,'Matches at venue','The venue chart compares match counts.','MA Chidambaram Stadium has the longest displayed stacked bar.',[['Venue','Match count view']],'The chart compares venues across the displayed result categories.')
    ],
    netflix:[
      v(25,47,'Content by country','The United States leads the content chart.','The United States has the tallest bar, followed by India.',[['United States','Leading bar'],['India','Second bar']],'The chart labels use a scale that should be verified against the source data.'),
      v(56,47,'Rating mix','The largest rating slice is 34.16%.','The rating pie displays 34.16% for its largest slice and 27.81% for the next.',[['34.16%','Largest slice'],['27.81%','Second largest']],'The displayed chart does not provide a clear rating label for every slice.'),
      v(84,47,'Top countries by rating','The United States leads the chart.','The chart shows 1,906 for the United States and 697 for India.',[['1,906','United States'],['697','India']],'The displayed count difference is 1,209.'),
      v(14,82,'Maturity groups','The largest maturity slice is 45.4%.','The maturity chart displays 45.4%, 40.93%, 9.7% and 3.97%.',[['45.4%','Largest slice'],['40.93%','Second largest']],'The group labels need the source data for precise attribution.'),
      ref(42,82,'netflix-format'),ref(80,81,'netflix-growth')
    ],
    credit:[
      v(42,55,'Card ratio','Blue dominates the displayed card ratio.','The ratio chart labels the largest slice 9.21K (91.16%).',[['9.21K','Largest slice'],['91.16%','Share']],'This ratio is distinct from revenue by card category.'),
      v(20,55,'Card category table','Blue leads the transaction amount table.','The table shows Blue with the largest total transaction amount, followed by Silver, Gold and Platinum.',[['Blue','Largest category']],'The table and revenue chart use different measures.'),
      v(81,55,'Daily transaction volume','Blue dominates the daily volume series.','The daily volume chart shows the Blue series above the other card categories across the visible days.',[['Blue','Largest series']],'The plot shows day-level variation.'),
      v(18,80,'Quarterly revenue','Quarterly revenue is compared with volume.','The combo chart shows revenue columns and transaction-volume line for Q1 through Q4.',[['4','Quarters']],'Use both series to compare revenue and activity by quarter.'),
      v(42,80,'Revenue by card category','Blue leads at about 46M.','Blue is about 46M, Silver 6M, Gold 2M and Platinum 1M.',[['46M','Blue'],['6M','Silver'],['2M','Gold'],['1M','Platinum']],'The rounded category values show a concentrated revenue mix.'),
      ref(65,79,'credit-expense'),
      v(86,79,'Revenue by education','Graduate leads at 22M.','The education chart shows Graduate at 22M and High School at 11M.',[['22M','Graduate'],['11M','High School']],'The displayed Graduate value is twice the High School value.')
    ]
  };
})();

