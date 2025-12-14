-- 202245027_schema.sql
CREATE DATABASE portfolio_db;
USE portfolio_db;

CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    site_url VARCHAR(255),
    image_path VARCHAR(255)
);

CREATE TABLE guestbook (
    id INT AUTO_INCREMENT PRIMARY KEY,
    writer_name VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 더미 데이터 입력 (테스트용)
INSERT INTO projects (title, description, site_url) VALUES ('첫번째 프로젝트', 'Node.js 과제입니다.', 'http://github.com/myrepo');