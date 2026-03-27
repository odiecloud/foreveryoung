-- Forever Young Tours Database Schema
-- Created: March 25, 2026
-- MySQL 8.0+ compatible

-- Create Database (if not exists)
CREATE DATABASE IF NOT EXISTS `fytnew` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `fytnew`;

-- Table 1: users
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `firstName` VARCHAR(100),
  `lastName` VARCHAR(100),
  `role` ENUM('admin', 'advisor', 'client') DEFAULT 'client',
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 2: regions
CREATE TABLE IF NOT EXISTS `regions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `description` LONGTEXT,
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_slug (slug),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 3: countries
CREATE TABLE IF NOT EXISTS `countries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `regionId` INT NOT NULL,
  `name` VARCHAR(100) NOT NULL UNIQUE,
  `countryCode` VARCHAR(5) NOT NULL UNIQUE,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `imageUrl` VARCHAR(500),
  `tourismDescription` LONGTEXT,
  `featured` BOOLEAN DEFAULT FALSE,
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (regionId) REFERENCES regions(id) ON DELETE CASCADE,
  INDEX idx_slug (slug),
  INDEX idx_featured (featured),
  INDEX idx_status (status),
  INDEX idx_regionId (regionId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 4: tours
CREATE TABLE IF NOT EXISTS `tours` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `countryId` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `description` LONGTEXT,
  `imageUrl` VARCHAR(500),
  `durationDays` INT,
  `price` DECIMAL(10, 2),
  `featured` BOOLEAN DEFAULT FALSE,
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (countryId) REFERENCES countries(id) ON DELETE CASCADE,
  INDEX idx_featured (featured),
  INDEX idx_status (status),
  INDEX idx_countryId (countryId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 5: tour_schedules
CREATE TABLE IF NOT EXISTS `tour_schedules` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tourId` INT NOT NULL,
  `scheduledDate` DATE NOT NULL,
  `availableSlots` INT DEFAULT 0,
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (tourId) REFERENCES tours(id) ON DELETE CASCADE,
  INDEX idx_scheduledDate (scheduledDate),
  INDEX idx_status (status),
  INDEX idx_tourId (tourId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 6: bookings
CREATE TABLE IF NOT EXISTS `bookings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL,
  `tourId` INT NOT NULL,
  `scheduleId` INT,
  `bookingDate` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `status` ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (tourId) REFERENCES tours(id) ON DELETE CASCADE,
  FOREIGN KEY (scheduleId) REFERENCES tour_schedules(id) ON DELETE SET NULL,
  INDEX idx_userId (userId),
  INDEX idx_tourId (tourId),
  INDEX idx_scheduleId (scheduleId),
  INDEX idx_status (status),
  INDEX idx_bookingDate (bookingDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Sample Data (Optional - can be removed if not needed)

-- Sample Regions
INSERT INTO `regions` (`name`, `slug`, `description`, `status`) VALUES
('Africa', 'africa', 'Explore the diverse landscapes and cultures of Africa', 'active'),
('Asia', 'asia', 'Discover the rich heritage and modern cities of Asia', 'active'),
('Europe', 'europe', 'Experience the history and charm of Europe', 'active'),
('Americas', 'americas', 'Adventure awaits in the Americas', 'active'),
('Middle East', 'middle-east', 'Uncover the mysteries of the Middle East', 'active'),
('Oceania', 'oceania', 'Island paradise in Oceania', 'active');

-- Sample Countries
INSERT INTO `countries` (`regionId`, `name`, `countryCode`, `slug`, `tourismDescription`, `featured`, `status`) VALUES
(1, 'Egypt', 'EG', 'egypt', 'Home to the pyramids and the Nile River', 1, 'active'),
(1, 'Tanzania', 'TZ', 'tanzania', 'Safari adventures in the Serengeti', 1, 'active'),
(1, 'Kenya', 'KE', 'kenya', 'Wildlife and national parks', 1, 'active'),
(2, 'Thailand', 'TH', 'thailand', 'Temples, beaches, and vibrant culture', 1, 'active'),
(2, 'Vietnam', 'VN', 'vietnam', 'Ancient history meets modern growth', 1, 'active'),
(2, 'Japan', 'JP', 'japan', 'Tradition and cutting-edge technology', 1, 'active'),
(3, 'France', 'FR', 'france', 'Art, culture, and iconic landmarks', 1, 'active'),
(3, 'Italy', 'IT', 'italy', 'Renaissance art and delicious cuisine', 1, 'active'),
(4, 'USA', 'US', 'usa', 'Diverse landscapes from coast to coast', 1, 'active'),
(4, 'Canada', 'CA', 'canada', 'Natural wonders and outdoor adventures', 1, 'active');

-- Sample Tours
INSERT INTO `tours` (`countryId`, `title`, `description`, `durationDays`, `price`, `featured`, `status`) VALUES
(1, 'Nile River Cruise', 'Experience the majesty of Egypt on a luxurious Nile cruise', 7, 1500.00, 1, 'active'),
(1, 'Pyramids and Desert', 'Visit the iconic pyramids and explore the Sahara', 5, 1200.00, 1, 'active'),
(2, 'Serengeti Safari', 'Witness the great migration in Tanzania', 8, 2000.00, 1, 'active'),
(2, 'Kilimanjaro Trek', 'Climb Africa\'s highest mountain', 9, 2500.00, 0, 'active'),
(3, 'Kenya Wildlife Tour', 'Game drives and wildlife photography', 6, 1400.00, 1, 'active'),
(4, 'Bangkok and Phuket', 'City culture and tropical beaches', 7, 1300.00, 1, 'active'),
(4, 'Thailand Island Hopping', 'Explore the stunning islands of Thailand', 8, 1600.00, 1, 'active'),
(5, 'Hanoi to Saigon', 'Journey through Vietnam\'s highlights', 10, 1800.00, 0, 'active'),
(5, 'Mekong River Experience', 'Cruise through the heart of Vietnam', 5, 900.00, 1, 'active'),
(6, 'Tokyo and Kyoto', 'Traditional and modern Japan', 8, 2200.00, 1, 'active');

-- Sample Tour Schedules
INSERT INTO `tour_schedules` (`tourId`, `scheduledDate`, `availableSlots`, `status`) VALUES
(1, '2026-04-15', 15, 'active'),
(1, '2026-05-20', 12, 'active'),
(2, '2026-04-10', 20, 'active'),
(3, '2026-06-01', 10, 'active'),
(4, '2026-07-15', 8, 'active'),
(5, '2026-05-05', 18, 'active'),
(6, '2026-04-25', 25, 'active'),
(7, '2026-05-15', 14, 'active'),
(8, '2026-06-10', 16, 'active'),
(9, '2026-07-01', 12, 'active');

-- Sample Users (passwords should be hashed in production)
INSERT INTO `users` (`email`, `password`, `firstName`, `lastName`, `role`, `status`) VALUES
('admin@foreveryoung.com', '$2b$10$placeholder', 'Admin', 'User', 'admin', 'active'),
('advisor@foreveryoung.com', '$2b$10$placeholder', 'Travel', 'Advisor', 'advisor', 'active'),
('client@foreveryoung.com', '$2b$10$placeholder', 'John', 'Doe', 'client', 'active');

-- Create a view for popular tours
CREATE OR REPLACE VIEW `popular_tours` AS
SELECT 
  t.id,
  t.title,
  c.name AS country,
  r.name AS region,
  t.price,
  t.durationDays,
  COUNT(b.id) AS booking_count
FROM tours t
LEFT JOIN countries c ON t.countryId = c.id
LEFT JOIN regions r ON c.regionId = r.id
LEFT JOIN bookings b ON t.id = b.tourId
WHERE t.featured = TRUE AND t.status = 'active'
GROUP BY t.id
ORDER BY booking_count DESC;

-- Create stored procedure for upcoming tours
DELIMITER $$

CREATE PROCEDURE GetUpcomingTours(IN days_ahead INT)
BEGIN
  SELECT 
    t.id,
    t.title,
    c.name AS country,
    ts.scheduledDate,
    ts.availableSlots,
    t.price
  FROM tours t
  JOIN countries c ON t.countryId = c.id
  JOIN tour_schedules ts ON t.id = ts.tourId
  WHERE ts.scheduledDate BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL days_ahead DAY)
  AND ts.status = 'active'
  AND t.status = 'active'
  ORDER BY ts.scheduledDate ASC;
END$$

DELIMITER ;

-- Verify tables were created
SELECT 'All tables created successfully!' AS status;
