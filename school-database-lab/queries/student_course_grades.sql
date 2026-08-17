SELECT
    s.full_name AS student_name,
    c.title AS course_title,
    e.grade
FROM enrollments AS e
JOIN students AS s ON e.student_id = s.student_id
JOIN courses AS c ON e.course_id = c.course_id
ORDER BY s.full_name ASC, c.title ASC;
