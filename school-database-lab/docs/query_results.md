# Query Results

## Student Enrollment Query

The query joins students to enrollments and courses to display each student’s course grades.

Example output:

| student_name | course_title | grade |
|---|---|---:|
| Kofi Mensah | Algorithms | 91.00 |
| Kofi Mensah | Calculus | 78.00 |
| Kofi Mensah | Database Systems | 88.00 |
| Nia Kamau | Algorithms | 76.00 |
| Nia Kamau | Calculus | 95.00 |
| Nia Kamau | Database Systems | 84.00 |
| Tariq Diallo | Algorithms | 85.00 |
| Tariq Diallo | Calculus | 82.00 |
| Tariq Diallo | Database Systems | 90.00 |

## Average Grades Query

This query groups enrollments by course and calculates the average grade with the number of students enrolled.

Example output:

| course_title | average_grade | number_of_enrolled_students |
|---|---:|---:|
| Database Systems | 87.33 | 3 |
| Algorithms | 84.00 | 3 |
| Calculus | 85.00 | 3 |

## Student Ranking Query

This query ranks each student’s grade within their course using the RANK window function.

Example output:

| student_name | course_title | grade | rank_within_course |
|---|---|---:|---:|
| Kofi Mensah | Algorithms | 91.00 | 1 |
| Tariq Diallo | Algorithms | 85.00 | 2 |
| Nia Kamau | Algorithms | 76.00 | 3 |
| Nia Kamau | Calculus | 95.00 | 1 |
| Tariq Diallo | Calculus | 82.00 | 2 |
| Kofi Mensah | Calculus | 78.00 | 3 |
| Tariq Diallo | Database Systems | 90.00 | 1 |
| Kofi Mensah | Database Systems | 88.00 | 2 |
| Nia Kamau | Database Systems | 84.00 | 3 |
