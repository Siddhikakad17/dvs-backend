-- Create database
CREATE DATABASE IF NOT EXISTS dvs_website;
USE dvs_website;

-- Contacts table
CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category ENUM('press_parts', 'tubes', 'assemblies') NOT NULL,
    material VARCHAR(50),
    thickness VARCHAR(50),
    image_url VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- About table
CREATE TABLE about (
    id INT AUTO_INCREMENT PRIMARY KEY,
    section VARCHAR(50) NOT NULL,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    image_url VARCHAR(255),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Achievements table
CREATE TABLE achievements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    year INT NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(255),
    category ENUM('award', 'certification', 'csr') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leadership table
CREATE TABLE leadership (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    bio TEXT,
    image_url VARCHAR(255),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Manufacturing capabilities table
CREATE TABLE manufacturing_capabilities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category ENUM('press_shop', 'tube_mill') NOT NULL,
    machine_name VARCHAR(100) NOT NULL,
    specifications TEXT,
    capacity VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data for About
INSERT INTO about (section, title, content) VALUES
('vision', 'Our Vision', 'To be a leading manufacturer of precision components, recognized for quality and innovation.'),
('mission', 'Our Mission', 'To deliver excellence through continuous improvement and customer satisfaction.'),
('history', 'Our History', 'Founded in 2000, D.V.S. Industries has grown to become a trusted name in manufacturing.');

-- Insert sample leadership data
INSERT INTO leadership (name, position, bio) VALUES
('Mr. Sameer Vaidya', 'Managing Director', 'Over 25 years of experience in manufacturing and business leadership.'),
('Mr. Nilesh Kakad', 'Technical Director', 'Expert in precision engineering and quality management systems.');


