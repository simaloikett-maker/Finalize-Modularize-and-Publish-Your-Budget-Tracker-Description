# Reflection

This assignment helped me understand how a relational database is organized around meaningful entities rather than duplicated data. Normalization is important because it reduces redundancy and makes updates easier to manage. By splitting data into departments, courses, students, and enrollments, the design avoids repeating department names for every course and avoids storing student-course relationships in an inconsistent way.

JOINs were especially useful because they let the database combine information from multiple tables into a single result set. In this project, joins connected students to their enrollments and then to the related courses, which made it easy to view grades in a human-readable format. GROUP BY and window functions serve similar but distinct purposes. GROUP BY collapses rows into summary values, such as average grades per course, while window functions preserve the detail of each row and assign rankings within a partition.

The most challenging part of the assignment was writing the ranking query because the window function needed to be applied correctly within each course. Understanding how PARTITION BY and ORDER BY work together was essential for producing the correct ranking sequence. Overall, the exercise showed how SQL can move from simple data storage to useful analysis through careful schema design and query construction.
