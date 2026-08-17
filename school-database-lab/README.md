# School Database Lab

## Objective

Create a normalized PostgreSQL school database, populate it with realistic sample data, and run SQL queries to analyze student performance.

## Repository Structure

- schema/school_schema.sql — creates the database tables
- data/seed_data.sql — inserts departments, courses, students, and enrollments
- queries/student_course_grades.sql — lists each student’s course grades using joins
- queries/course_average_grades.sql — calculates course averages and enrollment counts
- queries/student_rankings.sql — ranks students within each course using window functions
- docs/database_design.md — explains the normalization strategy
- docs/query_results.md — shows example result sets
- docs/reflection.md — summarizes lessons learned

## Running the SQL Files

1. Create a PostgreSQL database named bootcamp.
2. Run the schema script:
   psql -U <username> -d bootcamp -f schema/school_schema.sql
3. Run the seed data script:
   psql -U <username> -d bootcamp -f data/seed_data.sql
4. Run the query files:
   psql -U <username> -d bootcamp -f queries/student_course_grades.sql
   psql -U <username> -d bootcamp -f queries/course_average_grades.sql
   psql -U <username> -d bootcamp -f queries/student_rankings.sql
