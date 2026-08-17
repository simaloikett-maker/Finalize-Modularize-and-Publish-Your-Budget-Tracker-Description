-- Seed data for the school database

\c bootcamp;

INSERT INTO departments (name) VALUES
('Computer Science'),
('Mathematics');

INSERT INTO courses (title, department_id, credits) VALUES
('Database Systems', 1, 3),
('Algorithms', 1, 3),
('Calculus', 2, 4);

INSERT INTO students (full_name, email) VALUES
('Kofi Mensah', 'kofi.mensah@school.edu'),
('Nia Kamau', 'nia.kamau@school.edu'),
('Tariq Diallo', 'tariq.diallo@school.edu');

INSERT INTO enrollments (student_id, course_id, grade, enrolled_on) VALUES
(1, 1, 88.00, '2026-01-15'),
(1, 2, 91.00, '2026-01-15'),
(1, 3, 78.00, '2026-01-15'),
(2, 1, 84.00, '2026-01-15'),
(2, 2, 76.00, '2026-01-15'),
(2, 3, 95.00, '2026-01-15'),
(3, 1, 90.00, '2026-01-15'),
(3, 2, 85.00, '2026-01-15'),
(3, 3, 82.00, '2026-01-15');
