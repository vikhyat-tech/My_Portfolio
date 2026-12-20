const viewerQuestions = {
  'sales-segment': [
    ['Which customer segment leads the displayed mix?', 'Corporate leads at 33.37% (8,431), followed by Home Office at 24.82% (6,271).'],
    ['How far apart are the largest and smallest segments?', 'Corporate is 33.37% and Consumer is 20.73%, a gap of 12.64 percentage points.']
  ],
  'sales-trend': [
    ['Which month has the highest sales in the visible period?', 'April is the peak at about 389.83K. June is the next highest at about 355.37K.'],
    ['Did sales keep rising after April?', 'No. Sales fall in May and rise again in June, which remains below the April peak.']
  ],
  'sales-state': [
    ['Which state has the tallest sales bar in the displayed ranking?', 'California has the tallest sales bar in the Top 15 States visual.'],
    ['Does New York or Texas have the higher sales bar?', 'New York has the taller sales bar. Both states are shown near the start of the ranking.']
  ],
  'sales-category': [
    ['Which category has the most demand?', 'Office Supplies leads at about 14.3K, compared with 5.9K for Technology and 5.1K for Furniture.'],
    ['How much demand do Technology and Furniture have together?', 'Their displayed values total about 11.0K, which is roughly 3.3K below Office Supplies.']
  ],
  'dmart-segment': [
    ['Which segment accounts for the largest share of sales?', 'Consumer accounts for 50%, followed by Corporate at 31% and Home Office at 19%.'],
    ['How did sales change between the first and last years shown?', 'Sales rise from about 484.25K in 2014 to 733.22K in 2017, an increase of about 248.97K.']
  ],
  'dmart-loss': [
    ['How large is the biggest displayed state loss?', 'The largest negative-profit bar is approximately −25.73K.'],
    ['How does the biggest loss compare with the next one?', 'The next bar is about −16.97K. The largest loss is approximately 8.76K greater in magnitude.']
  ],
  'dmart-rank': [
    ['Which city leads the sales chart?', 'New York City has the tallest bar in the Top 15 Cities chart, followed by Los Angeles.'],
    ['Which product leads the Top 10 Products chart?', 'Canon imageCLASS 2200 Advanced Copier has the longest sales bar, at roughly 60K.']
  ],
  'covid-overview': [
    ['What recovery rate and recovered total does the report display?', 'The report shows a 76.58% recovery rate and 139M recovered, alongside 181M cases.'],
    ['What other headline totals appear in the report?', 'This dashboard displays 43M deaths and 81.65M vaccinated. These are the report’s figures and are not independently verified population totals.']
  ],
  'covid-region': [
    ['Which state has the tallest bar in the displayed cases chart?', 'Wyoming has the tallest bar in this dashboard, followed by California.'],
    ['Which measures are shown together in the yearly trend?', 'The trend visual plots total cases, total deaths, and total recovered by year.']
  ],
  'calculator-interface': [
    ['Which operations can the viewer select in the app?', 'The keypad shows addition, subtraction, multiplication, division, percentage, and a decimal key.'],
    ['Where can the viewer see the latest result?', 'The result appears in the display above the keypad. The app shows approximately −30.3333333333.']
  ],
  'calculator-history': [
    ['What earlier addition is visible in the history?', 'The history shows 2 + 5 = 7.'],
    ['What result is shown for the calculation at the top of history?', 'The top entry shows −91 divided by 3, giving approximately −30.3333333333.']
  ],
  'ipl-toss': [
    ['Which toss decision appears more often in the 2024 view?', 'Field is shown 52 times (73.24%), compared with 19 for bat (26.76%).'],
    ['Were wins by runs or wickets more common?', 'Wins by wickets lead narrowly, 36 to 35 wins by runs, or 50.7% versus 49.3%.']
  ],
  'ipl-leaders': [
    ['Who is shown as the 2024 champion and Orange Cap winner?', 'Kolkata Knight Riders is the title winner, and V Kohli is shown for the Orange Cap.'],
    ['Who leads the sixes, fours, and wicket awards shown?', 'Abhishek Sharma is shown for most sixes, TM Head for most fours, and HV Patel for the Purple Cap.']
  ],
  'netflix-format': [
    ['Which format makes up more of the displayed catalog?', 'Movies account for 67.47% and TV shows for 32.53% in the format chart.'],
    ['Do the displayed movie and show counts add up to the title total?', 'No. 3,937 movies plus 1,898 shows equals 5,835, which is 3 below the displayed total of 5,838.']
  ],
  'netflix-country': [
    ['Which country leads the Top Countries by Rating chart?', 'The United States leads with a displayed count of 1,906, followed by India at 697.'],
    ['How far ahead is the United States of India in that chart?', 'The displayed counts differ by 1,209. The chart also includes an Unknown category at 427.']
  ],
  'netflix-growth': [
    ['Which year has the highest value on the visible growth chart?', 'The final point, 2019, is labeled 1,843. The preceding point is labeled 1,629.'],
    ['How much did the chart increase from 2016 to 2017?', 'It rises from 412 to 1,183, an increase of 771.']
  ],
  'credit-category': [
    ['Which card category has the highest displayed revenue?', 'Blue leads at about 46M, followed by Silver at 6M, Gold at 2M, and Platinum at 1M.'],
    ['What is the overall scale of the report?', 'The headline cards show 55.32M in revenue, 45M transactions, and 10K customers.']
  ],
  'credit-expense': [
    ['Which expense type contributes the most displayed revenue?', 'Bills leads at 14M, followed by Entertainment at 10M. Fuel and Grocery are both shown at 9M.'],
    ['Which education group has the largest displayed revenue?', 'Graduate is the largest at 22M, followed by High School at 11M.']
  ],
  'sql-schema': [
    ['How many columns does the Students worksheet define?', 'It defines 14 columns, including StudentID, Department, Marks, FeesPaid, and Status.'],
    ['Which field identifies each student, and which fields may be missing?', 'StudentID is the primary key. Email and Marks are explicitly allowed to be NULL.']
  ],
  'sql-insert': [
    ['What error appears during the first insert attempt?', 'The terminal reports an unknown column in INSERT INTO, referring to FirstName.'],
    ['How many sample rows are included in the INSERT?', 'The statement contains 20 student records, with some Email and Marks values set to NULL.']
  ],
  'sql-load': [
    ['How many rows were loaded successfully?', 'MariaDB reports 20 rows affected.'],
    ['Were duplicates or warnings reported for the load?', 'The result shows 20 records, 0 duplicates, and 0 warnings.']
  ],
  'sql-structure': [
    ['How many fields appear in the DESCRIBE output?', 'The terminal reports 14 rows for the table structure.'],
    ['What types are used for marks and fees?', 'Marks uses DECIMAL(5,2) and FeesPaid uses DECIMAL(10,2).']
  ],
  'sql-filters': [
    ['How many students have marks greater than 75?', 'The visible query returns 10 rows.'],
    ['How many students are in the inclusive 60–85 range?', 'The BETWEEN query returns 13 rows. The separate Computer Science query returns 5 rows.']
  ],
  'sql-in': [
    ['How many students match the three-department IN filter?', 'The query for Computer Science, Commerce, or Management returns 10 rows.'],
    ['How many students are outside Kanpur?', 'The corrected City != Kanpur query returns 17 rows.']
  ],
  'sql-aggregate': [
    ['What is the displayed marks range for B.Com?', 'The course summary shows a minimum of 76.25 and a maximum of 84.10.'],
    ['How many course groups are shown?', 'The corrected course-level result reports 14 rows.']
  ],
  'sql-grouping': [
    ['How many student status rows are shown?', 'The status query reports 20 rows. The visible entries include Active, Graduated, and Inactive.'],
    ['What marks range is shown for B.Tech CSE?', 'The corrected grouped result shows 82.50 to 89.90.']
  ],
  'sql-case': [
    ['Which departments have the highest displayed averages?', 'Science is shown at 81.10, followed by Computer Science at 80.89 and Commerce at 80.175.'],
    ['How many departments receive each label?', 'The displayed eight groups split evenly, with four High Performing and four Need Attention. Review the query’s NULL treatment before comparing averages.']
  ],
  'sql-null': [
    ['Which sample students have missing marks?', 'The inserted sample shows NULL marks for Riya and Sameer.'],
    ['Which sample students have missing email addresses?', 'The sample insert shows NULL emails for Kabir and Manish.']
  ]
};


