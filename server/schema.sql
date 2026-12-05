CREATE DATABASE IF NOT EXISTS codomax_fullstack_students
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE codomax_fullstack_students;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  roll_number VARCHAR(30) NOT NULL UNIQUE,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL,
  department VARCHAR(100) NOT NULL,
  academic_year VARCHAR(30) NOT NULL,
  cgpa DECIMAL(4, 2) NOT NULL DEFAULT 0.00,
  status ENUM('Active', 'Graduated', 'On Leave') NOT NULL DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO students (name, roll_number, email, phone, department, academic_year, cgpa, status)
VALUES
  ('Santhosh V', '211425104077', 'santhoshv2179@gmail.com', '6380096951', 'Computer Science', '3rd Year', 7.40, 'Active'),
  ('Ananya Krishnan', '211425104012', 'ananya.k@college.edu', '9876543210', 'AI & Data Science', '3rd Year', 8.95, 'Active'),
  ('Karthik Subramanian', '211425105034', 'karthik.s@college.edu', '9123456780', 'Information Technology', '2nd Year', 8.20, 'Active')
ON DUPLICATE KEY UPDATE name = VALUES(name);
