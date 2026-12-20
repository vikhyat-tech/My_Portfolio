const sqlVisuals = [
  {
    id:'sql-schema', file:1, name:'Database and table setup',
    caption:'MariaDB setup beside the Students worksheet and its column definitions.',
    headline:'The Students schema establishes the analysis structure.',
    summary:'The worksheet defines 14 columns, including StudentID, Department, Marks, FeesPaid, and Status. The terminal shows database and table setup in progress.',
    metrics:[['14','Columns'],['StudentID','Primary key'],['MariaDB','Database engine']],
    takeaway:'Check the table definition with DESCRIBE before inserting records.',
    questions:[['Why use a primary key?','StudentID uniquely identifies each student record.'],['Which fields may contain missing values?','The worksheet explicitly allows NULL values for Email and Marks.']]
  },
  {
    id:'sql-insert', file:2, name:'Preparing student records',
    caption:'An INSERT statement with sample student rows and a column-name error during setup.',
    headline:'Column names must match the table definition.',
    summary:'The terminal shows a multi-row INSERT and an unknown-column error. The next commands rename a column before another insert attempt.',
    metrics:[['20','Sample records'],['NULL','Missing values included'],['INSERT','Data operation']],
    takeaway:'Compare the INSERT column list with DESCRIBE output before loading the data.',
    questions:[['What caused the unknown-column error?','The INSERT referenced a column name that did not match the existing table definition.'],['How can the mismatch be checked?','Inspect the schema with DESCRIBE Students and use its actual column names.']]
  },
  {
    id:'sql-load', file:4, name:'Loading the Students table',
    caption:'The table definition and a successful multi-row insert are shown in MariaDB.',
    headline:'The sample load contains 20 student records.',
    summary:'The terminal reports 20 rows affected with no duplicates or warnings. The worksheet calls for multiple departments and cities, plus missing emails and marks.',
    metrics:[['20','Rows inserted'],['0','Duplicates reported'],['0','Warnings reported']],
    takeaway:'Validate row count and missing values after the insert.',
    questions:[['How many records were inserted?','MariaDB reports 20 rows affected.'],['Why include NULL values?','They allow missing-data queries and aggregate behavior to be tested.']]
  },
  {
    id:'sql-structure', file:5, name:'Schema validation and insert review',
    caption:'DESCRIBE output shows the Students columns above the sample insert statement.',
    headline:'Schema inspection helps diagnose insert errors.',
    summary:'The terminal displays the 14-field structure, including data types and the StudentID primary key, followed by the sample INSERT statement.',
    metrics:[['14','Fields'],['DECIMAL','Marks and fees'],['DATE','Date fields']],
    takeaway:'Match values to column types and check the order of the INSERT column list.',
    questions:[['What does DESCRIBE show?','It lists field names, types, nullability, keys, and defaults.'],['Why use DECIMAL for marks and fees?','It stores fixed-point values with the declared precision and scale.']]
  },
  {
    id:'sql-filters', file:7, name:'Filtering marks and departments',
    caption:'WHERE, BETWEEN, and department filters applied to the student records.',
    headline:'Different predicates produce different result sets.',
    summary:'The visible queries return 10 rows for Marks > 75, 13 for Marks BETWEEN 60 AND 85, and 5 for Computer Science.',
    metrics:[['10','Marks > 75'],['13','Marks 60–85'],['5','Computer Science']],
    takeaway:'BETWEEN includes both endpoints. Comparisons with NULL do not evaluate as true.',
    questions:[['Does BETWEEN include 60 and 85?','Yes. Both boundaries are included.'],['Why are missing marks excluded?','A comparison with NULL evaluates to unknown, so WHERE does not retain the row.']]
  },
  {
    id:'sql-in', file:8, name:'Filtering by department and city',
    caption:'An IN query for three departments and a city exclusion query are visible.',
    headline:'IN and inequality express different filters.',
    summary:'The department IN query returns 10 rows. The corrected city inequality query excludes Kanpur and returns 17 rows.',
    metrics:[['10','Department matches'],['17','Outside Kanpur'],['IN','Membership test']],
    takeaway:'Use IN for a list of values and <> or != for a simple inequality.',
    questions:[['How do you filter several departments?','Use Department IN with the desired department names.'],['How do you exclude Kanpur?','Use City <> \'Kanpur\' or City != \'Kanpur\' in the WHERE clause.']]
  },
  {
    id:'sql-aggregate', file:10, name:'Course and department aggregates',
    caption:'Course-level minimum and maximum marks and the start of a department fee total query.',
    headline:'GROUP BY summarizes records at the course level.',
    summary:'The corrected course query displays minimum and maximum marks for each course. The terminal also begins a SUM(FeesPaid) query grouped by department.',
    metrics:[['14','Course groups shown'],['MIN / MAX','Marks range'],['SUM','Fees by department']],
    takeaway:'Select grouped columns and aggregate expressions. Avoid selecting an arbitrary student name in a course-level result.',
    questions:[['Why omit FirstName from a course summary?','It is not a grouping column or an aggregate, so it does not represent the whole course.'],['How does MIN treat NULL marks?','MIN ignores NULL values and returns NULL if no non-NULL values exist in the group.']]
  },
  {
    id:'sql-grouping', file:11, name:'Reviewing grouped results',
    caption:'Student status output and course-level MIN and MAX marks appear in the terminal.',
    headline:'A grouped result should describe each group consistently.',
    summary:'The project visual shows status output and two versions of a course aggregation. The second version selects only Course, MIN(Marks), and MAX(Marks).',
    metrics:[['20','Status rows'],['14','Course groups'],['GROUP BY','Aggregation']],
    takeaway:'The displayed results include zero for some missing marks. Review the query and source values before interpreting zero as a score.',
    questions:[['Which columns belong in the course summary?','Course plus the minimum and maximum marks for that course.'],['How is a missing score different from zero?','NULL means no recorded value. Zero is a recorded numeric value and can change aggregates.']]
  },
  {
    id:'sql-case', file:12, name:'Department performance labels',
    caption:'A CASE expression labels department averages in the visible result.',
    headline:'A department report can label averages against a threshold.',
    summary:'The terminal shows eight department groups labeled against an average-marks threshold of 70. The worksheet asks for department, student count, average marks, and a performance label.',
    metrics:[['8','Departments shown'],['70','Label threshold'],['CASE','Conditional label']],
    takeaway:'For a reliable report, group by Department and include COUNT(*) and AVG(Marks). Omit individual student identifiers from grouped results.',
    questions:[['How should the performance label be computed?','Use CASE WHEN AVG(Marks) >= 70 THEN \'High Performing\' ELSE \'Needs Attention\' END.'],['What happens when marks are missing?','AVG ignores NULL marks. Report the number of evaluated students alongside the total when useful.']]
  }
].map(item => ({
  ...item,
  image:'sql-' + item.file + '.png',
  lenses:[{label:'Visual insight',badge:'SQL PRACTICE',headline:item.headline,
    summary:item.summary,metrics:item.metrics,takeaway:item.takeaway}]
}));

