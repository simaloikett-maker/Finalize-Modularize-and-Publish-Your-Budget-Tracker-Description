# Database Design

The schema is normalized by separating repeating concepts into their own tables. Departments are stored independently from courses so that course information is not duplicated across records. Students and enrollments are also modeled separately so each student can be linked to many courses without repeating personal details.

## Tables

- Departments: stores academic departments such as Computer Science and Mathematics.
- Courses: stores course titles and links each course to a department through a foreign key.
- Students: stores each student’s identifying information and contact email.
- Enrollments: links students to courses and stores the grade earned for that relationship.

## Foreign Keys

- courses.department_id references departments.department_id.
- enrollments.student_id references students.student_id.
- enrollments.course_id references courses.course_id.

These relationships ensure referential integrity and prevent orphaned records.
