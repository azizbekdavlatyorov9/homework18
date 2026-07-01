CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    list_id INT REFERENCES lists(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'Pending',
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE boards (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);
 

 SELECT b.id,
       b.name,
       COUNT(t.id) AS task_count
FROM boards b
LEFT JOIN lists l ON l.board_id = b.id
LEFT JOIN tasks t ON t.list_id = l.id
WHERE b.id = $1
GROUP BY b.id;

SELECT * FROM tasks
WHERE status = 'Pending';

SELECT *
FROM tasks
WHERE title ILIKE '%test%';


SELECT
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE status = 'Pending') AS pending,
    COUNT(*) FILTER (WHERE status = 'In Progress') AS in_progress,
    COUNT(*) FILTER (WHERE status = 'Done') AS done
FROM tasks t
JOIN lists l ON l.id = t.list_id
WHERE l.board_id = $1;


SELECT
    ROUND(
        100.0 * COUNT(*) FILTER (WHERE status = 'Pending')
        / NULLIF(COUNT(*), 0), 2
    ) AS pending_percent,

    ROUND(
        100.0 * COUNT(*) FILTER (WHERE status = 'In Progress')
        / NULLIF(COUNT(*), 0), 2
    ) AS progress_percent,

    ROUND(
        100.0 * COUNT(*) FILTER (WHERE status = 'Done')
        / NULLIF(COUNT(*), 0), 2
    ) AS done_percent
FROM tasks;


CREATE OR REPLACE FUNCTION set_completed_at()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'Done' AND OLD.status <> 'Done' THEN
        NEW.completed_at = NOW();
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;


CREATE TRIGGER trg_set_completed_at
BEFORE UPDATE ON tasks
FOR EACH ROW
EXECUTE FUNCTION set_completed_at();

ALTER TABLE lists
ADD COLUMN board_id INT REFERENCES boards(id);


INSERT INTO tasks (lists_id, title, description, status)
VALUES
(1, 'Login API', 'JWT auth', 'Pending'),
(1, 'Register API', 'User register', 'Done'),
(1, 'Profile API', 'Get profile', 'In Progress');