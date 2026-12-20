const insightCuration = {
  visuals: {
    sales:['sales-segment','sales-trend','sales-state','sales-category'],
    dmart:['dmart-segment','dmart-loss','dmart-rank'],
    covid:['covid-overview','covid-region'],
    calculator:['calculator-interface'],
    ipl:['ipl-toss','ipl-leaders'],
    netflix:['netflix-format','netflix-country','netflix-growth'],
    credit:['credit-category','credit-expense'],
    sql:['sql-schema','sql-insert','sql-load','sql-filters','sql-in','sql-aggregate','sql-case','sql-null']
  },
  aliases: {
    'calculator-history':'calculator-interface',
    'sql-structure':'sql-schema',
    'sql-grouping':'sql-aggregate'
  },
  details: {
    'sales-trend':{
      headline:'April leads the visible six-month sales trend.',
      summary:'April reaches about 389.83K, followed by June at about 355.37K. Sales fall in May before recovering in June.',
      metrics:[['389.83K','April sales'],['355.37K','June sales']],
      takeaway:'June remains about 34.46K below April.'
    },
    'sales-state':{
      headline:'California has the tallest sales bar in the state ranking.',
      summary:'California leads the displayed sales bars. New York also has a taller sales bar than Texas in the same visual.',
      metrics:[['15','States in ranking']],
      takeaway:'The chart displays both sales and profit; the ranking alone does not explain differences.'
    },
    'dmart-segment':{
      headline:'Consumer accounts for half of the displayed sales mix.',
      summary:'Consumer leads at 50%, followed by Corporate at 31% and Home Office at 19%. Overall sales are ₹22.97L and profit is ₹2.86L.',
      metrics:[['50%','Consumer'],['31%','Corporate'],['19%','Home Office']],
      takeaway:'Consumer’s share is 19 percentage points above Corporate.'
    },
    'dmart-loss':{
      headline:'The largest displayed loss is about 25.73K.',
      summary:'The two largest negative-profit bars are approximately −25.73K and −16.97K.',
      metrics:[['−25.73K','Largest loss'],['−16.97K','Next largest loss']],
      takeaway:'The largest loss exceeds the next by about 8.76K in magnitude.'
    },
    'dmart-rank':{
      headline:'New York City leads the city sales chart.',
      summary:'Los Angeles follows New York City. The leading product bar is Canon imageCLASS 2200 Advanced Copier.',
      metrics:[['15','Cities ranked'],['10','Products ranked']],
      takeaway:'The city and product charts rank sales; they do not establish profitability.'
    },
    'covid-region':{
      headline:'Wyoming has the tallest displayed cases bar.',
      summary:'California follows Wyoming in the chart. The yearly trend plots cases, deaths, and recovered totals alongside a state map.',
      metrics:[['Top 10','States in chart']],
      takeaway:'These are report values. The source period and aggregation need verification before interpreting them as population totals.'
    },
    'calculator-interface':{
      headline:'The calculator combines arithmetic input with a visible history.',
      summary:'The keypad includes addition, subtraction, multiplication, division and percentage controls. The history shows 2 + 5 = 7 and the latest −91 ÷ 3 result.',
      metrics:[['7','Earlier addition'],['−30.333…','Latest result']],
      takeaway:'The history lets users review prior calculations alongside the keypad.'
    },
    'ipl-toss':{
      headline:'Fielding was the more frequent toss choice in the 2024 view.',
      summary:'Field is shown 52 times (73.24%), versus 19 for bat (26.76%). Match wins are much closer, with 36 by wickets and 35 by runs.',
      metrics:[['52','Field'],['19','Bat'],['36','Wicket wins'],['35','Run wins']],
      takeaway:'Toss choice and match outcome are separate measures; these totals do not establish a causal relationship.'
    },
    'ipl-leaders':{
      headline:'Kolkata Knight Riders is the displayed 2024 champion.',
      summary:'V Kohli is shown for Orange Cap, HV Patel for Purple Cap, Abhishek Sharma for most sixes and TM Head for most fours.',
      metrics:[['KKR','Title winner'],['V Kohli','Orange Cap'],['HV Patel','Purple Cap']],
      takeaway:'The batter panel is set to All, so its totals should not be attributed to one player.'
    },
    'netflix-format':{
      headline:'Movies account for roughly two thirds of the displayed mix.',
      summary:'Movies are 67.47% and TV shows 32.53%. The displayed counts, 3,937 and 1,898, sum to 5,835 against a title total of 5,838.',
      metrics:[['67.47%','Movies'],['32.53%','TV shows'],['3','Count gap']],
      takeaway:'Reconcile the three-title difference before relying on the overall count.'
    },
    'netflix-country':{
      headline:'The United States leads the country ranking.',
      summary:'The Top Countries by Rating chart shows 1,906 for the United States and 697 for India, a difference of 1,209.',
      metrics:[['1,906','United States'],['697','India'],['427','Unknown']],
      takeaway:'The Unknown category is substantial and should be retained when interpreting the ranking.'
    },
    'netflix-growth':{
      headline:'The growth line rises sharply in the later years.',
      summary:'The chart moves from 412 in 2016 to 1,183 in 2017, then 1,629 and 1,843 in the final two years.',
      metrics:[['412','2016'],['1,183','2017'],['1,843','Final year']],
      takeaway:'The largest increase among these adjacent years is 771 from 2016 to 2017.'
    },
    'credit-category':{
      headline:'Blue leads the displayed card-category revenue.',
      summary:'Blue is about 46M, followed by Silver at 6M, Gold at 2M and Platinum at 1M. Total revenue is shown as 55.32M.',
      metrics:[['46M','Blue'],['6M','Silver'],['55.32M','Total revenue']],
      takeaway:'Category values are rounded in the chart.'
    },
    'credit-expense':{
      headline:'Bills leads the expense-type revenue chart.',
      summary:'Bills is 14M, Entertainment 10M, and Fuel and Grocery each 9M. The separate education chart shows Graduate at 22M and High School at 11M.',
      metrics:[['14M','Bills'],['10M','Entertainment'],['22M','Graduate']],
      takeaway:'Expense type and education are different breakdowns of revenue.'
    },
    'sql-null':{
      headline:'Two sample records have missing marks.',
      summary:'Riya and Sameer have NULL marks. Kabir and Manish have NULL email values in the sample insert.',
      metrics:[['2','Missing marks'],['2','Missing emails']],
      takeaway:'NULL is a missing value. Replacing it with zero changes the meaning of an average.'
    }
  }
};

