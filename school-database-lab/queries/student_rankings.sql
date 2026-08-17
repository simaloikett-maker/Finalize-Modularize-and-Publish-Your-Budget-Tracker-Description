SELECT
    s.full_name AS student_name,
    c.title AS course_title,
    e.grade,
    RANK() OVER (
        PARTITION BY c.course_id
        ORDER BY e.grade DESC
    ) AS rank_within_course
FROM enrollments AS e
JOIN students AS s ON e.student_id = s.student_id
JOIN courses AS c ON e.course_id = c.course_id
ORDER BY c.title ASC, rank_within_course ASC, e.grade DESC;
