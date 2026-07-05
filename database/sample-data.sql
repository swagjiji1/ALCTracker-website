USE lost_found_db;

INSERT INTO users (full_name, email, password_hash, role, student_id, is_active) VALUES
('Alice Santos', 'alice@student.edu', '$2b$10$examplehash1', 'student', '20230001', TRUE),
('Bob Cruz', 'bob@admin.edu', '$2b$10$examplehash2', 'administrator', 'ADMIN01', TRUE),
('Carla Reyes', 'carla@student.edu', '$2b$10$examplehash3', 'student', '20230002', TRUE);

INSERT INTO lost_items (user_id, item_name, description, category, date_lost, location, image_path, status) VALUES
(1, 'Black Wallet', 'Leather wallet with student ID card', 'Personal', '2026-06-20', 'Library', 'uploads/lost-wallet.jpg', 'pending'),
(3, 'Blue Backpack', 'Large backpack with laptop sleeve', 'Bag', '2026-06-22', 'Cafeteria', 'uploads/lost-backpack.jpg', 'pending');

INSERT INTO found_items (user_id, item_name, description, category, date_found, location, image_path, status) VALUES
(2, 'USB Flash Drive', '16GB flash drive', 'Electronics', '2026-06-21', 'Computer Lab', 'uploads/found-drive.jpg', 'available'),
(1, 'Student Notebook', 'Mathematics notebook with blue cover', 'School Supplies', '2026-06-23', 'Lecture Hall', 'uploads/found-notebook.jpg', 'available');

INSERT INTO claims (found_item_id, user_id, claim_reason, status) VALUES
(1, 1, 'This flash drive contains my project files.', 'pending');

INSERT INTO id_requests (user_id, reason, affidavit_path, receipt_path, status) VALUES
(3, 'Lost my student ID during orientation.', 'uploads/affidavit1.pdf', 'uploads/receipt1.pdf', 'pending');

INSERT INTO notifications (user_id, message, is_read) VALUES
(1, 'Your claim for the USB flash drive is under review.', FALSE),
(3, 'Your ID replacement request has been received.', FALSE);

INSERT INTO activity_logs (user_id, action, details) VALUES
(2, 'Approved Item', 'Administrator approved a found item for public listing.'),
(1, 'Reported Lost Item', 'Student reported a black wallet.');