const dashboardOverviews = {
 sales:{headline:'Corporate leads the sales segment mix.',summary:'The dashboard reports 1.92M in sales and 224.08K in profit. Corporate accounts for 33.37% of the displayed segment mix, and April has the highest monthly sales bar.',metrics:[['1.92M','Sales'],['224.08K','Profit'],['25K','Orders'],['1,952','Customers']],questions:[['Which segment leads?','Corporate leads at 33.37%, followed by Home Office at 24.82%.'],['When are sales highest?','April leads at about 389.83K, ahead of June at about 355.37K.']]},
 dmart:{headline:'Consumer accounts for half of sales.',summary:'The dashboard shows ₹22.97L in sales and ₹2.86L in profit. Consumer leads the segment mix, while the state chart also shows individual losses.',metrics:[['₹22.97L','Sales'],['₹2.86L','Profit'],['37,873','Quantity']],questions:[['Which segment leads?','Consumer represents 50%, compared with Corporate at 31% and Home Office at 19%.'],['Which year leads sales?','2017 has the highest displayed sales at about 733.22K.']]},
 covid:{headline:'The report combines cases, recovery and vaccination.',summary:'The displayed totals are 181M cases, 139M recovered and 81.65M vaccinated, with a reported recovery rate of 76.58%. The source period and aggregation need verification.',metrics:[['181M','Cases'],['139M','Recovered'],['81.65M','Vaccinated'],['76.58%','Recovery rate']],questions:[['What recovery rate is shown?','The report displays 76.58%.'],['Which state has the tallest cases bar?','Wyoming leads the displayed chart, followed by California.']]},
 ipl:{headline:'Kolkata Knight Riders leads the 2024 season view.',summary:'The dashboard names KKR as champion and V Kohli as Orange Cap winner. Fielding was the more frequent toss choice, while wins by wickets and runs were nearly even.',metrics:[['KKR','Title winner'],['V Kohli','Orange Cap'],['52','Field toss choices'],['36','Wicket wins']],questions:[['Which toss choice was more frequent?','Field was shown 52 times versus 19 for bat.'],['How close were the win types?','Wickets won 36 times and runs 35 times.']]},
 netflix:{headline:'Movies make up about two thirds of the catalog mix.',summary:'Movies account for 67.47% and TV shows for 32.53% of the displayed format mix. The format counts total 5,835, three below the title card of 5,838.',metrics:[['5,838','Title card'],['3,937','Movies'],['1,898','Shows'],['67.47%','Movie share']],questions:[['Which format leads?','Movies lead at 67.47% of the displayed mix.'],['Do the counts reconcile?','The format counts sum to 5,835, three below the total card.']]},
 credit:{headline:'Blue cards dominate displayed category revenue.',summary:'The report shows 55.32M revenue, 45M transactions and 10K customers. Blue leads category revenue at about 46M, and Bills leads expense types at 14M.',metrics:[['55.32M','Revenue'],['45M','Transactions'],['10K','Customers'],['7.84M','Interest earned']],questions:[['Which card category leads?','Blue leads at about 46M, followed by Silver at 6M.'],['Which expense type leads?','Bills is shown at 14M, followed by Entertainment at 10M.']]},
 calculator:{headline:'The Python app combines a keypad and calculation history.',summary:'The GUI supports arithmetic and percentage operations, with recent results shown beside the calculator.',metrics:[['GUI','Interface'],['History','Recent results']],questions:[['What does the history show?','It records earlier calculations, including 2 + 5 = 7.'],['Which operations are available?','Addition, subtraction, multiplication, division and percentage.']]},
 sql:{headline:'The Students table supports filtering and grouped analysis.',summary:'The sample contains 20 records across a 14-column schema. Queries explore marks, departments, missing values, grouped aggregates and CASE labels.',metrics:[['20','Records'],['14','Columns'],['8','Department groups']],questions:[['How many marks exceed 75?','The query returns 10 rows.'],['How many records have missing marks?','Two sample records have NULL marks.']]}
};
