SELECT
    c.title AS course_title,
    ROUND(AVG(e.grade)::numeric, 2) AS average_grade,
    COUNT(e.enrollment_id) AS number_of_enrolled_students
FROM courses AS c
LEFT JOIN enrollments AS e ON c.course_id = e.course_id
GROUP BY c.course_id, c.title
HAVING AVG(e.grade) >= 80
ORDER BY average_grade DESC;
