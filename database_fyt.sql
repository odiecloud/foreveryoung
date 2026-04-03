-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Mar 30, 2026 at 01:00 PM
-- Server version: 11.8.6-MariaDB-log
-- PHP Version: 7.2.34

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `u828598480_database_fyt`
--

-- --------------------------------------------------------

--
-- Table structure for table `advisor_team`
--

CREATE TABLE `advisor_team` (
  `id` int(11) NOT NULL,
  `advisor_id` int(11) NOT NULL,
  `team_member_id` int(11) NOT NULL,
  `level` int(11) NOT NULL COMMENT '1=direct, 2=L2, 3=L3',
  `joined_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` enum('active','inactive') DEFAULT 'active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `analytics_metrics`
--

CREATE TABLE `analytics_metrics` (
  `id` int(11) NOT NULL,
  `metric_type` varchar(50) NOT NULL,
  `metric_value` decimal(15,2) NOT NULL,
  `metric_date` date NOT NULL,
  `metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`metadata`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `api_integrations`
--

CREATE TABLE `api_integrations` (
  `id` int(11) NOT NULL,
  `provider` varchar(50) NOT NULL,
  `api_type` enum('flight','hotel','car_rental','activity') NOT NULL,
  `api_key` varchar(255) DEFAULT NULL,
  `api_secret` varchar(255) DEFAULT NULL,
  `endpoint_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `config` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`config`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `api_requests`
--

CREATE TABLE `api_requests` (
  `id` int(11) NOT NULL,
  `integration_id` int(11) NOT NULL,
  `request_type` varchar(50) DEFAULT NULL,
  `request_data` text DEFAULT NULL,
  `response_data` text DEFAULT NULL,
  `status_code` int(11) DEFAULT NULL,
  `response_time_ms` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `audit_logs`
--

CREATE TABLE `audit_logs` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `action` varchar(100) NOT NULL,
  `entity_type` varchar(50) NOT NULL,
  `entity_id` int(11) DEFAULT NULL,
  `old_values` text DEFAULT NULL,
  `new_values` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `blog_categories`
--

CREATE TABLE `blog_categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `color` varchar(7) DEFAULT '#3B82F6',
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `blog_categories`
--

INSERT INTO `blog_categories` (`id`, `name`, `slug`, `description`, `color`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Safari Adventures', 'safari-adventures', 'Wildlife and safari experiences', '#10B981', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06'),
(2, 'Cultural Experiences', 'cultural-experiences', 'Local culture and traditions', '#F59E0B', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06'),
(3, 'City Explorations', 'city-explorations', 'Urban adventures and city tours', '#3B82F6', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06'),
(4, 'Beach & Relaxation', 'beach-relaxation', 'Coastal and beach experiences', '#06B6D4', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06'),
(5, 'Adventure Sports', 'adventure-sports', 'Thrilling outdoor activities', '#EF4444', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06'),
(6, 'Food & Cuisine', 'food-cuisine', 'Culinary adventures and local food', '#8B5CF6', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06'),
(7, 'Photography', 'photography', 'Travel photography and tips', '#EC4899', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06'),
(8, 'Travel Tips', 'travel-tips', 'Helpful travel advice and guides', '#84CC16', 'active', '2025-10-23 05:54:06', '2025-10-23 05:54:06');

-- --------------------------------------------------------

--
-- Table structure for table `blog_comments`
--

CREATE TABLE `blog_comments` (
  `id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `author_name` varchar(100) NOT NULL,
  `author_email` varchar(150) NOT NULL,
  `content` text NOT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `blog_likes`
--

CREATE TABLE `blog_likes` (
  `id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `user_ip` varchar(45) NOT NULL,
  `user_email` varchar(150) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `blog_posts`
--

CREATE TABLE `blog_posts` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `excerpt` text DEFAULT NULL,
  `content` longtext NOT NULL,
  `featured_image` varchar(500) DEFAULT NULL,
  `gallery` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`gallery`)),
  `author_name` varchar(100) DEFAULT NULL,
  `author_email` varchar(150) DEFAULT NULL,
  `author_avatar` varchar(500) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `tour_id` int(11) DEFAULT NULL,
  `country_id` int(11) DEFAULT NULL,
  `status` enum('draft','pending','published','rejected') DEFAULT 'pending',
  `featured` tinyint(1) DEFAULT 0,
  `views` int(11) DEFAULT 0,
  `likes` int(11) DEFAULT 0,
  `rating` decimal(2,1) DEFAULT 0.0,
  `trip_date` date DEFAULT NULL,
  `published_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `blog_post_tags`
--

CREATE TABLE `blog_post_tags` (
  `post_id` int(11) NOT NULL,
  `tag_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `blog_tags`
--

CREATE TABLE `blog_tags` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `slug` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `blog_tags`
--

INSERT INTO `blog_tags` (`id`, `name`, `slug`, `created_at`) VALUES
(1, 'Kenya', 'kenya', '2025-10-23 05:54:06'),
(2, 'Tanzania', 'tanzania', '2025-10-23 05:54:06'),
(3, 'South Africa', 'south-africa', '2025-10-23 05:54:06'),
(4, 'Morocco', 'morocco', '2025-10-23 05:54:06'),
(5, 'Egypt', 'egypt', '2025-10-23 05:54:06'),
(6, 'Wildlife', 'wildlife', '2025-10-23 05:54:06'),
(7, 'Safari', 'safari', '2025-10-23 05:54:06'),
(8, 'Culture', 'culture', '2025-10-23 05:54:06'),
(9, 'Adventure', 'adventure', '2025-10-23 05:54:06'),
(10, 'Photography', 'photography', '2025-10-23 05:54:06'),
(11, 'Food', 'food', '2025-10-23 05:54:06'),
(12, 'Beach', 'beach', '2025-10-23 05:54:06'),
(13, 'Mountains', 'mountains', '2025-10-23 05:54:06'),
(14, 'Desert', 'desert', '2025-10-23 05:54:06'),
(15, 'Family Travel', 'family-travel', '2025-10-23 05:54:06'),
(16, 'Solo Travel', 'solo-travel', '2025-10-23 05:54:06'),
(17, 'Luxury', 'luxury', '2025-10-23 05:54:06'),
(18, 'Budget Travel', 'budget-travel', '2025-10-23 05:54:06'),
(19, 'Honeymoon', 'honeymoon', '2025-10-23 05:54:06'),
(20, 'Group Travel', 'group-travel', '2025-10-23 05:54:06');

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `booking_reference` varchar(20) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `tour_id` int(11) NOT NULL,
  `advisor_id` int(11) DEFAULT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(20) DEFAULT NULL,
  `travel_date` date NOT NULL,
  `participants` int(11) NOT NULL DEFAULT 1,
  `total_amount` decimal(10,2) NOT NULL,
  `commission_amount` decimal(10,2) DEFAULT 0.00,
  `status` enum('pending','confirmed','paid','cancelled','completed') DEFAULT 'pending',
  `payment_status` enum('pending','partial','paid','refunded') DEFAULT 'pending',
  `payment_method` varchar(50) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `booking_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `confirmed_date` timestamp NULL DEFAULT NULL,
  `cancelled_date` timestamp NULL DEFAULT NULL,
  `total_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `advisor_reference` varchar(50) DEFAULT NULL COMMENT 'Advisor reference code for tracking',
  `shared_link_id` varchar(100) DEFAULT NULL COMMENT 'Shared link identifier',
  `booking_source` enum('direct','advisor','mca','partner') DEFAULT 'direct',
  `commission_paid` tinyint(1) DEFAULT 0,
  `customer_rating` int(11) DEFAULT NULL CHECK (`customer_rating` >= 1 and `customer_rating` <= 5),
  `customer_review` text DEFAULT NULL,
  `follow_up_sent` tinyint(1) DEFAULT 0,
  `referred_by` int(11) DEFAULT NULL,
  `commission_level` int(11) DEFAULT 1,
  `emergency_contact` varchar(255) DEFAULT NULL,
  `accommodation_type` varchar(50) DEFAULT 'standard',
  `transport_type` varchar(50) DEFAULT 'shared',
  `special_requests` text DEFAULT NULL,
  `payment_intent_id` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Triggers `bookings`
--
DELIMITER $$
CREATE TRIGGER `calculate_commissions` AFTER UPDATE ON `bookings` FOR EACH ROW BEGIN
        -- Only process if advisor_id is NOT NULL
        IF NEW.status = 'confirmed' AND OLD.status != 'confirmed' AND NEW.advisor_id IS NOT NULL THEN
            -- Direct commission to advisor (10%)
            INSERT INTO commissions (booking_id, user_id, commission_type, commission_rate, commission_amount)
            VALUES (NEW.id, NEW.advisor_id, 'direct', 10.00, NEW.total_amount * 0.10);
        END IF;
    END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `calculate_mlm_commissions` AFTER UPDATE ON `bookings` FOR EACH ROW BEGIN
    DECLARE advisor_rank_val VARCHAR(50);
    DECLARE direct_rate DECIMAL(5,2);
    DECLARE l2_advisor INT;
    DECLARE l3_advisor INT;
    DECLARE mca INT;
    
    IF NEW.status = 'confirmed' AND OLD.status != 'confirmed' AND NEW.advisor_id IS NOT NULL THEN
        
        -- Get advisor rank and rate
        SELECT advisor_rank INTO advisor_rank_val FROM users WHERE id = NEW.advisor_id;
        SELECT direct_rate INTO direct_rate FROM commission_settings WHERE rank = advisor_rank_val;
        
        -- Direct commission (L1)
        INSERT INTO commissions (booking_id, user_id, commission_type, commission_rate, commission_amount)
        VALUES (NEW.id, NEW.advisor_id, 'direct', direct_rate, NEW.total_amount * (direct_rate / 100));
        
        -- L2 commission (upline)
        SELECT upline_id INTO l2_advisor FROM users WHERE id = NEW.advisor_id;
        IF l2_advisor IS NOT NULL THEN
            INSERT INTO commissions (booking_id, user_id, commission_type, commission_rate, commission_amount)
            VALUES (NEW.id, l2_advisor, 'level2', 10.00, NEW.total_amount * 0.10);
            
            -- L3 commission (upline's upline)
            SELECT upline_id INTO l3_advisor FROM users WHERE id = l2_advisor;
            IF l3_advisor IS NOT NULL THEN
                INSERT INTO commissions (booking_id, user_id, commission_type, commission_rate, commission_amount)
                VALUES (NEW.id, l3_advisor, 'level3', 5.00, NEW.total_amount * 0.05);
            END IF;
        END IF;
        
        -- MCA override
        SELECT mca_id INTO mca FROM users WHERE id = NEW.advisor_id;
        IF mca IS NOT NULL THEN
            INSERT INTO commissions (booking_id, user_id, commission_type, commission_rate, commission_amount)
            VALUES (NEW.id, mca, 'mca_override', 7.50, NEW.total_amount * 0.075);
        END IF;
        
    END IF;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `generate_booking_reference` BEFORE INSERT ON `bookings` FOR EACH ROW BEGIN
    DECLARE next_id INT;
    SELECT AUTO_INCREMENT INTO next_id 
    FROM information_schema.TABLES 
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'bookings';
    SET NEW.booking_reference = CONCAT('FYT', LPAD(next_id, 3, '0'));
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `update_shared_link_stats` AFTER INSERT ON `bookings` FOR EACH ROW BEGIN
    IF NEW.shared_link_id IS NOT NULL THEN
        UPDATE shared_links 
        SET conversions = conversions + 1 
        WHERE link_code = NEW.shared_link_id;
    END IF;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `update_tour_stats_after_booking` AFTER INSERT ON `bookings` FOR EACH ROW BEGIN
    UPDATE tours 
    SET booking_count = booking_count + 1,
        last_booked_date = NOW(),
        popularity_score = popularity_score + 1
    WHERE id = NEW.tour_id;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `booking_activities`
--

CREATE TABLE `booking_activities` (
  `id` int(11) NOT NULL,
  `activity_name` varchar(255) NOT NULL,
  `activity_image` varchar(500) DEFAULT NULL,
  `location` varchar(255) NOT NULL,
  `duration` varchar(50) NOT NULL,
  `activity_type` varchar(100) NOT NULL,
  `includes` text DEFAULT NULL,
  `price_per_person` decimal(10,2) NOT NULL,
  `rating` decimal(2,1) DEFAULT 0.0,
  `reviews_count` int(11) DEFAULT 0,
  `available_slots` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `booking_activities`
--

INSERT INTO `booking_activities` (`id`, `activity_name`, `activity_image`, `location`, `duration`, `activity_type`, `includes`, `price_per_person`, `rating`, `reviews_count`, `available_slots`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Akagera Safari Tour', 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=200', 'Akagera National Park', 'Full Day', 'Wildlife Safari', 'Guide, Transport, Lunch', 120.00, 4.8, 178, 30, 'active', '2025-10-28 09:39:47', '2025-10-28 09:39:47'),
(2, 'Gorilla Trekking Experience', 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=200', 'Volcanoes National Park', 'Full Day', 'Wildlife Trekking', 'Permit, Guide, Transport', 1500.00, 5.0, 412, 15, 'active', '2025-10-28 09:39:47', '2025-10-28 09:39:47');

-- --------------------------------------------------------

--
-- Table structure for table `booking_cars`
--

CREATE TABLE `booking_cars` (
  `id` int(11) NOT NULL,
  `car_name` varchar(255) NOT NULL,
  `car_image` varchar(500) DEFAULT NULL,
  `car_type` varchar(100) NOT NULL,
  `seats` int(11) NOT NULL,
  `bags` int(11) NOT NULL,
  `transmission` enum('automatic','manual') DEFAULT 'automatic',
  `price_per_day` decimal(10,2) NOT NULL,
  `rating` decimal(2,1) DEFAULT 0.0,
  `available_units` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `booking_cars`
--

INSERT INTO `booking_cars` (`id`, `car_name`, `car_image`, `car_type`, `seats`, `bags`, `transmission`, `price_per_day`, `rating`, `available_units`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Toyota Land Cruiser', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=200', 'SUV', 7, 4, 'automatic', 95.00, 4.7, 5, 'active', '2025-10-28 09:39:47', '2025-10-28 09:39:47'),
(2, 'Toyota Camry', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200', 'Sedan', 5, 3, 'automatic', 65.00, 4.5, 8, 'active', '2025-10-28 09:39:47', '2025-10-28 09:39:47');

-- --------------------------------------------------------

--
-- Table structure for table `booking_cruises`
--

CREATE TABLE `booking_cruises` (
  `id` int(11) NOT NULL,
  `cruise_name` varchar(255) NOT NULL,
  `cruise_image` varchar(500) DEFAULT NULL,
  `destination` varchar(255) NOT NULL,
  `duration_days` int(11) NOT NULL,
  `ports_count` int(11) DEFAULT 0,
  `cruise_type` varchar(100) DEFAULT 'Luxury Cruise',
  `price_per_person` decimal(10,2) NOT NULL,
  `rating` decimal(2,1) DEFAULT 0.0,
  `reviews_count` int(11) DEFAULT 0,
  `available_cabins` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `booking_cruises`
--

INSERT INTO `booking_cruises` (`id`, `cruise_name`, `cruise_image`, `destination`, `duration_days`, `ports_count`, `cruise_type`, `price_per_person`, `rating`, `reviews_count`, `available_cabins`, `status`, `created_at`, `updated_at`) VALUES
(1, 'East African Coast Explorer', 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200', 'East African Coast', 7, 5, 'Luxury Cruise', 1450.00, 4.9, 78, 10, 'active', '2025-10-28 09:39:47', '2025-10-28 09:39:47');

-- --------------------------------------------------------

--
-- Table structure for table `booking_engine_orders`
--

CREATE TABLE `booking_engine_orders` (
  `id` int(11) NOT NULL,
  `booking_reference` varchar(50) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `booking_type` enum('flight','hotel','car','cruise','activity') NOT NULL,
  `item_id` int(11) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(50) DEFAULT NULL,
  `booking_date` date NOT NULL,
  `return_date` date DEFAULT NULL,
  `passengers` int(11) DEFAULT 1,
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('pending','confirmed','paid','completed','cancelled') DEFAULT 'pending',
  `payment_status` enum('unpaid','paid','refunded') DEFAULT 'unpaid',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `booking_flights`
--

CREATE TABLE `booking_flights` (
  `id` int(11) NOT NULL,
  `airline_name` varchar(255) NOT NULL,
  `airline_logo` varchar(500) DEFAULT NULL,
  `from_city` varchar(255) NOT NULL,
  `to_city` varchar(255) NOT NULL,
  `departure_time` time NOT NULL,
  `arrival_time` time NOT NULL,
  `flight_type` enum('non-stop','1-stop','2-stop') DEFAULT 'non-stop',
  `duration` varchar(50) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `rating` decimal(2,1) DEFAULT 0.0,
  `reviews_count` int(11) DEFAULT 0,
  `available_seats` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `booking_flights`
--

INSERT INTO `booking_flights` (`id`, `airline_name`, `airline_logo`, `from_city`, `to_city`, `departure_time`, `arrival_time`, `flight_type`, `duration`, `price`, `rating`, `reviews_count`, `available_seats`, `status`, `created_at`, `updated_at`) VALUES
(1, 'RwandAir', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/RwandAir_Logo.svg/200px-RwandAir_Logo.svg.png', 'Lahore', 'Kigali', '08:30:00', '11:25:00', 'non-stop', '2h 55m', 245.00, 4.5, 89, 50, 'active', '2025-10-28 09:39:46', '2025-10-28 09:39:46'),
(2, 'Emirates', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/200px-Emirates_logo.svg.png', 'Lahore', 'Kigali', '10:15:00', '14:45:00', '1-stop', '4h 30m', 289.00, 4.7, 156, 30, 'active', '2025-10-28 09:39:46', '2025-10-28 09:39:46'),
(3, 'Qatar Airways', 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Qatar_Airways_Logo.svg/200px-Qatar_Airways_Logo.svg.png', 'Lahore', 'Kigali', '06:00:00', '10:30:00', '1-stop', '4h 30m', 312.00, 4.6, 203, 40, 'active', '2025-10-28 09:39:46', '2025-10-28 09:39:46');

-- --------------------------------------------------------

--
-- Table structure for table `booking_hotels`
--

CREATE TABLE `booking_hotels` (
  `id` int(11) NOT NULL,
  `hotel_name` varchar(255) NOT NULL,
  `hotel_image` varchar(500) DEFAULT NULL,
  `location` varchar(255) NOT NULL,
  `room_type` varchar(100) NOT NULL,
  `amenities` text DEFAULT NULL,
  `price_per_night` decimal(10,2) NOT NULL,
  `rating` decimal(2,1) DEFAULT 0.0,
  `reviews_count` int(11) DEFAULT 0,
  `available_rooms` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `booking_hotels`
--

INSERT INTO `booking_hotels` (`id`, `hotel_name`, `hotel_image`, `location`, `room_type`, `amenities`, `price_per_night`, `rating`, `reviews_count`, `available_rooms`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Kigali Serena Hotel', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200', 'Kigali City Center', 'Deluxe Room', 'Free WiFi, Pool, Spa, Restaurant', 180.00, 4.8, 342, 20, 'active', '2025-10-28 09:39:47', '2025-10-28 09:39:47'),
(2, 'Radisson Blu Hotel', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=200', 'Kigali Convention Center', 'Superior Room', 'Pool, Spa, Free WiFi, Gym', 165.00, 4.6, 289, 15, 'active', '2025-10-28 09:39:47', '2025-10-28 09:39:47');

-- --------------------------------------------------------

--
-- Table structure for table `booking_inquiries`
--

CREATE TABLE `booking_inquiries` (
  `id` int(11) NOT NULL,
  `tour_id` int(11) DEFAULT NULL,
  `tour_name` varchar(255) DEFAULT NULL,
  `client_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `address` text DEFAULT NULL,
  `adults` int(11) DEFAULT 0,
  `children` varchar(255) DEFAULT NULL,
  `travel_dates` varchar(255) DEFAULT NULL,
  `flexible` varchar(10) DEFAULT NULL,
  `budget` varchar(100) DEFAULT NULL,
  `categories` text DEFAULT NULL,
  `destinations` text DEFAULT NULL,
  `activities` text DEFAULT NULL,
  `group_type` text DEFAULT NULL,
  `group_size` varchar(50) DEFAULT NULL,
  `group_leader` varchar(255) DEFAULT NULL,
  `group_leader_contact` varchar(255) DEFAULT NULL,
  `departure_city` varchar(255) DEFAULT NULL,
  `seat_preference` varchar(50) DEFAULT NULL,
  `airline` varchar(255) DEFAULT NULL,
  `class` varchar(50) DEFAULT NULL,
  `hotel_prefs` text DEFAULT NULL,
  `room_type` text DEFAULT NULL,
  `services` text DEFAULT NULL,
  `referral` text DEFAULT NULL,
  `referral_name` varchar(255) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `status` varchar(50) DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `booking_inquiries`
--

INSERT INTO `booking_inquiries` (`id`, `tour_id`, `tour_name`, `client_name`, `email`, `phone`, `address`, `adults`, `children`, `travel_dates`, `flexible`, `budget`, `categories`, `destinations`, `activities`, `group_type`, `group_size`, `group_leader`, `group_leader_contact`, `departure_city`, `seat_preference`, `airline`, `class`, `hotel_prefs`, `room_type`, `services`, `referral`, `referral_name`, `notes`, `status`, `created_at`) VALUES
(1, 1, 'Maasai Mara Safari Adventure', 'Jean Aime', 'baraime450@gmail.com', '+250788712679', 'kicukiro', 3, '2 childrine 1 with 3age and 5 ages', '26 November 2025', 'yes', '$4000', 'Adventure Tours', 'African Tours', 'Sightseeing / History, Culture / Arts, Active / Sports', 'Family', '11-15', 'Your Advisor', '0781234567', 'Musanze', 'Middle', 'Rwanda Air', 'Premium', 'Luxury Resort', 'Garden View', 'Car Rental', 'Facebook', 'Advisor', 'waiting your answer waiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answer', 'pending', '2025-10-26 11:23:34'),
(2, 1, 'Maasai Mara Safari Adventure', 'Jean Aime', 'baraime450@gmail.com', '+250788712679', 'kicukiro', 3, '2 childrine 1 with 3age and 5 ages', '26 November 2025', 'yes', '$4000', 'Adventure Tours', 'African Tours', 'Sightseeing / History, Culture / Arts, Active / Sports', 'Family', '11-15', 'Your Advisor', '0781234567', 'Musanze', 'Middle', 'Rwanda Air', 'Premium', 'Luxury Resort', 'Garden View', 'Car Rental', 'Facebook', 'Advisor', 'waiting your answer waiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answerwaiting your answer', 'pending', '2025-10-26 11:25:47');

-- --------------------------------------------------------

--
-- Table structure for table `booking_modifications`
--

CREATE TABLE `booking_modifications` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `modification_type` enum('date_change','guest_change','package_change','cancellation') NOT NULL,
  `old_data` text DEFAULT NULL,
  `new_data` text DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `requested_by` int(11) NOT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `processed_by` int(11) DEFAULT NULL,
  `processed_at` timestamp NULL DEFAULT NULL,
  `fee_amount` decimal(10,2) DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `booking_payments`
--

CREATE TABLE `booking_payments` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(50) DEFAULT 'stripe',
  `transaction_id` varchar(100) DEFAULT NULL,
  `stripe_payment_intent_id` varchar(100) DEFAULT NULL,
  `stripe_charge_id` varchar(100) DEFAULT NULL,
  `status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
  `payment_date` timestamp NULL DEFAULT NULL,
  `refund_amount` decimal(10,2) DEFAULT 0.00,
  `refund_date` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `booking_status_history`
--

CREATE TABLE `booking_status_history` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `old_status` varchar(50) DEFAULT NULL,
  `new_status` varchar(50) NOT NULL,
  `changed_by` int(11) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(50) DEFAULT NULL,
  `color` varchar(7) DEFAULT '#007bff',
  `display_order` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `icon`, `color`, `display_order`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Adventure Tours', 'adventure-tours', 'Exciting outdoor adventures and extreme sports', 'fas fa-mountain', '#28a745', 1, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10'),
(2, 'Cultural Tours', 'cultural-tours', 'Immersive cultural experiences and heritage sites', 'fas fa-landmark', '#6f42c1', 2, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10'),
(3, 'Wildlife Safari', 'wildlife-safari', 'Wildlife viewing and safari experiences', 'fas fa-paw', '#fd7e14', 3, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10'),
(4, 'Beach & Coastal', 'beach-coastal', 'Beach holidays and coastal experiences', 'fas fa-umbrella-beach', '#20c997', 4, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10'),
(5, 'City Tours', 'city-tours', 'Urban exploration and city sightseeing', 'fas fa-city', '#6c757d', 5, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10'),
(6, 'Luxury Tours', 'luxury-tours', 'Premium and luxury travel experiences', 'fas fa-gem', '#ffc107', 6, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10'),
(7, 'Budget Tours', 'budget-tours', 'Affordable travel options', 'fas fa-coins', '#17a2b8', 7, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10'),
(8, 'Family Tours', 'family-tours', 'Family-friendly travel packages', 'fas fa-users', '#e83e8c', 8, 'active', '2025-11-28 20:04:10', '2025-11-28 20:04:10');

-- --------------------------------------------------------

--
-- Table structure for table `client_registry`
--

CREATE TABLE `client_registry` (
  `id` int(11) NOT NULL,
  `client_name` varchar(255) NOT NULL,
  `client_email` varchar(255) NOT NULL,
  `client_phone` varchar(50) NOT NULL,
  `client_country` varchar(100) DEFAULT NULL,
  `client_interest` text DEFAULT NULL,
  `portal_code` varchar(50) NOT NULL,
  `portal_url` varchar(500) DEFAULT NULL,
  `owned_by_user_id` int(11) NOT NULL,
  `owned_by_name` varchar(255) DEFAULT NULL,
  `owned_by_role` enum('admin','advisor','mca') NOT NULL,
  `ownership_status` enum('active','expired','transferred') DEFAULT 'active',
  `expires_at` timestamp NULL DEFAULT NULL,
  `source` varchar(50) DEFAULT NULL,
  `last_activity` timestamp NULL DEFAULT NULL,
  `portal_views` int(11) DEFAULT 0,
  `total_bookings` int(11) DEFAULT 0,
  `total_revenue` decimal(10,2) DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `created_by` int(11) DEFAULT NULL,
  `transferred_to` int(11) DEFAULT NULL,
  `transfer_reason` text DEFAULT NULL,
  `transfer_date` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `client_registry`
--

INSERT INTO `client_registry` (`id`, `client_name`, `client_email`, `client_phone`, `client_country`, `client_interest`, `portal_code`, `portal_url`, `owned_by_user_id`, `owned_by_name`, `owned_by_role`, `ownership_status`, `expires_at`, `source`, `last_activity`, `portal_views`, `total_bookings`, `total_revenue`, `created_at`, `created_by`, `transferred_to`, `transfer_reason`, `transfer_date`) VALUES
(2, 'Jean Aime', 'baraime450@gmail.com', '+0788712679', 'Rwanda', '5 days Gorilla Trekking', 'JA-2025-033', 'https://localhost/portal.php?code=JA-2025-033', 21, 'Advisor User', 'advisor', 'active', '2025-12-23 22:49:41', 'instagram', '2025-11-25 09:59:47', 5, 0, 0.00, '2025-11-23 23:49:41', 21, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `commissions`
--

CREATE TABLE `commissions` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `commission_type` enum('direct','level2','level3','mca_override','performance_bonus') NOT NULL,
  `commission_rate` decimal(5,2) NOT NULL,
  `commission_amount` decimal(10,2) NOT NULL,
  `status` enum('pending','approved','paid') DEFAULT 'pending',
  `paid_date` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `commission_settings`
--

CREATE TABLE `commission_settings` (
  `id` int(11) NOT NULL,
  `rank` varchar(50) NOT NULL,
  `direct_rate` decimal(5,2) NOT NULL,
  `level2_rate` decimal(5,2) DEFAULT 10.00,
  `level3_rate` decimal(5,2) DEFAULT 5.00,
  `mca_override_rate` decimal(5,2) DEFAULT 7.50,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `commission_settings`
--

INSERT INTO `commission_settings` (`id`, `rank`, `direct_rate`, `level2_rate`, `level3_rate`, `mca_override_rate`, `updated_at`) VALUES
(1, 'certified', 30.00, 10.00, 5.00, 7.50, '2025-11-23 18:06:52'),
(2, 'senior', 35.00, 10.00, 5.00, 7.50, '2025-11-23 18:06:52'),
(3, 'executive', 40.00, 10.00, 5.00, 7.50, '2025-11-23 18:06:52');

-- --------------------------------------------------------

--
-- Table structure for table `commission_summary_view`
--

CREATE TABLE `commission_summary_view` (
  `user_id` int(11) DEFAULT NULL,
  `user_name` varchar(201) DEFAULT NULL,
  `role` enum('super_admin','mca','advisor','client') DEFAULT NULL,
  `total_commissions` bigint(21) DEFAULT NULL,
  `total_earned` decimal(32,2) DEFAULT NULL,
  `total_paid` decimal(32,2) DEFAULT NULL,
  `total_pending` decimal(32,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `countries`
--

CREATE TABLE `countries` (
  `id` int(11) NOT NULL,
  `region_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `country_code` varchar(3) NOT NULL,
  `description` text DEFAULT NULL,
  `hero_image` varchar(500) DEFAULT NULL,
  `about_text` longtext DEFAULT NULL,
  `tourism_highlights` text DEFAULT NULL,
  `popular_destinations` text DEFAULT NULL,
  `tourism_description` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `cover_image` varchar(500) DEFAULT NULL,
  `gallery` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`gallery`)),
  `highlights` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`highlights`)),
  `best_time_to_visit` varchar(200) DEFAULT NULL,
  `currency` varchar(50) DEFAULT NULL,
  `languages_spoken` text DEFAULT NULL,
  `capital` varchar(100) DEFAULT NULL,
  `population` varchar(50) DEFAULT NULL,
  `area` varchar(50) DEFAULT NULL,
  `timezone` varchar(100) DEFAULT NULL,
  `calling_code` varchar(20) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `language` varchar(100) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `visa_requirements` text DEFAULT NULL,
  `climate_info` text DEFAULT NULL,
  `safety_info` text DEFAULT NULL,
  `health_requirements` text DEFAULT NULL,
  `transportation_info` text DEFAULT NULL,
  `cuisine_info` text DEFAULT NULL,
  `cultural_info` text DEFAULT NULL,
  `attractions` text DEFAULT NULL,
  `activities` text DEFAULT NULL,
  `accommodation_info` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `countries`
--

INSERT INTO `countries` (`id`, `region_id`, `name`, `slug`, `country_code`, `description`, `hero_image`, `about_text`, `tourism_highlights`, `popular_destinations`, `tourism_description`, `image_url`, `cover_image`, `gallery`, `highlights`, `best_time_to_visit`, `currency`, `languages_spoken`, `capital`, `population`, `area`, `timezone`, `calling_code`, `meta_title`, `meta_description`, `language`, `featured`, `status`, `created_at`, `updated_at`, `visa_requirements`, `climate_info`, `safety_info`, `health_requirements`, `transportation_info`, `cuisine_info`, `cultural_info`, `attractions`, `activities`, `accommodation_info`) VALUES
(1, 6, 'Egypt', 'visit-eg', 'EGY', 'Land of the Pharaohs with ancient pyramids and the Nile River.', NULL, NULL, NULL, NULL, 'Explore ancient wonders including the Pyramids of Giza, Valley of the Kings, and cruise the legendary Nile River.', 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'October to April', 'Egyptian Pound (EGP)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Arabic', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:21', 'Most visitors require visa. Visa on arrival available for some nationalities.', 'Desert climate with hot, dry summers and mild winters. Best visited October-April.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Traditional Egyptian cuisine featuring ful medames, koshari, molokhia, and fresh seafood.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Pyramids of Giza, Valley of the Kings, Karnak Temple, Abu Simbel, Nile River cruises.', 'Nile cruises, pyramid tours, desert safaris, Red Sea diving, cultural site visits.', 'Various accommodation options from budget to luxury available.'),
(2, 6, 'Morocco', 'visit-ma', 'MAR', 'Imperial cities, Sahara Desert, and Atlas Mountains.', NULL, NULL, NULL, NULL, 'Discover the magic of Morocco with its bustling souks, stunning architecture, and diverse landscapes.', 'https://images.unsplash.com/photo-1489749798305-4fea3ae436d3?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'March to May, September to November', 'Moroccan Dirham (MAD)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Arabic, French', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:21', 'Visa required for most visitors. Available on arrival or online for many countries.', 'Mediterranean coast, Atlas Mountains, and Sahara Desert create diverse climates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Moroccan tagines, couscous, pastilla, mint tea, and diverse Berber and Arab dishes.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Marrakech medina, Fez old city, Sahara Desert, Atlas Mountains, Casablanca.', 'Desert camping, Atlas trekking, medina tours, cooking classes, hammam experiences.', 'Various accommodation options from budget to luxury available.'),
(3, 6, 'Tunisia', 'visit-tn', 'TUN', 'Mediterranean beaches and ancient Carthage ruins.', NULL, NULL, NULL, NULL, 'Experience Tunisia\'s rich history from ancient Carthage to Islamic architecture.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'March to May, September to November', 'Tunisian Dinar (TND)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Arabic, French', 0, 'inactive', '2025-10-22 18:58:55', '2025-11-28 21:51:35', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(4, 6, 'Nigeria', 'visit-ng', 'NGA', 'Most populous African country with vibrant culture.', NULL, NULL, NULL, NULL, 'Experience Nigeria\'s diverse cultures, from Nollywood entertainment to traditional festivals.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'November to March', 'Nigerian Naira (NGN)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-28 21:51:15', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(5, 6, 'Ghana', 'visit-gh', 'GHA', 'Gateway to West Africa with rich history.', NULL, NULL, NULL, NULL, 'Discover Ghana\'s role in African history, from ancient kingdoms to colonial forts.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'November to March', 'Ghanaian Cedi (GHS)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-28 23:16:18', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(6, 6, 'Senegal', 'visit-sn', 'SEN', 'French colonial heritage and vibrant music scene.', NULL, NULL, NULL, NULL, 'Experience Senegal\'s rich musical heritage and colonial architecture in Dakar.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'November to May', 'West African CFA Franc (XOF)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'French', 0, 'inactive', '2025-10-22 18:58:55', '2025-11-28 21:51:21', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(7, 6, 'Kenya', 'visit-ke', 'KEN', 'Home to the Great Migration and Maasai culture.', NULL, NULL, NULL, NULL, 'Witness the spectacular Great Migration in Maasai Mara and experience rich Maasai culture.', 'uploads/countries/country_1764403508_damian-patkowski-T-LfvX-7IVg-unsplash.jpg', NULL, NULL, NULL, 'July to October, December to March', 'Kenyan Shilling (KES)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English, Swahili', 1, 'active', '2025-10-22 18:58:55', '2025-11-29 08:05:08', 'Visa required for most visitors. Available on arrival for some nationalities.', 'Tropical climate with dry and wet seasons. Best visited June-October and December-March.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Nyama choma, ugali, sukuma wiki, pilau rice, and fresh tropical fruits.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Maasai Mara, Amboseli, Tsavo, Mount Kenya, Lamu Island, Great Rift Valley.', 'Safari game drives, mountain climbing, beach relaxation, cultural village visits.', 'Various accommodation options from budget to luxury available.'),
(8, 6, 'Tanzania', 'visit-tz', 'TZA', 'Serengeti, Kilimanjaro, and Zanzibar.', NULL, NULL, NULL, NULL, 'Experience the Serengeti\'s wildlife, climb Mount Kilimanjaro, and relax on Zanzibar beaches.', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'June to October, December to March', 'Tanzanian Shilling (TZS)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English, Swahili', 1, 'active', '2025-10-22 18:58:55', '2025-11-17 07:45:46', 'Visa required. Available on arrival or online for most nationalities.', 'Tropical climate with dry and wet seasons. Best visited June-October and December-March.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Ugali, nyama choma, pilau, fresh seafood, tropical fruits, and Zanzibari spices.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Serengeti, Ngorongoro Crater, Mount Kilimanjaro, Zanzibar, Tarangire, Lake Manyara.', 'Safari tours, Kilimanjaro climbing, Zanzibar beaches, cultural tours, spice tours.', 'Various accommodation options from budget to luxury available.'),
(9, 6, 'Uganda', 'visit-ug', 'UGA', 'Pearl of Africa with mountain gorillas.', NULL, NULL, NULL, NULL, 'Track mountain gorillas in Bwindi Forest and explore the source of the Nile.', 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'June to August, December to February', 'Ugandan Shilling (UGX)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-28 21:51:41', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(10, 6, 'Rwanda', 'visit-rw', 'RWA', 'Land of a thousand hills and gorillas.', 'https://images.unsplash.com/photo-1609198092357-8e51c4b1d9f9?auto=format&fit=crop&w=2000&q=80', 'Rwanda, the \"Land of a Thousand Hills,\" is a remarkable East African nation known for its stunning scenery, rare mountain gorillas, and inspiring recovery story. This small but vibrant country offers world-class wildlife experiences, rich cultural heritage, and warm hospitality.', '[\"Mountain Gorilla Trekking\", \"Volcanoes National Park\", \"Nyungwe Forest\", \"Lake Kivu\", \"Kigali Genocide Memorial\", \"Akagera National Park\", \"Cultural Villages\", \"Coffee Plantations\"]', '[\"Volcanoes National Park\", \"Kigali City\", \"Lake Kivu\", \"Nyungwe National Park\", \"Akagera National Park\"]', 'Experience Rwanda\'s remarkable recovery and track mountain gorillas.', '/uploads/countries/country_1764371897_hero-rwanda.jpg', NULL, NULL, NULL, 'June to September (Dry Season)', 'Rwandan Franc (RWF)', '[\"Kinyarwanda\", \"English\", \"French\", \"Swahili\"]', 'Kigali', '13 million', '26,338 km²', 'CAT (UTC+2)', '+250', 'Visit Rwanda - Gorilla Trekking & Luxury Tours', 'Experience the beauty of Rwanda with Forever Young Tours. Trek with mountain gorillas, explore pristine national parks, and discover the warmth of Rwandan hospitality.', 'English, French, Kinyarwanda', 1, 'active', '2025-10-22 18:58:55', '2025-11-28 23:18:17', 'Visa on arrival or e-visa available for most nationalities', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(11, 6, 'Ethiopia', 'visit-et', 'ETH', 'Cradle of humanity with ancient history.', NULL, NULL, NULL, NULL, 'Discover the birthplace of coffee and ancient rock churches of Lalibela.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'October to March', 'Ethiopian Birr (ETB)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Amharic', 0, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:21', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(12, 6, 'Democratic Republic of Congo', 'visit-cd', 'COD', 'Heart of Africa with vast rainforests.', NULL, NULL, NULL, NULL, 'Explore the Congo Basin rainforest and encounter unique wildlife including bonobos.', 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'May to September', 'Congolese Franc (CDF)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'French', 0, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:21', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(13, 6, 'Cameroon', 'visit-cm', 'CMR', 'Africa in miniature with diverse landscapes.', NULL, NULL, NULL, NULL, 'Experience Africa in miniature with diverse landscapes from rainforests to savannas.', 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'November to February', 'Central African CFA Franc (XAF)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'French, English', 0, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:20', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(14, 6, 'South Africa', 'visit-za', 'ZAF', 'Rainbow nation with diverse attractions.', NULL, NULL, NULL, NULL, 'Experience Cape Town\'s beauty, Kruger\'s wildlife, and wine regions.', 'https://images.unsplash.com/photo-1484318571209-661cf29a69ea?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'April to May, September to November', 'South African Rand (ZAR)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English, Afrikaans, Zulu', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-28 21:51:26', 'No visa required for stays up to 90 days for most countries.', 'Mediterranean climate with mild, wet winters and warm, dry summers.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Braai (BBQ), bobotie, biltong, boerewors, Cape Malay curry, and world-class wines.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Table Mountain, Cape Winelands, Kruger National Park, Garden Route, Robben Island.', 'Wine tours, safari drives, shark cage diving, township tours, mountain hiking.', 'Various accommodation options from budget to luxury available.'),
(15, 6, 'Zimbabwe', 'visit-zw', 'ZWE', 'Victoria Falls and ancient ruins.', NULL, NULL, NULL, NULL, 'Marvel at Victoria Falls and explore Great Zimbabwe ruins.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'April to October', 'US Dollar (USD)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:22', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(16, 6, 'Botswana', 'visit-bw', 'BWA', 'Okavango Delta and pristine wilderness.', NULL, NULL, NULL, NULL, 'Discover the Okavango Delta\'s unique ecosystem and excellent wildlife viewing.', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'May to September', 'Botswana Pula (BWP)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English, Setswana', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:19', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(17, 6, 'Namibia', 'visit-na', 'NAM', 'Sossusvlei dunes and Skeleton Coast.', NULL, NULL, NULL, NULL, 'Discover the world\'s highest sand dunes and unique desert-adapted wildlife.', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', NULL, NULL, NULL, 'May to October', 'Namibian Dollar (NAD)', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-15 10:13:21', 'Visa requirements vary by nationality. Check with embassy or consulate.', 'Diverse climate with seasonal variations. Check weather patterns for your travel dates.', 'Generally safe for tourists. Follow standard travel precautions and local guidelines.', 'Standard vaccinations recommended. Consult travel health clinic before departure.', 'Well-developed transport network including airports, roads, and public transport.', 'Rich culinary traditions featuring local ingredients and traditional cooking methods.', 'Diverse cultural heritage with warm, welcoming people and unique traditions.', 'Numerous natural and cultural attractions suitable for all types of travelers.', 'Wide range of activities from adventure sports to cultural experiences.', 'Various accommodation options from budget to luxury available.'),
(18, 6, 'Malawi', 'visit-ml', 'Ml', 'winner-rwanda-na-vision-fc-bongereye-amasezerano-y-ubufatanye-nk-umuterankunga-mukuru-amafoto-1', NULL, NULL, NULL, NULL, NULL, 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAI0AjQMBEQACEQEDEQH/xAAcAAACAwEBAQEAAAAAAAAAAAADBQIEBgEHAAj/xAA7EAACAQMDAQYEBQIFAwUAAAABAgMABBEFEiExBhMiQVFxMmGBkRQjobHBQtEkM1Lh8CXC8RdDYoKS/8QAGwEAAgMBAQEAAAAAAAAAAAAAAQIAAwQFBgf/xAAzEQACAQIEAggGAgIDAAAAAAAAAQIDEQQSITEFQRMiMlFhcdHwI4GRobHBFOFC8RWC4v/aAAwDAQACEQMRA', NULL, NULL, NULL, 'November to February', 'Ml', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'zuru', 0, 'inactive', '2025-11-16 11:05:16', '2025-11-28 21:50:01', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(0, 9, 'Canada', 'visit-ca', 'CA', '', NULL, NULL, NULL, NULL, NULL, 'uploads/countries/country_1764932775_close-up-barista-preparing-coffee.jpg', NULL, NULL, NULL, 'Anytime', 'USD', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'English & French', 0, 'active', '2025-12-05 11:06:15', '2025-12-05 11:06:15', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `coupon_usage`
--

CREATE TABLE `coupon_usage` (
  `id` int(11) NOT NULL,
  `coupon_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `discount_amount` decimal(10,2) NOT NULL,
  `used_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `destinations`
--

CREATE TABLE `destinations` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `country` varchar(100) NOT NULL,
  `region` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `destinations`
--

INSERT INTO `destinations` (`id`, `name`, `country`, `region`, `description`, `image_url`, `featured`, `status`, `created_at`) VALUES
(1, 'Maasai Mara National Reserve', 'Kenya', 'Rift Valley', 'World-famous wildlife reserve known for the Great Migration', NULL, 1, 'active', '2025-10-22 14:29:47'),
(2, 'Serengeti National Park', 'Tanzania', 'Northern Tanzania', 'Endless plains teeming with wildlife', NULL, 1, 'active', '2025-10-22 14:29:47'),
(3, 'Mount Kilimanjaro', 'Tanzania', 'Northern Tanzania', 'Africa\'s highest mountain and world\'s tallest free-standing mountain', NULL, 1, 'active', '2025-10-22 14:29:47'),
(4, 'Zanzibar Archipelago', 'Tanzania', 'Indian Ocean', 'Tropical paradise with pristine beaches and rich culture', NULL, 1, 'active', '2025-10-22 14:29:47'),
(5, 'Amboseli National Park', 'Kenya', 'Kajiado County', 'Famous for large elephant herds and views of Mount Kilimanjaro', NULL, 0, 'active', '2025-10-22 14:29:47');

-- --------------------------------------------------------

--
-- Table structure for table `discount_coupons`
--

CREATE TABLE `discount_coupons` (
  `id` int(11) NOT NULL,
  `code` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `discount_type` enum('percentage','fixed') NOT NULL,
  `discount_value` decimal(10,2) NOT NULL,
  `min_purchase` decimal(10,2) DEFAULT 0.00,
  `max_discount` decimal(10,2) DEFAULT NULL,
  `usage_limit` int(11) DEFAULT NULL,
  `used_count` int(11) DEFAULT 0,
  `valid_from` timestamp NOT NULL DEFAULT current_timestamp(),
  `valid_until` timestamp NULL DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `discount_coupons`
--

INSERT INTO `discount_coupons` (`id`, `code`, `description`, `discount_type`, `discount_value`, `min_purchase`, `max_discount`, `usage_limit`, `used_count`, `valid_from`, `valid_until`, `is_active`, `created_at`) VALUES
(1, 'WELCOME10', 'Welcome discount - 10% off first order', 'percentage', 10.00, 50.00, NULL, NULL, 0, '2025-11-07 16:25:48', '2026-11-07 16:25:48', 1, '2025-11-07 16:25:48'),
(2, 'SUMMER25', 'Summer sale - 25% off', 'percentage', 25.00, 100.00, NULL, NULL, 0, '2025-11-07 16:25:48', '2026-02-07 16:25:48', 1, '2025-11-07 16:25:48'),
(3, 'SAVE50', 'Save $50 on orders over $200', 'fixed', 50.00, 200.00, NULL, NULL, 0, '2025-11-07 16:25:48', '2026-05-07 16:25:48', 1, '2025-11-07 16:25:48'),
(4, 'FREESHIP', 'Free shipping on all orders', 'fixed', 15.00, 0.00, NULL, NULL, 0, '2025-11-07 16:25:48', '2026-11-07 16:25:48', 1, '2025-11-07 16:25:48');

-- --------------------------------------------------------

--
-- Table structure for table `kyc_documents`
--

CREATE TABLE `kyc_documents` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `document_type` enum('national_id','passport','driving_license','utility_bill','bank_statement','business_license','tax_certificate','other') NOT NULL,
  `document_number` varchar(100) DEFAULT NULL,
  `document_url` varchar(500) NOT NULL,
  `expiry_date` date DEFAULT NULL,
  `verification_status` enum('pending','approved','rejected','expired') DEFAULT 'pending',
  `verified_by` int(11) DEFAULT NULL,
  `verified_at` timestamp NULL DEFAULT NULL,
  `rejection_reason` text DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kyc_status`
--

CREATE TABLE `kyc_status` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `overall_status` enum('not_started','in_progress','pending_review','approved','rejected','expired') DEFAULT 'not_started',
  `identity_verified` tinyint(1) DEFAULT 0,
  `address_verified` tinyint(1) DEFAULT 0,
  `business_verified` tinyint(1) DEFAULT 0,
  `training_completed` tinyint(1) DEFAULT 0,
  `approved_by` int(11) DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `rejection_reason` text DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `languages`
--

CREATE TABLE `languages` (
  `id` int(11) NOT NULL,
  `code` varchar(5) NOT NULL,
  `name` varchar(50) NOT NULL,
  `native_name` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `is_default` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `languages`
--

INSERT INTO `languages` (`id`, `code`, `name`, `native_name`, `is_active`, `is_default`, `created_at`) VALUES
(1, 'en', 'English', 'English', 1, 1, '2025-11-23 21:05:48'),
(2, 'fr', 'French', 'Français', 1, 0, '2025-11-23 21:05:48'),
(3, 'es', 'Spanish', 'Español', 1, 0, '2025-11-23 21:05:48'),
(4, 'pt', 'Portuguese', 'Português', 1, 0, '2025-11-23 21:05:48'),
(5, 'ar', 'Arabic', 'العربية', 1, 0, '2025-11-23 21:05:48');

-- --------------------------------------------------------

--
-- Table structure for table `license_fees`
--

CREATE TABLE `license_fees` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `license_type` enum('advisor','mca') NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_status` enum('pending','paid','failed') DEFAULT 'pending',
  `payment_method` varchar(50) DEFAULT NULL,
  `stripe_payment_id` varchar(255) DEFAULT NULL,
  `paid_date` datetime DEFAULT NULL,
  `expiry_date` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `license_payments`
--

CREATE TABLE `license_payments` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `license_type` enum('basic','premium') NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(50) DEFAULT 'stripe',
  `transaction_id` varchar(100) DEFAULT NULL,
  `stripe_payment_intent_id` varchar(100) DEFAULT NULL,
  `status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
  `payment_date` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `mca_assignments`
--

CREATE TABLE `mca_assignments` (
  `id` int(11) NOT NULL,
  `mca_id` int(11) NOT NULL,
  `country_id` int(11) NOT NULL,
  `assigned_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` enum('active','inactive') DEFAULT 'active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mca_assignments`
--

INSERT INTO `mca_assignments` (`id`, `mca_id`, `country_id`, `assigned_at`, `status`) VALUES
(1, 11, 1, '2025-10-22 19:43:24', 'active'),
(2, 11, 2, '2025-10-22 19:43:24', 'active'),
(3, 12, 6, '2025-10-22 19:43:24', 'active'),
(4, 12, 7, '2025-10-22 19:43:24', 'active');

-- --------------------------------------------------------

--
-- Table structure for table `membership_tiers`
--

CREATE TABLE `membership_tiers` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `duration_months` int(11) NOT NULL,
  `benefits` text DEFAULT NULL,
  `discount_percentage` decimal(5,2) DEFAULT 0.00,
  `priority_booking` tinyint(1) DEFAULT 0,
  `free_cancellations` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `membership_tiers`
--

INSERT INTO `membership_tiers` (`id`, `name`, `slug`, `price`, `duration_months`, `benefits`, `discount_percentage`, `priority_booking`, `free_cancellations`, `status`, `created_at`) VALUES
(1, 'Bronze', 'bronze', 99.00, 12, '[\"5% discount on all tours\", \"Priority customer support\", \"Monthly newsletter\"]', 5.00, 0, 1, 'active', '2025-11-23 14:18:55'),
(2, 'Silver', 'silver', 199.00, 12, '[\"10% discount on all tours\", \"Priority booking\", \"Free cancellation (2 per year)\", \"Exclusive tour access\"]', 10.00, 1, 2, 'active', '2025-11-23 14:18:55'),
(3, 'Gold', 'gold', 399.00, 12, '[\"15% discount on all tours\", \"Priority booking\", \"Free cancellation (5 per year)\", \"VIP lounge access\", \"Personal travel advisor\"]', 15.00, 1, 5, 'active', '2025-11-23 14:18:55'),
(4, 'Platinum', 'platinum', 799.00, 12, '[\"20% discount on all tours\", \"Priority booking\", \"Unlimited free cancellations\", \"VIP lounge access\", \"Dedicated travel concierge\", \"Complimentary upgrades\"]', 20.00, 1, 999, 'active', '2025-11-23 14:18:55');

-- --------------------------------------------------------

--
-- Table structure for table `mlm_hierarchy`
--

CREATE TABLE `mlm_hierarchy` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `level` int(11) NOT NULL DEFAULT 1,
  `path` varchar(500) DEFAULT NULL,
  `left_node` int(11) DEFAULT NULL,
  `right_node` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mlm_hierarchy`
--

INSERT INTO `mlm_hierarchy` (`id`, `user_id`, `parent_id`, `level`, `path`, `left_node`, `right_node`, `created_at`) VALUES
(1, 1, NULL, 0, '1', NULL, NULL, '2025-10-22 14:29:47'),
(2, 2, 1, 1, '1.2', NULL, NULL, '2025-10-22 14:29:47'),
(3, 3, 1, 1, '1.3', NULL, NULL, '2025-10-22 14:29:47'),
(4, 4, 1, 1, '1.4', NULL, NULL, '2025-10-22 14:29:47'),
(5, 5, 2, 2, '1.2.5', NULL, NULL, '2025-10-22 14:29:47'),
(6, 6, 2, 2, '1.2.6', NULL, NULL, '2025-10-22 14:29:47'),
(7, 7, 3, 2, '1.3.7', NULL, NULL, '2025-10-22 14:29:47'),
(8, 8, 5, 3, '1.2.5.8', NULL, NULL, '2025-10-22 14:29:47'),
(9, 9, 5, 3, '1.2.5.9', NULL, NULL, '2025-10-22 14:29:47'),
(10, 10, 6, 3, '1.2.6.10', NULL, NULL, '2025-10-22 14:29:47');

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `type` enum('booking','commission','system','promotion') DEFAULT 'system',
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `order_number` varchar(50) NOT NULL,
  `user_id` int(11) NOT NULL,
  `order_type` enum('store','tour') NOT NULL DEFAULT 'store',
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(50) DEFAULT NULL,
  `shipping_address` text DEFAULT NULL,
  `shipping_city` varchar(100) DEFAULT NULL,
  `shipping_state` varchar(100) DEFAULT NULL,
  `shipping_country` varchar(100) DEFAULT NULL,
  `shipping_postal_code` varchar(20) DEFAULT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `tax` decimal(10,2) DEFAULT 0.00,
  `shipping_fee` decimal(10,2) DEFAULT 0.00,
  `discount` decimal(10,2) DEFAULT 0.00,
  `total_amount` decimal(10,2) NOT NULL,
  `payment_method` enum('credit_card','paypal','stripe','bank_transfer','cash') NOT NULL,
  `payment_status` enum('pending','processing','completed','failed','refunded') DEFAULT 'pending',
  `payment_id` varchar(255) DEFAULT NULL,
  `transaction_id` varchar(255) DEFAULT NULL,
  `order_status` enum('pending','confirmed','processing','shipped','delivered','cancelled') DEFAULT 'pending',
  `notes` text DEFAULT NULL,
  `admin_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `paid_at` timestamp NULL DEFAULT NULL,
  `shipped_at` timestamp NULL DEFAULT NULL,
  `delivered_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `product_name` varchar(255) NOT NULL,
  `product_sku` varchar(100) DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `unit_price` decimal(10,2) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ownership_alerts`
--

CREATE TABLE `ownership_alerts` (
  `id` int(11) NOT NULL,
  `portal_code` varchar(50) NOT NULL,
  `alert_type` enum('bypass_attempt','portal_viewed','booking_made','message_received') NOT NULL,
  `advisor_id` int(11) NOT NULL,
  `alert_message` text DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `payment_reference` varchar(50) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` enum('card','bank_transfer','mobile_money','cash') NOT NULL,
  `payment_gateway` varchar(50) DEFAULT NULL,
  `transaction_id` varchar(100) DEFAULT NULL,
  `status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
  `payment_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payment_logs`
--

CREATE TABLE `payment_logs` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `payment_type` enum('license','booking','payout') NOT NULL,
  `reference_id` int(11) DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `request_data` text DEFAULT NULL,
  `response_data` text DEFAULT NULL,
  `error_message` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payment_transactions`
--

CREATE TABLE `payment_transactions` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `transaction_id` varchar(255) NOT NULL,
  `payment_gateway` enum('stripe','paypal','bank_transfer','cash') NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `currency` varchar(3) DEFAULT 'USD',
  `status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
  `gateway_response` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`gateway_response`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payout_requests`
--

CREATE TABLE `payout_requests` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` enum('bank_transfer','paypal','stripe','mobile_money') NOT NULL,
  `payment_details` text DEFAULT NULL,
  `status` enum('pending','approved','processing','completed','rejected') DEFAULT 'pending',
  `requested_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `processed_date` datetime DEFAULT NULL,
  `processed_by` int(11) DEFAULT NULL,
  `admin_notes` text DEFAULT NULL,
  `transaction_reference` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `portal_activity`
--

CREATE TABLE `portal_activity` (
  `id` int(11) NOT NULL,
  `portal_code` varchar(50) NOT NULL,
  `activity_type` varchar(50) NOT NULL,
  `activity_data` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `portal_activity`
--

INSERT INTO `portal_activity` (`id`, `portal_code`, `activity_type`, `activity_data`, `ip_address`, `user_agent`, `created_at`) VALUES
(1, 'JA-2025-033', 'view', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', '2025-11-23 23:50:42'),
(2, 'JA-2025-033', 'view', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', '2025-11-24 12:36:57'),
(3, 'JA-2025-033', 'view', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', '2025-11-24 12:36:59'),
(4, 'JA-2025-033', 'view', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', '2025-11-25 09:59:46'),
(5, 'JA-2025-033', 'view', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', '2025-11-25 09:59:46');

-- --------------------------------------------------------

--
-- Table structure for table `portal_messages`
--

CREATE TABLE `portal_messages` (
  `id` int(11) NOT NULL,
  `portal_code` varchar(50) NOT NULL,
  `sender_type` enum('client','advisor','admin') NOT NULL,
  `sender_id` int(11) DEFAULT NULL,
  `sender_name` varchar(255) DEFAULT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `portal_tours`
--

CREATE TABLE `portal_tours` (
  `id` int(11) NOT NULL,
  `portal_code` varchar(50) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `custom_price` decimal(10,2) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `added_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `portal_tours`
--

INSERT INTO `portal_tours` (`id`, `portal_code`, `tour_id`, `display_order`, `custom_price`, `notes`, `added_at`) VALUES
(2, 'JA-2025-033', 30, 1, NULL, NULL, '2025-11-23 23:49:41');

-- --------------------------------------------------------

--
-- Table structure for table `regions`
--

CREATE TABLE `regions` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `hero_image` varchar(500) DEFAULT NULL,
  `about_text` longtext DEFAULT NULL,
  `tourism_highlights` text DEFAULT NULL,
  `popular_activities` text DEFAULT NULL,
  `best_time_to_visit` varchar(255) DEFAULT NULL,
  `visa_requirements` text DEFAULT NULL,
  `currency` varchar(50) DEFAULT NULL,
  `languages_spoken` text DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `image_url` varchar(500) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `regions`
--

INSERT INTO `regions` (`id`, `name`, `slug`, `description`, `hero_image`, `about_text`, `tourism_highlights`, `popular_activities`, `best_time_to_visit`, `visa_requirements`, `currency`, `languages_spoken`, `meta_title`, `meta_description`, `image_url`, `featured`, `status`, `created_at`, `updated_at`) VALUES
(1, 'North Africa', 'north-africa', 'North Africa offers unparalleled adventure — from the ancient pyramids of Egypt to the bustling souks of Morocco — where every journey is crafted for luxury and authenticity.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-02 10:17:43'),
(2, 'West Africa', 'west-africa', 'West Africa captivates with vibrant cultures, rich history, and warm hospitality — from the golden beaches of Ghana to the musical heritage of Senegal — creating unforgettable memories.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-02 10:17:43'),
(3, 'East Africa', 'east-africa', 'East Africa delivers the ultimate safari experience — from the Great Migration in Kenya to mountain gorillas in Rwanda — where wildlife encounters and pristine landscapes create once-in-a-lifetime adventures.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-02 10:17:43'),
(4, 'Central Africa', 'central-africa', 'Central Africa unveils untouched wilderness and rare wildlife — from the Congo Basin rainforests to unique primate encounters — offering authentic adventures for the intrepid traveler.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1200&q=80', 0, 'inactive', '2025-10-22 18:58:55', '2025-11-02 10:17:43'),
(5, 'Southern Africa', 'southern-africa', 'Southern Africa combines dramatic landscapes with world-class experiences — from Victoria Falls to Cape Town winelands — where luxury meets adventure in the most developed tourism region.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1484318571209-661cf29a69ea?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-10-22 18:58:55', '2025-11-02 10:17:43'),
(6, 'Africa', 'africa', 'Africa offers unparalleled adventure from the savannas of Kenya to the beaches of Zanzibar where every journey is crafted for luxury and authenticity.', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2000&q=80', 'Africa, the world\'s second-largest continent, is a land of extraordinary diversity, breathtaking landscapes, and rich cultural heritage. From the vast Sahara Desert to the lush rainforests of the Congo, from the snow-capped peaks of Kilimanjaro to the pristine beaches of Zanzibar, Africa offers unparalleled adventure and discovery.', '[\"Wildlife Safaris\", \"Ancient Pyramids\", \"Victoria Falls\", \"Serengeti Migration\", \"Table Mountain\", \"Sahara Desert\", \"Nile River Cruises\", \"Maasai Culture\"]', '[\"Safari Game Drives\", \"Mountain Climbing\", \"Beach Relaxation\", \"Cultural Tours\", \"Desert Adventures\", \"River Rafting\", \"Bird Watching\", \"Photography Tours\"]', 'June to October (Dry Season)', 'Varies by country. Many African countries offer visa on arrival or e-visa options.', 'Various (USD widely accepted)', '[\"English\", \"French\", \"Arabic\", \"Swahili\", \"Portuguese\"]', 'Explore Africa - Luxury Tours & Safari Adventures', 'Discover the magic of Africa with Forever Young Tours. Experience world-class safaris, cultural immersion, and breathtaking landscapes across the African continent.', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80', 1, 'active', '2025-11-02 09:53:59', '2025-11-07 17:03:07'),
(7, 'Europe', 'europe', 'Europe enchants with timeless elegance — from the romantic streets of Paris to the ancient ruins of Rome — where history and culture create unforgettable experiences.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-11-02 09:53:59', '2025-11-07 13:10:50'),
(8, 'Asia', 'asia', 'Asia mesmerizes with diverse wonders — from the temples of Thailand to the Great Wall of China — where ancient traditions meet modern luxury.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-11-02 09:53:59', '2025-11-07 13:10:41'),
(9, 'North America', 'north-america', 'North America delivers epic adventures — from the Grand Canyon to Niagara Falls — where natural wonders and vibrant cities create memorable journeys.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80', 1, 'active', '2025-11-02 09:53:59', '2025-11-02 09:53:59'),
(10, 'South America', 'south-america', 'South America captivates with breathtaking landscapes — from Machu Picchu to the Amazon rainforest — where adventure and culture blend perfectly.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80', 1, 'active', '2025-11-02 09:53:59', '2025-11-02 09:53:59'),
(11, 'Australia & Oceania', 'oceania', 'Oceania amazes with pristine beauty — from the Great Barrier Reef to New Zealand fjords — where nature and adventure create paradise experiences.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-11-02 09:53:59', '2025-11-02 10:04:28'),
(23, 'Caribbean', 'caribbean', 'Caribbean paradise awaits — from pristine beaches to vibrant cultures — where crystal-clear waters and tropical luxury create unforgettable island escapes.', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80', 1, 'inactive', '2025-11-02 10:04:29', '2025-11-07 13:10:47');

-- --------------------------------------------------------

--
-- Table structure for table `region_country_tours_view`
--

CREATE TABLE `region_country_tours_view` (
  `region_id` int(11) DEFAULT NULL,
  `region_name` varchar(100) DEFAULT NULL,
  `region_slug` varchar(100) DEFAULT NULL,
  `country_id` int(11) DEFAULT NULL,
  `country_name` varchar(100) DEFAULT NULL,
  `country_slug` varchar(100) DEFAULT NULL,
  `country_code` varchar(3) DEFAULT NULL,
  `tour_count` bigint(21) DEFAULT NULL,
  `min_price` decimal(10,2) DEFAULT NULL,
  `max_price` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `title` varchar(255) DEFAULT NULL,
  `review_text` text DEFAULT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `shared_links`
--

CREATE TABLE `shared_links` (
  `id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `link_code` varchar(50) NOT NULL,
  `full_url` varchar(500) NOT NULL,
  `clicks` int(11) DEFAULT 0,
  `conversions` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `last_clicked_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `shopping_cart`
--

CREATE TABLE `shopping_cart` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `shopping_cart`
--

INSERT INTO `shopping_cart` (`id`, `user_id`, `product_id`, `quantity`, `created_at`, `updated_at`) VALUES
(1, 19, 3, 2, '2025-11-07 16:26:24', '2025-11-07 16:26:28'),
(2, 19, 2, 1, '2025-11-07 16:26:31', '2025-11-07 16:26:31'),
(3, 22, 3, 2, '2025-11-07 16:44:14', '2025-11-25 17:17:52'),
(4, 22, 1, 1, '2025-11-07 16:44:18', '2025-11-07 16:44:18');

-- --------------------------------------------------------

--
-- Table structure for table `store_categories`
--

CREATE TABLE `store_categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `color` varchar(7) DEFAULT '#3B82F6',
  `status` enum('active','inactive') DEFAULT 'active',
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `store_categories`
--

INSERT INTO `store_categories` (`id`, `name`, `slug`, `description`, `icon`, `color`, `status`, `display_order`, `created_at`, `updated_at`) VALUES
(1, 'Camping', 'camping', 'Camping gear and equipment', 'tent', '#10B981', 'active', 1, '2025-11-07 14:51:04', '2025-11-07 14:51:04'),
(2, 'Hiking', 'hiking', 'Hiking boots, poles, and accessories', 'mountain', '#F59E0B', 'active', 2, '2025-11-07 14:51:04', '2025-11-07 14:51:04'),
(3, 'Accessories', 'accessories', 'Travel accessories and essentials', 'bag', '#3B82F6', 'active', 3, '2025-11-07 14:51:04', '2025-11-07 14:51:04'),
(4, 'Safety', 'safety', 'Safety equipment and first aid', 'shield', '#EF4444', 'active', 4, '2025-11-07 14:51:04', '2025-11-07 14:51:04'),
(5, 'Clothing', 'clothing', 'Outdoor and travel clothing', 'shirt', '#8B5CF6', 'active', 5, '2025-11-07 14:51:04', '2025-11-07 14:51:04'),
(6, 'Electronics', 'electronics', 'Travel electronics and gadgets', 'phone', '#06B6D4', 'active', 6, '2025-11-07 14:51:04', '2025-11-07 14:51:04');

-- --------------------------------------------------------

--
-- Table structure for table `store_orders`
--

CREATE TABLE `store_orders` (
  `id` int(11) NOT NULL,
  `order_number` varchar(50) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(50) DEFAULT NULL,
  `shipping_address` text NOT NULL,
  `billing_address` text DEFAULT NULL,
  `subtotal` decimal(10,2) NOT NULL DEFAULT 0.00,
  `tax` decimal(10,2) DEFAULT 0.00,
  `shipping_cost` decimal(10,2) DEFAULT 0.00,
  `total` decimal(10,2) NOT NULL DEFAULT 0.00,
  `payment_method` varchar(50) DEFAULT NULL,
  `payment_status` enum('pending','paid','failed','refunded') DEFAULT 'pending',
  `order_status` enum('pending','processing','shipped','delivered','cancelled') DEFAULT 'pending',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `store_order_items`
--

CREATE TABLE `store_order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `product_sku` varchar(100) DEFAULT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `subtotal` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `store_products`
--

CREATE TABLE `store_products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `short_description` varchar(500) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `original_price` decimal(10,2) DEFAULT NULL,
  `discount_percentage` int(11) DEFAULT 0,
  `image_url` varchar(500) DEFAULT NULL,
  `gallery_images` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`gallery_images`)),
  `stock_quantity` int(11) DEFAULT 0,
  `stock_status` enum('in_stock','out_of_stock','low_stock') DEFAULT 'in_stock',
  `sku` varchar(100) DEFAULT NULL,
  `rating` decimal(3,2) DEFAULT 0.00,
  `review_count` int(11) DEFAULT 0,
  `is_featured` tinyint(1) DEFAULT 0,
  `is_on_sale` tinyint(1) DEFAULT 0,
  `tags` varchar(500) DEFAULT NULL,
  `specifications` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`specifications`)),
  `status` enum('active','inactive','draft') DEFAULT 'active',
  `views` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `store_products`
--

INSERT INTO `store_products` (`id`, `category_id`, `name`, `slug`, `description`, `short_description`, `price`, `original_price`, `discount_percentage`, `image_url`, `gallery_images`, `stock_quantity`, `stock_status`, `sku`, `rating`, `review_count`, `is_featured`, `is_on_sale`, `tags`, `specifications`, `status`, `views`, `created_at`, `updated_at`) VALUES
(1, 1, 'Premium Camping Tent', 'premium-camping-tent', 'Waterproof 4-person tent with UV protection and easy setup system. Perfect for family camping trips.', 'Waterproof 4-person tent with UV protection', 89.00, 112.00, 20, 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=400&fit=crop', NULL, 50, 'in_stock', 'TENT-001', 4.80, 124, 1, 1, 'camping,tent,waterproof,family', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06'),
(2, 2, 'Professional Hiking Boots', 'professional-hiking-boots', 'Durable waterproof hiking boots with ankle support and superior grip for all terrains.', 'Durable waterproof hiking boots', 129.00, 160.00, 19, '../assets/images/shoes.jpg', NULL, 35, 'in_stock', 'BOOT-001', 4.70, 89, 1, 1, 'hiking,boots,waterproof', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06'),
(3, 3, 'Insulated Travel Bottle', 'insulated-travel-bottle', 'Stainless steel insulated water bottle keeps drinks cold for 24hrs and hot for 12hrs.', 'Insulated water bottle - 24hr cold', 25.00, 35.00, 29, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop', NULL, 100, 'in_stock', 'BTL-001', 4.90, 256, 1, 1, 'bottle,water,insulated,travel', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06'),
(4, 2, 'Travel Backpack 45L', 'travel-backpack-45l', 'Spacious 45L travel backpack with multiple compartments and ergonomic design.', 'Durable 45L travel backpack', 79.00, 99.00, 20, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', NULL, 45, 'in_stock', 'BAG-001', 4.60, 178, 1, 0, 'backpack,travel,hiking', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06'),
(5, 3, 'Memory Foam Travel Pillow', 'memory-foam-travel-pillow', 'Ergonomic memory foam neck pillow with adjustable strap for maximum comfort.', 'Comfortable neck support pillow', 29.00, 39.00, 26, '../assets/images/travel pillow.jpg', NULL, 80, 'in_stock', 'PIL-001', 4.50, 145, 0, 1, 'pillow,travel,comfort', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06'),
(6, 4, 'Complete First Aid Kit', 'complete-first-aid-kit', 'Comprehensive 150-piece first aid kit for travel and outdoor adventures.', 'Essential medical supplies for travel', 45.00, 60.00, 25, '../assets/images/first aid kit.jpg', NULL, 60, 'in_stock', 'AID-001', 4.80, 203, 1, 1, 'first-aid,safety,medical', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06'),
(7, 1, 'Portable Camping Stove', 'portable-camping-stove', 'Compact gas camping stove with windscreen and carrying case.', 'Compact portable camping stove', 55.00, 70.00, 21, 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=400&fit=crop', NULL, 40, 'in_stock', 'STOVE-001', 4.70, 92, 0, 1, 'camping,stove,cooking', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06'),
(8, 2, 'Trekking Poles Set', 'trekking-poles-set', 'Adjustable aluminum trekking poles with anti-shock system and ergonomic grips.', 'Adjustable aluminum trekking poles', 39.00, 55.00, 29, 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop', NULL, 55, 'in_stock', 'POLE-001', 4.60, 134, 0, 1, 'hiking,poles,trekking', NULL, 'active', 0, '2025-11-07 14:51:06', '2025-11-07 14:51:06');

-- --------------------------------------------------------

--
-- Table structure for table `store_reviews`
--

CREATE TABLE `store_reviews` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `rating` int(11) NOT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `title` varchar(255) DEFAULT NULL,
  `comment` text DEFAULT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `helpful_count` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `store_settings`
--

CREATE TABLE `store_settings` (
  `id` int(11) NOT NULL,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` text DEFAULT NULL,
  `setting_type` varchar(50) DEFAULT 'text',
  `description` text DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `store_settings`
--

INSERT INTO `store_settings` (`id`, `setting_key`, `setting_value`, `setting_type`, `description`, `updated_at`) VALUES
(1, 'store_enabled', '1', 'boolean', 'Enable/disable the store', '2025-11-07 14:51:11'),
(2, 'free_shipping_threshold', '100', 'number', 'Minimum order value for free shipping', '2025-11-07 14:51:11'),
(3, 'tax_rate', '0', 'number', 'Tax rate percentage', '2025-11-07 14:51:11'),
(4, 'currency', 'USD', 'text', 'Store currency', '2025-11-07 14:51:11'),
(5, 'currency_symbol', '$', 'text', 'Currency symbol', '2025-11-07 14:51:11'),
(6, 'low_stock_threshold', '10', 'number', 'Low stock warning threshold', '2025-11-07 14:51:11'),
(7, 'store_email', 'store@foreveryoungtours.com', 'email', 'Store contact email', '2025-11-07 14:51:11');

-- --------------------------------------------------------

--
-- Table structure for table `store_wishlist`
--

CREATE TABLE `store_wishlist` (
  `id` int(11) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `product_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `system_settings`
--

CREATE TABLE `system_settings` (
  `id` int(11) NOT NULL,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` text DEFAULT NULL,
  `setting_type` enum('string','number','boolean','json') DEFAULT 'string',
  `description` text DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `system_settings`
--

INSERT INTO `system_settings` (`id`, `setting_key`, `setting_value`, `setting_type`, `description`, `updated_at`) VALUES
(1, 'site_name', 'iForYoungTours', 'string', 'Website name', '2025-10-22 14:29:47'),
(2, 'commission_rate_level1', '10', 'number', 'Level 1 commission percentage', '2025-10-22 14:29:47'),
(3, 'commission_rate_level2', '5', 'number', 'Level 2 commission percentage', '2025-10-22 14:29:47'),
(4, 'commission_rate_level3', '3', 'number', 'Level 3 commission percentage', '2025-10-22 14:29:47'),
(5, 'default_currency', 'USD', 'string', 'Default currency code', '2025-10-22 14:29:47'),
(6, 'booking_confirmation_required', 'true', 'boolean', 'Require admin confirmation for bookings', '2025-10-22 14:29:47'),
(7, 'max_booking_days_advance', '365', 'number', 'Maximum days in advance for bookings', '2025-10-22 14:29:47');

-- --------------------------------------------------------

--
-- Table structure for table `team_hierarchy_view`
--

CREATE TABLE `team_hierarchy_view` (
  `advisor_id` int(11) DEFAULT NULL,
  `advisor_name` varchar(100) DEFAULT NULL,
  `level` int(11) DEFAULT NULL,
  `upline_id` int(11) DEFAULT NULL,
  `upline_name` varchar(100) DEFAULT NULL,
  `mca_id` int(11) DEFAULT NULL,
  `mca_name` varchar(100) DEFAULT NULL,
  `team_count` bigint(21) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tours`
--

CREATE TABLE `tours` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `long_description` longtext DEFAULT NULL,
  `destination` varchar(255) NOT NULL,
  `destination_country` varchar(100) NOT NULL,
  `country_id` int(11) DEFAULT NULL,
  `region_id` int(11) DEFAULT NULL,
  `category` enum('motorcoach tours','rail tours','cruises tours','city_break tours','agro tours','adventure tours','sports tours','cultural tours','conference tours') DEFAULT 'cultural tours',
  `price` decimal(10,2) NOT NULL,
  `base_price` decimal(10,2) NOT NULL,
  `duration` varchar(50) NOT NULL,
  `duration_days` int(11) NOT NULL,
  `max_participants` int(11) DEFAULT 20,
  `min_age` int(11) DEFAULT 0,
  `min_participants` int(11) DEFAULT 2,
  `image_url` varchar(500) DEFAULT NULL,
  `gallery_images` text DEFAULT NULL,
  `images` text DEFAULT NULL,
  `cover_image` varchar(500) DEFAULT NULL,
  `gallery` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`gallery`)),
  `itinerary` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`itinerary`)),
  `included_services` text DEFAULT NULL,
  `excluded_services` text DEFAULT NULL,
  `meeting_point` varchar(255) DEFAULT NULL,
  `departure_time` varchar(100) DEFAULT NULL,
  `return_time` varchar(100) DEFAULT NULL,
  `inclusions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`inclusions`)),
  `exclusions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`exclusions`)),
  `requirements` text DEFAULT NULL,
  `available_dates` text DEFAULT NULL,
  `status` enum('active','inactive','draft') DEFAULT 'active',
  `featured` tinyint(1) DEFAULT 0,
  `created_by` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `detailed_description` text DEFAULT NULL COMMENT 'Comprehensive tour description',
  `highlights` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Key tour highlights' CHECK (json_valid(`highlights`)),
  `difficulty_level` enum('easy','moderate','challenging','extreme') DEFAULT 'moderate',
  `best_time_to_visit` varchar(100) DEFAULT NULL COMMENT 'Best months to take this tour',
  `what_to_bring` text DEFAULT NULL COMMENT 'What participants should bring',
  `cancellation_policy` text DEFAULT NULL COMMENT 'Tour cancellation policy',
  `tour_type` enum('group','private','custom') DEFAULT 'group',
  `languages` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Available guide languages' CHECK (json_valid(`languages`)),
  `age_restriction` varchar(50) DEFAULT NULL COMMENT 'Age requirements',
  `physical_requirements` text DEFAULT NULL COMMENT 'Physical fitness requirements',
  `accommodation_type` varchar(100) DEFAULT NULL COMMENT 'Type of accommodation included',
  `meal_plan` varchar(100) DEFAULT NULL COMMENT 'Meal plan details',
  `transportation_details` text DEFAULT NULL COMMENT 'Transportation information',
  `booking_deadline` int(11) DEFAULT 7 COMMENT 'Days before tour to book',
  `refund_policy` text DEFAULT NULL COMMENT 'Refund policy details',
  `emergency_contact` varchar(100) DEFAULT NULL COMMENT 'Emergency contact information',
  `tour_guide_info` text DEFAULT NULL COMMENT 'Information about tour guides',
  `special_offers` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Special offers and discounts' CHECK (json_valid(`special_offers`)),
  `seasonal_pricing` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Seasonal price variations' CHECK (json_valid(`seasonal_pricing`)),
  `group_discounts` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Group size discounts' CHECK (json_valid(`group_discounts`)),
  `addon_services` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Additional services available' CHECK (json_valid(`addon_services`)),
  `safety_measures` text DEFAULT NULL COMMENT 'Safety protocols and measures',
  `insurance_info` text DEFAULT NULL COMMENT 'Insurance requirements and options',
  `cultural_notes` text DEFAULT NULL COMMENT 'Cultural etiquette and tips',
  `weather_info` text DEFAULT NULL COMMENT 'Weather conditions and clothing advice',
  `local_customs` text DEFAULT NULL COMMENT 'Local customs and traditions',
  `photography_policy` text DEFAULT NULL COMMENT 'Photography guidelines',
  `sustainability_info` text DEFAULT NULL COMMENT 'Eco-friendly and sustainability practices',
  `accessibility_info` text DEFAULT NULL COMMENT 'Accessibility accommodations',
  `tour_tags` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Tags for filtering and search' CHECK (json_valid(`tour_tags`)),
  `meta_title` varchar(200) DEFAULT NULL COMMENT 'SEO meta title',
  `meta_description` text DEFAULT NULL COMMENT 'SEO meta description',
  `share_url` varchar(500) DEFAULT NULL COMMENT 'Shareable tour URL for advisors',
  `advisor_commission_rate` decimal(5,2) DEFAULT 10.00 COMMENT 'Commission rate for advisors',
  `mca_commission_rate` decimal(5,2) DEFAULT 5.00 COMMENT 'Commission rate for MCAs',
  `booking_count` int(11) DEFAULT 0 COMMENT 'Total number of bookings',
  `average_rating` decimal(3,2) DEFAULT 0.00 COMMENT 'Average customer rating',
  `review_count` int(11) DEFAULT 0 COMMENT 'Number of reviews',
  `last_booked_date` timestamp NULL DEFAULT NULL COMMENT 'Last booking date',
  `popularity_score` int(11) DEFAULT 0 COMMENT 'Calculated popularity score',
  `video_url` varchar(500) DEFAULT NULL COMMENT 'Tour promotional video URL',
  `virtual_tour_url` varchar(500) DEFAULT NULL COMMENT '360° virtual tour URL',
  `brochure_url` varchar(500) DEFAULT NULL COMMENT 'Downloadable brochure URL',
  `terms_conditions` text DEFAULT NULL COMMENT 'Tour specific terms and conditions'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tours`
--

INSERT INTO `tours` (`id`, `name`, `slug`, `description`, `long_description`, `destination`, `destination_country`, `country_id`, `region_id`, `category`, `price`, `base_price`, `duration`, `duration_days`, `max_participants`, `min_age`, `min_participants`, `image_url`, `gallery_images`, `images`, `cover_image`, `gallery`, `itinerary`, `included_services`, `excluded_services`, `meeting_point`, `departure_time`, `return_time`, `inclusions`, `exclusions`, `requirements`, `available_dates`, `status`, `featured`, `created_by`, `created_at`, `updated_at`, `detailed_description`, `highlights`, `difficulty_level`, `best_time_to_visit`, `what_to_bring`, `cancellation_policy`, `tour_type`, `languages`, `age_restriction`, `physical_requirements`, `accommodation_type`, `meal_plan`, `transportation_details`, `booking_deadline`, `refund_policy`, `emergency_contact`, `tour_guide_info`, `special_offers`, `seasonal_pricing`, `group_discounts`, `addon_services`, `safety_measures`, `insurance_info`, `cultural_notes`, `weather_info`, `local_customs`, `photography_policy`, `sustainability_info`, `accessibility_info`, `tour_tags`, `meta_title`, `meta_description`, `share_url`, `advisor_commission_rate`, `mca_commission_rate`, `booking_count`, `average_rating`, `review_count`, `last_booked_date`, `popularity_score`, `video_url`, `virtual_tour_url`, `brochure_url`, `terms_conditions`) VALUES
(40, '1-Day Classic City Tour', '1-day-classic-city-tour', 'A full-day immersion into Rwanda’s powerful history, vibrant culture, and artistic renaissance. This curated experience takes travelers from the Kigali Genocide Memorial to the Kandt House Museum,', NULL, 'Kigali City', 'Rwanda', 10, NULL, 'cultural tours', 0.00, 0.00, '1 days', 1, 50, 0, 2, 'uploads/tours/40_main_1764420248_9898.png', NULL, '[\"uploads\\/tours\\/40_main_1764420248_9898.png\",\"uploads\\/tours\\/40_cover_1764420248_1928.png\"]', 'uploads/tours/40_cover_1764420248_1928.png', '[\"uploads\\/tours\\/40_gallery_0_1764420248_4920.png\",\"uploads\\/tours\\/40_gallery_1_1764420248_1640.png\",\"uploads\\/tours\\/40_gallery_0_1765874572_7282.jpg\"]', '[{\"day\":\"1\",\"title\":\"Classical City Tour\",\"activities\":\"Morning \\u2013 History & Culture\\r\\n09:00 \\u2013 Pick-up from hotel and tour briefing\\r\\nVisit the Kigali Genocide Memorial for a profound understanding of Rwanda\\u2019s history\\r\\nExplore Nyamirambo, Kigali\\u2019s liveliest neighborhood\\r\\nWalk through Kimironko Market to experience local produce, crafts, and daily life\\r\\n\\r\\nAfternoon \\u2013 Art, City Views & Local Flavor\\r\\nLunch at a local Rwandan restaurant (traditional cuisine tasting)\\r\\nVisit Inema Arts Center to enjoy contemporary Rwandan art\\r\\nDrive up to Mount Kigali for panoramic city views and photo moments\\r\\nScenic city drive through key landmarks and cultural districts\\r\\n\\r\\nOptional Evening Experience (2\\u20133 hours)\\r\\nGuided Kigali by Night drive\\r\\nOptional dinner stop at a popular rooftop or local restaurant\"}]', NULL, NULL, NULL, NULL, NULL, '[\"Professional FYT Tour Guide (English\\/French)\\r\",\"Air-conditioned transport for the full day\\r\",\"All entry fees:\\r\",\"Kigali Genocide Memorial\\r\",\"Kandt House Museum\\r\",\"Inema Arts Center\\r\",\"Premium lunch (main meal + 1 drink)\\r\",\"Bottled water (minimum 2 per guest)\\r\",\"Visit to Kimironko Market with assistance\\r\",\"Mount Kigali Viewpoint access\\r\",\"Sundowner cocktail or mocktail at a rooftop venue\\r\",\"Dinner + Cultural Show (3-course meal + live performance)\\r\",\"Hotel pick-up and drop-off\\r\",\"Photography assistance throughout the day\\r\",\"FYT onsite support and tour coordination\"]', '[\"Alcoholic beverages not included in the group package\\r\",\"Additional food orders beyond the set lunch\\/dinner menus\\r\",\"Personal shopping at Kimironko Market\\r\",\"Premium or private artist interactions (optional upgrade)\\r\",\"Tips and gratuities\\r\",\"Travel insurance\\r\",\"Any services not specifically listed under Inclusions\"]', '', NULL, 'active', 0, 1, '2025-11-29 12:44:08', '2025-12-16 08:43:43', 'A full-day immersion into Rwanda’s powerful history, vibrant culture, and artistic renaissance. This curated experience takes travelers from the Kigali Genocide Memorial to the Kandi House Museum, followed by a creative journey through the renowned Inema Arts Center. Guests enjoy a premium lunch, explore the colorful Kimironko Market, and capture panoramic views from Mount Kigali. The day concludes with sunset cocktails on a rooftop overlooking the city and an elegant cultural dinner show featuring traditional Rwandan dance and music. This is Kigali’s most complete heritage experience—refined, meaningful, and unforgettable.', '[\"Visit the Kigali Genocide Memorial for a powerful historical experience\\r\",\"Discover contemporary Rwandan creativity at Inema Arts Center\\r\",\"Shop and interact with locals at the vibrant Kimironko Market\\r\",\"Relax with rooftop sundowner cocktails overlooking the Kigali skyline\\r\",\"Explore Rwanda\\u2019s natural and colonial history at the Kandi House Museum\\r\",\"Enjoy a curated lunch at a premium Kigali restaurant\\r\",\"Capture panoramic city views from Mount Kigali Viewpoint\\r\",\"Experience a traditional Rwandan cultural dinner show with live performances\"]', 'easy', 'summer time', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(41, '5 days memorable Rwanda safari', '5-days-memorable-rwanda-safari', 'Embark on a 5 days memorable Rwanda safari that offers you an incredible opportunity to explore the rich biodiversity, stunning landscapes and unforgettable Gorilla Trekking experiences in Rwanda. Aside from exploring the beauty of Kigali City with its rich history. ', NULL, 'Southern', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '5 days', 5, 45, 0, 2, 'uploads/tours/41_main_1765875292_5936.jpg', NULL, '[\"uploads\\/tours\\/41_main_1765875292_5936.jpg\",\"uploads\\/tours\\/41_cover_1764421178_3050.png\"]', 'uploads/tours/41_cover_1764421178_3050.png', '[\"uploads\\/tours\\/41_gallery_0_1764421178_9542.png\",\"uploads\\/tours\\/41_gallery_1_1764421178_7753.jpg\"]', '[{\"day\":\"1\",\"title\":\"Transfer to Musanze, Canoeing near Volcanoes N.P. and Ellen DeGeneres visit.\",\"activities\":\"Your safari starts with a pickup from Kigali International Airport or from your accommodation in Kigali and continues with a scenic road trip to Musanze where you will get to enjoy your first activity of canoeing, as you paddle along the Musanze River, You are treated to breathtaking views of lush green shorelines. After this beautiful experience you will get the time to enjoy a delicious lunch and proceed with checking in to your accommodation near the volcanoes national park, get the time to unwind before a visit at the Ellen DeGeneres Campus in the afternoon to learn more about the Gorilla conservation efforts and know more about their behaviors which will increase your excitement for the Gorilla trekking experience.\"},{\"day\":\"2\",\"title\":\"Mountain Gorilla trekking experience.\",\"activities\":\"On this day, you will wake up early, enjoy your breakfast, and then head to the park headquarters for a briefing, where you will be allocated to a gorilla trekking group based on your fitness level and preferences. Now it\\u2019s time to start the most adventurous and exhilarating trek. The trek can last anywhere from 30 minutes to several hours, depending on the location of the gorillas. Once located, trekkers are allowed to spend one hour observing the gorillas. This intimate encounter provides an opportunity to witness their behavior up close as you watch them play, feed, and interact with their family group. After this wonderful experience, you will have the rest of the day to relax and prepare for the next adventure.\"},{\"day\":\"3\",\"title\":\"Golden Monkey Trekking experience and transfer to Akagera National Park for sunset boat ride.\",\"activities\":\"After an early rise and breakfast, your trekking experience begins with a briefing at the park headquarters, where participants learn about the rules and guidelines for interacting with these primates. Following the briefing, visitors are led into the forest by experienced guides who help track down the Golden Monkey. Once located, trekkers are allowed to interact with them for one hour, witnessing their behavior up close as they swing through bamboo trees and forage for food. After this amazing experience, you will have lunch and then embark on a scenic road trip to Akagera National Park. Upon your arrival, the park\\u2019s guide will provide a safety briefing and instructions before boarding the boat. The Sunset boat tour typically lasts about an hour on Lake Ihema, allowing you to enjoy stunning views of the lake where you will get the chance to spot animals like Hippopotamus, crocodiles, different types of birds and by chance you might spot elephants and some antelopes frequenting the Shores. After completing the boat ride, you will then be transferred to your accommodation inside Akagera National Park.\"},{\"day\":\"4\",\"title\":\"Full Day Game Drive in Akagera National Park (Wildlife).\",\"activities\":\"This immersive experience allows you to explore the diverse wildlife and stunning landscapes of the park over an extended period. The drive typically lasts for a full day, providing ample time to observe various animal species, including the Big Five, which consists of lions, elephants, buffaloes, leopards and rhinoceroses. After this wonderful experience, you will be transferred back to Kigali for dinner and overnight.\"},{\"day\":\"5\",\"title\":\"Kigali city tour.\",\"activities\":\"On this day, you will begin with a visit to the Kigali Genocide Memorial, which serves as a solemn tribute to over 250,000 victims of the 1994 genocide against the Tutsi, out of more than 1,000,000 people murdered. After reflecting at the memorial, you will have the opportunity to visit craft shops and explore bustling local markets, such as Kimironko Market. Enjoy a delicious lunch before proceeding with the Fazenda Sengha tour, a beautiful country club located on Mount Kigali which happens to be the tallest mountain in Kigali offering the best views of the city. This offers visitors a unique experience that combines the beauty of nature with activities such as horse riding, quad biking, ziplining, archery, trampoline, and painting. After this recreational visit, the end of your tour has arrived, and you will now be on your way to the airport for your departure or to your accommodation in Kigali.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and greet assistance on arrival.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Professional English or French-speaking driver guide.\\r\",\"Airport pick up and drop off.\\r\",\"Audio guide device at the Kigali Genocide Memorial.\\r\",\"Emergency evacuation insurance.\\r\",\"All Accommodation on a full board basis.\\r\",\"Park entrance fees.\\r\",\"Gorilla Permit.\\r\",\"Golden monkey permit.\\r\",\"All taxes included.\"]', '[\"Luxury alcoholic drinks.\\r\",\"Visa fees.\\r\",\"Gifts and souvenirs.\\r\",\"Tips for local guides and staff.\"]', '', NULL, 'active', 0, 1, '2025-11-29 12:59:37', '2025-12-16 08:54:52', 'Embark on a 5 days memorable Rwanda safari that offers you an incredible opportunity to explore the rich biodiversity, stunning landscapes and unforgettable Gorilla Trekking experiences in Rwanda. Aside from exploring the beauty of Kigali City with its rich history. This tour typically includes visiting two of the most renowned national parks: the Volcanoes National Park and Akagera National Park. Each park provides unique experiences that highlight Rwanda unique wildlife experience, including the majestic Mountain Gorillas and Golden monkey trekking, the iconic Big Five and diverse bird species, you will also get to enjoy a beautiful canoeing experience in Mukungwa River near the Volcanoes National Park, this activity allows you to immerse yourself in nature while enjoying stunning landscapes characterized by lush, greenery and Volcanic Mountains.', '[\"Mountain Gorilla Trekking experience.\\r\",\"Golden Monkey Trekking experience.\\r\",\"Canoeing experience.\\r\",\"Visit Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund.\\r\",\"Embark on a Full-day game drive in Akagera National Park.\"]', 'easy', 'Anytime', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(42, '4 Days Ultimate Gorilla and Golden Monkey Trekking Experience', '4-days-ultimate-gorilla-and-golden-monkey-trekking-experience', 'Experience the magic of Rwanda through Gorilla and Golden Monkey Trekking, where culture, wildlife and stunning landscapes come together. Your adventure begins in Kigali with a visit to the Kigali Genocide Memorial, offering a powerful glimpse into the country history', NULL, 'Northern', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '4 days', 4, 45, 0, 2, 'uploads/tours/42_main_1764421749_2333.jpg', NULL, '[\"uploads\\/tours\\/42_main_1764421749_2333.jpg\",\"uploads\\/tours\\/42_cover_1764421749_5050.png\"]', 'uploads/tours/42_cover_1764421749_5050.png', '[\"uploads\\/tours\\/42_gallery_0_1764421749_7971.png\",\"uploads\\/tours\\/42_gallery_1_1764421749_5169.jpg\"]', '[{\"day\":\"1\",\"title\":\"Kigali Genocide Memorial Visit & Overview of Rwanda History and Conservation.\",\"activities\":\"Your 4 days journey begins in Kigali, Rwanda\\u2019s vibrant capital. Start by visiting the Kigali Genocide Memorial, where you will gain a powerful and poignant insight into the country past. After this emotional experience, continue your journey to Musanze to explore the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund. Here, you will learn about the dedicated efforts toward gorilla conservation, setting the stage for your upcoming trekking experiences.\"},{\"day\":\"2\",\"title\":\"Your 1st Gorilla Trekking experience.\",\"activities\":\"On Day 2 You will embark on your highly anticipated gorilla trekking experience. Led by expert guides, you will hike through the beautiful Volcanoes National Park in search of the rare mountain gorillas. This once-in-a-lifetime experience offers you the chance to witness these lively primates in their natural habitat, creating unforgettable memories.\"},{\"day\":\"3\",\"title\":\"Your 2nd Gorilla Trekking and Cultural Immersion.\",\"activities\":\"On Day 3 You will start with another gorilla trekking experience, where You will get to visit a different family, offering a unique opportunity to further immerse yourself in Rwanda wilderness and wildlife. In the afternoon, visit Iby\\u2019iwacu culture Village (Gorilla Guardians Village), where you will experience local culture firsthand. Engage with the community, discover traditional Rwandan life and gain a deeper appreciation of the country\\u2019s vibrant heritage.\"},{\"day\":\"4\",\"title\":\"Golden Monkey Trekking Experience and Transfer back to Kigali.\",\"activities\":\"Conclude your tour with Golden Monkey trekking experience. These rare primates, known for their playful behavior, are found in the same park as the gorillas. After this exciting trek, make your way back to Kigali, reflecting on the incredible natural beauty, wildlife and rich cultural experiences you have enjoyed throughout your journey.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and greet assistance on arrival.\\r\",\"Gorilla trekking Permit.\\r\",\"Golden monkey trekking permit.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Audio guide device at the Kigali Genocide Memorial.\\r\",\"Emergency evacuation Insurance.\\r\",\"Accommodation on full board basis.\\r\",\"All taxes included.\"]', '[\"Luxury alcoholic drinks.\\r\",\"Visa fees.\\r\",\"Gifts and souvenirs.\\r\",\"Tips for local guides and staff.\"]', '', NULL, 'active', 0, 1, '2025-11-29 13:09:09', '2025-12-16 08:48:52', 'Experience the magic of Rwanda through Gorilla and Golden Monkey Trekking, where culture, wildlife and stunning landscapes come together. Your adventure begins in Kigali with a visit to the Kigali Genocide Memorial, offering a powerful glimpse into the country history. From there, head to Musanze to explore the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund, where you will gain insight into the efforts of gorilla conservation in preparation for your gorilla trekking experience on Days 2 and 3 where you will get to visit two different families to gain a higher Gorilla trekking experience in their natural habitat. On day 3 you will also get the chance to immerse yourself in local life with a visit to Iby’Iwacu Village (Gorilla Guardians Village). Conclude by setting off on a thrilling Golden Monkey trekking adventure before making your way back to Kigali, leaving with unforgettable memories of Rwanda’s natural beauty and vibrant cultural heritage.', '[\"Visit Kigali Genocide Memorial.\\r\",\"Visit Ellen DeGeneres Campus by Dian Fossey Fund.\\r\",\"Experience Mountain Gorilla Trekking Twice by visiting two different families.\\r\",\"Embark on a Golden Monkey trekking experience.\"]', 'easy', 'December to February', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(43, '7 days of an unforgettable Safari Adventure', '7-days-of-an-unforgettable-safari-adventure', 'Experience 7 days of an unforgettable Safari Adventure including city tour, featuring the Kigali Genocide Memorial, Campaign Against Genocide Museum, the vibrant Kimironko Market, and the tranquil Nyanza Eco Park, followed by a relaxing evening at a hotel.', NULL, 'Northern', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '7 days', 7, 50, 0, 3, 'uploads/tours/43_main_1764427348_4421.jfif', NULL, '[\"uploads\\/tours\\/43_main_1764427348_4421.jfif\",\"uploads\\/tours\\/43_cover_1764427348_9919.png\"]', 'uploads/tours/43_cover_1764427348_9919.png', '[\"uploads\\/tours\\/43_gallery_0_1764427348_5554.jpg\",\"uploads\\/tours\\/43_gallery_1_1764427348_8546.png\"]', '[{\"day\":\"1\",\"title\":\"Kigali City Tour.\",\"activities\":\"Start your journey with a visit to the Kigali Genocide Memorial site, which serves as solemn tribute to over 250,000 victims of the 1994 genocide against the Tutsi, out of 1,000,000 people murdered. After reflecting at the memorial, guests will be transferred to the Campaign Against Genocide Museum, located within Rwanda\\u2019s Parliament. This museum highlights the strategic efforts of the Rwanda Patriotic Army to stop the genocide and rescue survivors. Through archival footage, testimonies, and historical artifacts, visitors gain insight into the bravery, sacrifice, and leadership that shaped Rwanda\\u2019s rebirth continue with a visit to Kimironko local market, Kigali\\u2019s largest and busiest local market where community members come together to buy, sell and socialise. In the after lunch explore nature at Nyanza Eco Park, a serene urban oasis in Kigali where biodiversity thrives amidst scenic trails, recreational ponds, and lush gardens, offering a tranquil escape for both locals and tourists. followed by a restful evening at your accommodation.\"},{\"day\":\"2\",\"title\":\"Canoeing and visiting Ellen DeGeneres Campus.\",\"activities\":\"Embark on an exciting canoeing adventure in Mukungwa river near the Volcanoes National Park, followed by a visit to the Ellen DeGeneres Campus by Dian Fossey Gorilla fund, where you will get to learn more about the conservation efforts dedicated to these magnificent creatures and learn more about their behaviors to better prepare for your Gorilla trekking tour ahead. After this educational visit, Check in to your accommodation near the Volcanoes National park for dinner and overnight.\"},{\"day\":\"3\",\"title\":\"Gorilla Trekking and visit Iby\'Iwacu culture village (Gorilla Guardians Village).\",\"activities\":\"Embark on a gorilla trekking experience where you will experience a face-to-face encounter with these lively primates and spend one hour interacting with them in their natural habitat, then dive into Rwanda\\u2019s rich traditions with a visit to the Iby\'Iwacu Cultural Village to learn about Rwanda\\u2019s rich culture history through dances and music, culinary and other activities that highlight traditional Rwandan life.\"},{\"day\":\"4\",\"title\":\"Golden Monkey Trekking and visit Ibere rya Bigogwe.\",\"activities\":\"Embark on an exciting Golden Monkey trekking in their natural habitat, trekkers are allowed to interact with them for one hour, witnessing their behaviour up close as they swing through the bamboo trees and forage for food. followed by an exploration of the scenic Ibere rya Bigogwe. A well known landmark in the region that offers stunning views and fun activities like milking cows, walking the pastures, playing games and dances. Conclude your adventure with a serene overnight stay in the beautiful city of Rubavu.\"},{\"day\":\"5\",\"title\":\"Kivu Belt Exploration and Gisakura Tea Plantation Tour.\",\"activities\":\"Explore the Kivu Belt offering beautiful views of lake Kivu as you continue on your way to Nyungwe National Park. Once arrived, visit the Gisakura Tea Plantation estate, nestled on the edge of Nyungwe National Park, where lush green hills meet vibrant tea fields. There you can experience the beauty and tranquillity of Rwanda\\u2019s landscapes.\"},{\"day\":\"6\",\"title\":\"Chimpanzee Trekking and Canopy Walkway.\",\"activities\":\"On Day 6, enjoy chimpanzee tracking experience through Nyungwe National Park, watch these primates as they swing and interact in their natural habitat, then later in the afternoon embark on the breathtaking canopy walk for an unforgettable experience and panoramic views of the forest from above the ground.\"},{\"day\":\"7\",\"title\":\"Visit King\\u2019s Palace Museum and Return to Kigali.\",\"activities\":\"Conclude your journey with immersing yourself in Rwanda\\u2019s rich heritage with King\\u2019s palace museum where you will explore the royal monarchy and culture traditions, you will then continue your road trip back to Kigali, once in Kigali you will visit different craft shops where you will get to shop for some souvenirs, ensuring you return home with incredible memories.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and Greet assistance on arrival.\\r\",\"Gorilla and Golden monkey trekking Permit.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Audio guide device at the Kigali Genocide Memorial.\\r\",\"Chimpanzee trekking permit.\\r\",\"Park entrance fees.\\r\",\"Accommodation on full board basis.\\r\",\"All activities mentioned above.\\r\",\"Airport pick up and drop off.\\r\",\"Emergency evacuation Insurance.\\r\",\"All taxes included.\"]', '[\"Visa fees.\\r\",\"Personal expenses.\\r\",\"Tips for guides and staff.\\r\",\"Luxury alcoholic drinks.\\r\",\"Gifts and souvenirs.\"]', '', NULL, 'active', 0, 1, '2025-11-29 14:39:36', '2025-12-16 08:51:53', 'Experience 7 days of an unforgettable Safari Adventure including city tour, featuring the Kigali Genocide Memorial, Campaign Against Genocide Museum, the vibrant Kimironko Market, and the tranquil Nyanza Eco Park, followed by a relaxing evening at a hotel. Day two takes you to Musanze for a thrilling canoeing adventure and a visit to the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund. On day three, you will experience gorilla trekking and immerse yourself in local traditions at the Iby\'Iwacu Cultural Village (Gorilla Guardians Village). Day four includes golden monkey trekking, exploring Ibere rya Bigogwe, and an overnight stay in Rubavu. On day five, you will explore the Kivu Belt and wander through the lush Sorwathe Tea Plantation, while day six offers a chimpanzee trekking in Nyungwe Forest, followed by the Canopy Walkway. The journey concludes on day seven with a scenic drive back to Kigali, visit the King’s Palace Museum, and shopping for some souvenirs, ensuring you return home with incredible memories.', '[\"Gorilla and Golden Monkey trekking experience.\\r\",\"Exploring Ibere rya Bigogwe.\\r\",\"Visit Iby\'Iwacu Cultural Village (Gorilla Guardians Village).\\r\",\"Visit Ellen DeGeneres Campus by Dian Fossey.\\r\",\"Chimpanzee tracking in Nyungwe Forest.\\r\",\"Canopy walkway experience in Nyungwe National Park.\\r\",\"Kigali city tour.\"]', 'moderate', 'Anytime', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(45, '5-Days Gorilla naming', '5-days-gorilla-naming', 'Experience Rwanda’s iconic Gorilla Naming Ceremony (Kwita Izina) with a memorable 5-day adventure combining conservation, culture, and wildlife. This tour takes you to Volcanoes National Park for golden monkey trekking or a scenic nature walk, immersive cultural encounters, and a full day at the Kwita Izina celebration where newborn mountain gorillas receive their names. A perfect blend of ceremony, exploration, and breathtaking mountain landscapes.\r\n', NULL, 'Kinigi-Musanze', 'Rwanda', 10, NULL, 'cultural tours', 0.00, 0.00, '5 days', 5, 50, 0, 2, 'uploads/tours/45_main_1764669685_2607.png', NULL, '[\"uploads\\/tours\\/45_main_1764669685_2607.png\",\"uploads\\/tours\\/45_cover_1764669685_6034.jpg\",\"uploads\\/tours\\/45_gallery_0_1764755790_1095.jpg\"]', 'uploads/tours/45_cover_1764669685_6034.jpg', '[\"uploads\\/tours\\/45_gallery_0_1764752295_3035.jpg\",\"uploads\\/tours\\/45_gallery_0_1764753059_2050.jpg\",\"uploads\\/tours\\/45_gallery_0_1764755790_1095.jpg\"]', '[{\"day\":\"1\",\"title\":\" Arrival in Kigali \\u2013 City Tour & Fine Dining\",\"activities\":\"Day 1: Arrival in Kigali \\u2013 City Tour & Fine Dining\\r\\n    \\u2022 Arrival at Kigali International Airport, warm welcome by FYT representative.\\r\\n    \\u2022 Private transfer to a luxury boutique hotel (e.g., Kigali Serena Hotel or The Retreat).\\r\\n    \\u2022 Afternoon Kigali City Tour: Kigali Genocide Memorial, Inema Arts Center, local craft markets.\\r\\n    \\u2022 Fine dining experience at a top Kigali restaurant.\\r\\n    \\u2022 Overnight stay in Kigali.\\r\\n\"},{\"day\":\"2\",\"title\":\" Kigali \\u2013 Musanze (Volcanoes National Park)\",\"activities\":\"    \\u2022 Scenic 2.5-hour private drive to Musanze with stopovers for photography and coffee tasting.\\r\\n    \\u2022 Check-in at Bisate Lodge \\/ Five Volcanoes Boutique Hotel \\/ Sabyinyo Silverback Lodge.\\r\\n    \\u2022 Afternoon: Cultural village experience with Iby\\u2019Iwacu Cultural Village \\u2013 traditional dances, local brewing, and history of Rwanda\\u2019s heritage.\\r\\n    \\u2022 Evening relaxation with lodge\\u2019s spa treatment and bonfire.\\r\\n    \\u2022 Overnight in Musanze.\"},{\"day\":\"3\",\"title\":\" Gorilla Trekking Adventure\",\"activities\":\"    \\u2022 Early breakfast & briefing at Volcanoes National Park HQ.\\r\\n    \\u2022 Exclusive Gorilla Trekking experience (private guide & porter support).\\r\\n    \\u2022 One magical hour with the gorillas.\\r\\n    \\u2022 Champagne picnic lunch in the park.\\r\\n    \\u2022 Return to lodge for relaxation.\\r\\n    \\u2022 Optional evening walk to twin lakes Burera & Ruhondo.\\r\\n    \\u2022 Overnight in Musanze.\\r\\n\\r\\nDay 4: Kwita Izina \\u2013 Gorilla Naming Ceremony\\r\\n    \\u2022 Attend the Kwita Izina Ceremony (annual conservation event where baby gorillas are given names).\\r\\n    \\u2022 Enjoy cultural performances, speeches, and conservation showcases.\\r\\n    \\u2022 Private networking opportunities with conservationists, celebrities, and dignitaries.\\r\\n    \\u2022 Afternoon relaxation or optional helicopter scenic flight over the Virunga volcanoes.\\r\\n    \\u2022 Overnight in Musanze.\"},{\"day\":\"4\",\"title\":\" Kwita Izina \\u2013 Gorilla Naming Ceremony\",\"activities\":\"    \\u2022 Attend the Kwita Izina Ceremony (annual conservation event where baby gorillas are given names).\\r\\n    \\u2022 Enjoy cultural performances, speeches, and conservation showcases.\\r\\n    \\u2022 Private networking opportunities with conservationists, celebrities, and dignitaries.\\r\\n    \\u2022 Afternoon relaxation or optional helicopter scenic flight over the Virunga volcanoes.\\r\\n    \\u2022 Overnight in Musanze.\"},{\"day\":\"5\",\"title\":\"Return to Kigali \\u2013 Departure\",\"activities\":\"    \\u2022 Morning nature walk or lodge leisure.\\r\\n    \\u2022 Scenic drive back to Kigali.\\r\\n    \\u2022 Last-minute shopping at Kigali Craft Market.\\r\\n    \\u2022 Drop-off at Kigali International Airport for departure.\"}]', NULL, NULL, NULL, NULL, NULL, '[\" Luxury accommodation (5-star lodges & hotels)\\r\",\"\\u2714\\ufe0f All meals (breakfast, lunch, dinner)\\r\",\"\\u2714\\ufe0f Private transfers & English\\/French-speaking guide\\r\",\"\\u2714\\ufe0f Kwita Izina entry & VIP seating\\r\",\"\\u2714\\ufe0f Cultural & city experiences\\r\",\"\\u2714\\ufe0f Bottled water, WiFi on board\"]', '[\"International flights\\r\",\"Gorilla trekking permit\\r\",\"Travel insurance\\r\",\"Personal expenses\\r\",\"Optional activities\\r\",\"Visa fees\"]', 'Valid passport/ID\r\nYellow fever certificates\r\n', NULL, 'active', 0, 1, '2025-12-02 07:43:08', '2025-12-03 09:56:30', '', '[\"Attend the Kwita Izina Gorilla Naming Ceremony in Volcanoes National Park\\r\",\"Witness newborn baby gorillas receive their official names\\r\",\"Guided visit to Volcanoes National Park with conservation experts\\r\",\"Optional Golden Monkey Trekking or nature walk\\r\",\"Explore Iby\\u2019Iwacu Cultural Village for authentic Rwandan traditions\\r\",\"Scenic drives through the Virunga Mountain ranges\\r\",\"Insightful conservation talks and community engagement sessions\\r\",\"Enjoy local cuisine and cultural performances\\r\",\"Visit to Musanze town and local artisan markets\\r\",\"Professional guide support throughout the entire tour\"]', 'easy', 'Early September', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(48, '5 days adventure in Rwanda', '5-days-adventure-in-rwanda', 'Experience the journey of a lifetime with a 5 days adventure in Rwanda, including an unforgettable gorilla trekking experience. Begin with a guided tour of Kigali, including a visit to the Kigali Genocide Memorial, Nyanza Eco Park, and Nyabugogo Women’s Center.', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '5 days', 5, 50, 0, 2, 'uploads/tours/48_main_1765363844_3749.png', NULL, '[\"uploads\\/tours\\/48_main_1765363844_3749.png\",\"uploads\\/tours\\/48_cover_1765363844_9965.png\"]', 'uploads/tours/48_cover_1765363844_9965.png', '[\"uploads\\/tours\\/48_gallery_0_1765363844_8746.png\",\"uploads\\/tours\\/48_gallery_1_1765363844_1674.png\"]', '[{\"day\":\"1\",\"title\":\"Kigali City Tour.\",\"activities\":\"Discover Kigali and the vibrant culture of Rwanda on a guided city tour. Visit the Kigali Genocide memorial, a place of remembrance dedicated to the victims of the 1994 Genocide against the Tutsi in Rwanda. continue with a visit to Nyanza Eco Park, a biodiversity park where visitors get to enjoy nature while contributing to conservation. and Nyabugogo Women\\u2019s Center. This centre supports women\\u2019s livelihoods while educating visitors about traditional cooking, craft making, and more,Sleep over to Musanze(North)\"},{\"day\":\"2\",\"title\":\"Golden Monkey and Visit Ellen DeGeneres Campus.\",\"activities\":\"On this day after an early briefing at the Volcanoes National Park headquarter, Enjoy an unforgettable encounter with the playful golden monkeys in their natural habitat. Afterwards Explore the Ellen DeGeneres Campus, where you will educate yourself about the conservation efforts dedicated to The Gorillas and learn more about their behavior. This educational visit will increase your excitement for the next adventure.\"},{\"day\":\"3\",\"title\":\"Gorilla Trekking in Volcanoes National Park.\",\"activities\":\"Experience a once-in-a-lifetime gorilla trekking experience in the heart of Volcanoes National Park. Get up close with the majestic mountain gorilla in their natural habitat. where you will get to spend one hour with them. This intimate encounter gives the opportunity to witness their behavior up close as you watch them play, feed and interact.\"},{\"day\":\"4\",\"title\":\"Another Gorilla Trekking for Ultra Experience.\",\"activities\":\"Embark on a second thrilling trek to encounter the majestic mountain gorillas in Volcanoes National Park for the second time. This time you will get to visit a different family of the Gorillas. This will allow you to enhance your connection with these incredible creatures in their natural habitat.\"},{\"day\":\"5\",\"title\":\"Canoeing and Back to Kigali.\",\"activities\":\"Embark a thrilling canoeing experience in Mukungwa river near the Volcanoes National Park, navigating the water while enjoying the lush greenery hills and volcanic mountain views for an unforgettable experience. proceed with a scenic road trip back to Kigali to explore the fascinating Inganzo Museum of Art. Finish the day with shopping for souvenirs before heading to the airport\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and Greet assistance on arrival.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Audio guide device at the Kigali Genocide Memorial.\\r\",\"Gorilla and Golden monkey trekking Permit.\\r\",\"Accommodation for 4 nights on full board basis.\\r\",\"Airport pick up and drop off.\\r\",\"Emergency evacuation insurance.\\r\",\"Park entrance fees.\\r\",\"All taxes included.\"]', '[\"Visa fees.\\r\",\"Personal expenses.\\r\",\"Tips for guides and staff.\\r\",\"Luxury alcoholic drinks.\\r\",\"Gifts and souvenirs.\"]', '', NULL, 'active', 0, 1, '2025-12-04 08:34:16', '2025-12-15 09:21:38', 'Experience the journey of a lifetime with a 5 days adventure in Rwanda, including an unforgettable gorilla trekking experience. Begin with a guided tour of Kigali, including a visit to the Kigali Genocide Memorial, Nyanza Eco Park, and Nyabugogo Women’s Center. On Day 2, transfer to Musanze for an unforgettable experience with golden monkeys in their natural habitat, followed by a visit to the Ellen DeGeneres Campus. On Day 3, embark on a thrilling Mountain gorilla trekking experience. Day 4 offers another thrilling gorilla trekking experience in the Volcanoes National Park. Conclude your adventure on Day 5 with canoeing experience, followed by a return to Kigali for a visit at Inganzo Museum of Art. Afterward, enjoy shopping for souvenirs before heading to the airport. Embrace the adventure, discover Rwanda breathtaking beauty, and create memories that will last a lifetime.', '[\"Gorilla trekking in Volcanoes National Park \\\"2 times\\\" for more experience.\\r\",\"Golden Monkey Trekking experience.\\r\",\"Visit the Kigali Genocide Memorial\\r\",\"Kigali City Tour.\\r\",\"Visit the Ellen DeGeneres Campus by Dian Fossey Fund.\\r\",\"Canoeing experience.\\r\",\"Kigali Sightseeing and Shopping.\"]', 'easy', 'Anytime ', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(49, '13 days adventure safari through Mountain Gorilla Trekking Adventure and Rwanda Community Safari', '13-days-adventure-safari-through-mountain-gorilla-trekking-adventure-and-rwanda-community-safari', 'Experience our ultimate 13 days adventure safari through Mountain Gorilla Trekking, Adventure and Rwanda Community Safari', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '13 days', 13, 30, 0, 2, 'uploads/tours/49_main_1765873768_7617.jpg', NULL, '[\"uploads\\/tours\\/49_main_1765873768_7617.jpg\",\"uploads\\/tours\\/49_cover_1765874289_7579.jpg\"]', 'uploads/tours/49_cover_1765874289_7579.jpg', '[\"uploads\\/tours\\/49_gallery_0_1765873768_8758.jpg\",\"uploads\\/tours\\/49_gallery_0_1765874289_1906.jpg\",\"uploads\\/tours\\/49_gallery_1_1765874289_1919.jpg\"]', '[{\"day\":\"1\",\"title\":\"Arrival, Accommodation Check-in and Explore Kigali.\",\"activities\":\"Itineraries:\\r\\nDay 1: Arrival, Accommodation Check-in and Explore Kigali.\\r\\nUpon arrival in Kigali, you will be warmly welcomed by Forever Young Tour\\u2019s driver guide at Kigali International Airport. You will then be transferred to your accommodation for check-in. After a smooth check-in process, you will begin exploring the vibrant city of Kigali on a guided tour.\"},{\"day\":\"2\",\"title\":\"Kigali City Tour.\",\"activities\":\"Start your day with a Kigali City tour, exploring its vibrant culture and history. Visit the Kigali Genocide Memorial site to learn about Rwanda\\u2019s 1994 Genocide against the Tutsi, Then, head to the Kimironko Local Market to sample fresh products and shop for unique crafts. Afterward, discover the scenic Fazenda Sengha, a beautiful country club located on Mount Kigali that offers visitors a unique experience that combines the beauty of nature with activities like horse riding, quad biking, ziplining, archery and painting.\"},{\"day\":\"3\",\"title\":\"Transfer to Musanze for visit the Ellen DeGeneres Campus and canoeing experience.\",\"activities\":\"After breakfast, transfer from Kigali to the northern part of Rwanda in Musanze, for a canoeing experience in the Mukungwa River near the Volcanoes National Park. Later after lunch enjoy a tour of the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund, and learn more about gorillas that highlight the ongoing conservation efforts and community initiatives aimed at protecting gorillas.\"},{\"day\":\"4\",\"title\":\"Mountain Gorilla Trekking in Volcanoes National Park.\",\"activities\":\"On the fourth day, experience an exhilarating day of gorilla trekking in Volcanoes National Park. Guided by experienced park guides, you will hike through lush forests to observe these magnificent creatures in their natural habitat, creating unforgettable memories as you spend time with them. You are given a short briefing before the trek and are assigned a guide and a family to visit. At your starting point, there will be available porters who will be at your service in case you need help or are tired during your trek. This is to ensure that your trek is completed successfully.\"},{\"day\":\"5\",\"title\":\"Golden Monkey Trekking, visit Bigogwe and transfer to Rubavu.\",\"activities\":\"You will start early in the morning with breakfast before heading to Volcanoes National Park for Golden Monkey Trekking. Arrive at the park headquarters by 7:00 AM for a briefing on the trek. The golden monkeys, known for their striking golden fur, are typically found in the bamboo forest at the base of the Volcanoes National Park. After that, you will transfer to Bigogwe, which is a tourist area renowned for its stunning natural beauty with lush green pastures, rolling hills and stunning views around every corner. Here, you can explore the surroundings and perhaps interact with local communities to learn more about their way of life. Following your visit to Bigogwe, you will continue your journey to Rubavu for a relaxing evening.\"},{\"day\":\"6\",\"title\":\"Lake Kivu and a visit to Hot Springs (Amashyuza).\",\"activities\":\"After having breakfast you will start your tour in Lake Kivu, where you can enjoy a scenic boat tour to explore its stunning landscapes. Lake Kivu is known for its clear waters and lack of dangerous wildlife, which is perfect for relaxing and taking in the beautiful surroundings. After your boat excursion, you can spend some time at the lake, where you can swim or simply relax on the sandy shores. In the afternoon, you will head to the Hot Springs (Amashyuza) located nearby. Here, you can soak in the natural hot springs, known for their therapeutic properties. Overnight stay at Lake Kivu Serena Hotel.\"},{\"day\":\"7\",\"title\":\"Transfer from Rubavu to Karongi & Napoleon Island.\",\"activities\":\"Begin your day with a healthy breakfast, check out of your accommodation then proceed with a scenic transfer from Rubavu to Karongi. Upon arrival, check in to your accommodation and unwind by Lake Kivu as you have lunch. Following that, set off on a scenic boat ride across Lake Kivu and visit Napoleon Island, known for its rich bird life and the breathtaking view of stunning landscapes.\"},{\"day\":\"8\",\"title\":\"Transfer from Karongi to Nyungwe National Park & Karamba Waterfall, Gisakura Tea Plantation.\",\"activities\":\"Wake up early, have breakfast then get transferred from Karongi to Nyungwe National Park which is about 2 hours drive. Once you get there you will set on a hike to Karamba Waterfall, in Nyungwe National Park, where you can take in breathtaking views of the forest. Afterward, visit Gisakura Tea Plantation for a guided tour, learning about tea production while strolling through lush fields. Enjoy tea tasting.\"},{\"day\":\"9\",\"title\":\"Chimpanzee trekking and Canopy Walkway in Nyungwe National Park.\",\"activities\":\"Wake up very early, grab your packed breakfast then head to the Park\\u2019s reception for briefing before a guide leads the way to the trek to see the chimpanzees. Once found, you can spend up to one hour observing their behaviours and social interactions. Then after lunch, from there you are given walking sticks to facilitate your trek to Canopy Walkway in Nyungwe National Park, where you will walk high above the forest floor, enjoying breathtaking views of the forest.\"},{\"day\":\"10\",\"title\":\"Transfer to Kigali, on the way visit King\\u2019s Palace Museum.\",\"activities\":\"On your designated day, you will begin with a scenic road trip transfer to Kigali. Along the way, visit the King\\u2019s Palace Museum in Nyanza, where you can explore the reconstructed royal residence and learn about Rwanda\\u2019s monarchy and traditions, as well as the Inyambo cows.\"},{\"day\":\"11\",\"title\":\"Transfer to Akagera National Park.\",\"activities\":\"On your designated day, you will start with a transfer to Akagera National Park, renowned for its diverse wildlife and beautiful landscapes. Upon arrival at Akagera National Park, enjoy a sunset boat ride on Lake Ihema (the second-largest lake in Rwanda). During this scenic cruise, you will spot hippos, crocodiles and a variety of birds, including African fish eagles and kingfishers.\"},{\"day\":\"12\",\"title\":\"Full Day Game Drive in Akagera National Park and Transfer to Kigali.\",\"activities\":\"On your full-day game drive in Akagera National Park, at the beginning of the game drive, be on the lookout to spot wildlife such as elephants, giraffes, lions, and various bird species. Enjoy a picnic lunch in a designated area before continuing your exploration in the afternoon, focusing on different regions of the park to maximize wildlife sightings. After the exciting day, transferred back to Kigali.\"},{\"day\":\"13\",\"title\":\"Shopping for Souvenirs and Gifts.\",\"activities\":\"Enjoy breakfast at your accommodation before checking out. Depending on your flight schedule, you may visit some handcrafts shops for shopping souvenirs, and gifts before transfer to the airport. Concluding the 13-day tour filled with adventure, cultural and community activities.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"Airfares (International flights).\\r\",\"Travel Insurance.\\r\",\"Meet and greet assistance on arrival.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Accommodation 12 Nights on full board basis.\\r\",\"Audio guide device at the Kigali Genocide Memorial.\\r\",\"Park entrance fees.\\r\",\"Gorilla & Golden Monkey Permit.\\r\",\"Gorilla Guardian Village entrance fee.\\r\",\"Kigali sight-seeing tour.\\r\",\"Service of a professional driver-guide.\\r\",\"Airport pick up and drop off.\\r\",\"Emergency evacuation insurance.\\r\",\"All taxes included.\"]', '[\"Visas (Visa fees).\\r\",\"Luxury drinks \\/ Alcoholic drinks not in the group package.\\r\",\"Tips to local guides and staff.\\r\",\"Shopping (Gifts and souvenirs).\\r\",\"Personal expenses.\"]', '', NULL, 'active', 0, 1, '2025-12-04 08:48:07', '2025-12-16 08:49:45', 'Experience our ultimate 13 days adventure safari through Mountain Gorilla Trekking, Adventure and Rwanda Community Safari. After a guided city tour enjoy a scenic road trip to Musanze for the Ellen DeGeneres Campus and a canoeing experience. Experience Mountain Gorilla Trekking in Volcanoes National Park, followed by Golden Monkey Trekking and a visit to Bigogwe, relax on Lake Kivu and visit Nyamyumba Hot Springs, then explore Napoleon Island in Karongi, discover Nyungwe National Park’s waterfalls and tea plantations, followed by chimpanzee trekking and Canopy Walkway. After visiting the King’s Palace Museum, explore Akagera National Park with a full-day game drive. End with souvenir shopping in Kigali, creating unforgettable memories of Rwanda’s beauty and wildlife.', '[\"Kigali City Tour.\\r\",\"Mountain Gorilla Trekking\\r\",\"Kigali Genocide Memorial Visit.\\r\",\"Ellen DeGeneres Campus by Dian Fossey Fund Tour.\\r\",\"Golden Monkey Trekking Experience.\\r\",\"Canopy Walkway.\\r\",\"Gisakura Tea Plantation Tour.\\r\",\"King\\u2019s Palace Museum Visit.\\r\",\"Akagera National Park.\\r\",\"Boat Riding in Lake Ihema.\\r\",\"Visit Napoleon Island.\\r\",\"Explore Ibere rya Bigogwe.\\r\",\"Nyungwe Forest National Park Hike.\\r\",\"Lake Kivu Exploration.\\r\",\"Community Interactions with Local Villages.\"]', 'easy', '', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL);
INSERT INTO `tours` (`id`, `name`, `slug`, `description`, `long_description`, `destination`, `destination_country`, `country_id`, `region_id`, `category`, `price`, `base_price`, `duration`, `duration_days`, `max_participants`, `min_age`, `min_participants`, `image_url`, `gallery_images`, `images`, `cover_image`, `gallery`, `itinerary`, `included_services`, `excluded_services`, `meeting_point`, `departure_time`, `return_time`, `inclusions`, `exclusions`, `requirements`, `available_dates`, `status`, `featured`, `created_by`, `created_at`, `updated_at`, `detailed_description`, `highlights`, `difficulty_level`, `best_time_to_visit`, `what_to_bring`, `cancellation_policy`, `tour_type`, `languages`, `age_restriction`, `physical_requirements`, `accommodation_type`, `meal_plan`, `transportation_details`, `booking_deadline`, `refund_policy`, `emergency_contact`, `tour_guide_info`, `special_offers`, `seasonal_pricing`, `group_discounts`, `addon_services`, `safety_measures`, `insurance_info`, `cultural_notes`, `weather_info`, `local_customs`, `photography_policy`, `sustainability_info`, `accessibility_info`, `tour_tags`, `meta_title`, `meta_description`, `share_url`, `advisor_commission_rate`, `mca_commission_rate`, `booking_count`, `average_rating`, `review_count`, `last_booked_date`, `popularity_score`, `video_url`, `virtual_tour_url`, `brochure_url`, `terms_conditions`) VALUES
(50, '3 Days Rwanda Gorilla and Golden Monkey Safari', '3-days-rwanda-gorilla-and-golden-monkey-safari', 'Exploring Rwanda in 3 days will begin with Kigali city tour, which includes visits to the Kigali Genocide Memorial and Inganzo Art Museum, before transferring to Musanze for an overnight stay', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '3 days', 3, 50, 0, 2, 'uploads/tours/50_main_1765876272_8784.jpg', NULL, '[\"uploads\\/tours\\/50_main_1765876272_8784.jpg\",\"uploads\\/tours\\/50_cover_1765875913_8904.jpg\"]', 'uploads/tours/50_cover_1765875913_8904.jpg', '[\"uploads\\/tours\\/50_gallery_0_1765311075_6765.jpg\",\"uploads\\/tours\\/50_gallery_1_1765311075_8048.jpg\",\"uploads\\/tours\\/50_gallery_0_1765311757_1143.png\"]', '[{\"day\":\"1\",\"title\":\"Kigali City Tour and Transfer to Musanze.\",\"activities\":\"Start your day with Kigali city tour, including a visit to Kigali Genocide Memorial site to learn about Rwanda\\u2019s 1994 genocide history and resilience. Explore the vibrant Inganzo Museum, showcasing local creativity and craftsmanship. Later in the day, transfer to Musanze, check in to accommodation for dinner and stay.\"},{\"day\":\"2\",\"title\":\"Gorilla Trekking.\",\"activities\":\"Begin your day with an early breakfast then head to the Volcanoes national park headquarters for a briefing where you will be allocated a gorilla trekking group, then you can start your adventurous trek to find the Mountain Gorillas. Once located, trekkers are allowed to spend one hour observing and interacting with them. Afterward return to your accommodation for another overnight stay.\"},{\"day\":\"3\",\"title\":\"Golden Monkey Trekking and Cultural Experience.\",\"activities\":\"Start your morning with a trek to see the lively and enchanting Golden Monkey in the Volcanoes National Park. Afterwards, visit Iby\\u2019Iwacu culture Village (Gorilla Guardians village) to enjoy cultural experiences that showcase Rwanda traditions and heritage. In the afternoon, transfer back to Kigali. Once in Kigali you will then be dropped off at the Airport for departure or to your accommodation in Kigali.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and greet assistance on arrival.\\r\",\"Gorilla Golden Monkey permits.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Audio guide device at the Kigali Genocide Memorial.\\r\",\"Emergency evacuation insurance.\\r\",\"Accommodation on full board basis.\\r\",\"All activities mentioned above.\\r\",\"All taxes included.\"]', '[\"Luxury alcoholic drinks.\\r\",\"Visa fees.\\r\",\"Gifts and souvenirs.\\r\",\"Tips for local guides and staff.\"]', '', NULL, 'active', 0, 1, '2025-12-04 08:56:59', '2025-12-16 09:11:12', 'Exploring Rwanda in 3 days will begin with Kigali city tour, which includes visits to the Kigali Genocide Memorial and Inganzo Art Museum, before transferring to Musanze for an overnight stay. Day 2 features an unforgettable gorilla trekking experience in Volcanoes National Park. On Day 3, enjoy a Golden Monkey trekking and a cultural visit to Iby\'Iwacu culture Village (Gorilla Guardians Village), which showcases Rwanda heritage.', '[\"Visit the Kigali Genocide Memorial.\\r\",\"Visit the Inganzo Art Museum.\\r\",\"Experience Gorilla Trekking in Volcanoes National Park.\\r\",\"Golden Monkey Trekking in the Volcanoes National Park.\\r\",\"Visit Iby\'Iwacu culture Village (Gorilla Guardians Village)\"]', 'easy', 'Anytime', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(51, '6 Days Visit Nyungwe and Volcanoes National Park Safari', '6-days-visit-nyungwe-and-volcanoes-national-park-safari', 'Experience the ultimate adventure for wildlife experience with Rwanda’s remarkable primate species', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '6 days', 6, 2, 0, 50, 'uploads/tours/51_main_1765316680_5847.png', NULL, '[\"uploads\\/tours\\/51_main_1765316680_5847.png\",\"uploads\\/tours\\/51_cover_1765316680_8036.png\",\"uploads\\/tours\\/51_gallery_0_1765316680_9577.jpg\",\"uploads\\/tours\\/51_gallery_1_1765316680_1546.jpg\"]', 'uploads/tours/51_cover_1765316680_8036.png', '[\"uploads\\/tours\\/51_gallery_0_1765307451_4934.jpg\",\"uploads\\/tours\\/51_gallery_1_1765307451_1830.jpg\",\"uploads\\/tours\\/51_gallery_0_1765316680_9577.jpg\",\"uploads\\/tours\\/51_gallery_1_1765316680_1546.jpg\"]', '[{\"day\":\"1\",\"title\":\"Transfer to Nyungwe forest and visit King\\u2019s palace Museum and Canopy walk in Nyungwe.\",\"activities\":\"Begin your day with a transfer to Nyungwe Forest National Park from Kigali. Along the way, immerse yourself in Rwanda\\u2019s rich heritage with a visit to the King\\u2019s Palace Museum where you will explore the royal monarchy and cultural traditions as well as the iconic Inyambo cows. After this meaningful journey, continue to Nyungwe Forest National Park for an unforgettable canopy walk experience in Nyungwe National park that offers breathtaking views of the forest up from above. Afterwards proceed with check-in, dinner, and an overnight stay at your accommodation.\"},{\"day\":\"2\",\"title\":\"Chimpanzee trekking in Nyungwe Forest National Park and Tea plantation.\",\"activities\":\"Start your day early with a briefing for the exciting chimpanzee trekking in Nyungwe Forest. Venture into this lush tropical forest, home to Rwanda chimpanzee and 13 other primate species, and watch as the chimpanzees swing and interact in their natural habitat. After this unforgettable experience. In the afternoon, visit the Gisakura tea plantation estate to learn about Rwanda\\u2019s tea plantation and harvest, you also get to taste the Tea.\"},{\"day\":\"3\",\"title\":\"Drive from Nyungwe to the Volcanoes National Park and visit the Ellen DeGeneres Campus\",\"activities\":\"After breakfast, begin your journey at 8:00 AM with a scenic drive from Nyungwe Forest to Volcanoes National Park in Musanze province. Along the way, enjoy breathtaking views of Rwanda countryside. Upon arrival, settle into your accommodation and enjoy a well prepared lunch. In the afternoon, visit the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund, where you will gain insight into gorilla conservation efforts and the impactful work being done to protect these majestic creatures.\"},{\"day\":\"4\",\"title\":\"Mountain Gorilla Trekking.\",\"activities\":\"Start your day with a healthy breakfast before heading to the Volcanoes National Park headquarters in Kinigi by 7:00 AM for a briefing on the guidelines for trekking mountain gorillas. Set out on an unforgettable Gorilla trekking experience in search of these majestic creatures. Once you locate the gorillas you are allowed to spend one hour with them, this once-in-a-lifetime experience is sure to leave lasting memories.\"},{\"day\":\"5\",\"title\":\"Golden Monkey Trekking and Visit Gorilla Guardian Village.\",\"activities\":\"After breakfast, your driver guide will take you to the Volcanoes National Park headquarters in Kinigi for a briefing before beginning your Golden Monkey trekking experience. Enjoy observing these playful primates in their natural habitat during this thrilling experience. Afterward, visit the Gorilla Guardian Village (formerly Iby\'Iwacu Cultural Village) to learn about Rwanda cultural practices and traditions.\"},{\"day\":\"6\",\"title\":\"Canoeing Experience, Transfer from Musanze to Kigali, followed by an airport transfer.\",\"activities\":\"On this day after Breakfast, you will go for a canoeing Experience in Mukungwa River near the Volcanoes National Park, as you paddle through this river you will enjoy stunning views of the lush green shores and volcanic mountains, Afterwards transfer to Kigali, on a scenic 2.5-hour scenic drive, You will have the opportunity to visit craft shops for gifts and souvenirs. At your preferred time, your driver will transfer you to the airport, marking the end of your 6 days Nyungwe and Volcanoes National Park Safari.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and greet assistance on arrival.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Emergency evacuation insurance.\\r\",\"Accommodation on full board basis.\\r\",\"Park entrance fees.\\r\",\"Gorilla and Golden monkey trekking Permit.\\r\",\"All taxes included.\"]', '[\"Visa fees.\\r\",\"Personal Expenses.\\r\",\"Tips for guides and staff.\\r\",\"Luxury alcoholic drinks\\r\",\"Gifts and souvenirs.\"]', '', NULL, 'active', 0, 1, '2025-12-04 09:42:52', '2025-12-09 21:44:40', 'Experience the ultimate adventure for wildlife experience with Rwanda’s remarkable primate species. This comprehensive 6 Days Visit Nyungwe and Volcanoes National Park Safari. package features visits to the King’s palace museum on your way to Nyungwe National Park for Canopy walkway experience, Chimpanzee trekking and Gisakura Tea plantation. followed by the Volcanoes National Park for Mountain Gorilla Trekking Experience, Golden Monkey trekking, Iby\'Iwacu culture village (Gorilla’s guardian village) and Canoeing experience in Mukungwa River, Near the Volcanoes National Park , you will then conclude your tour with shopping for some souvenirs in Kigali craft shops and departure.', '[\"Mountain Gorilla Trekking.\\r\",\"Chimpanzee Tracking Experience.\\r\",\"Golden Monkey trekking.\\r\",\"Canopy Walkway.\\r\",\"Visit the King\\u2019s Palace Museum.\\r\",\"Visit Gorilla Guardians Village.\\r\",\"Visit Ellen DeGeneres Campus.\\r\",\"Canoeing experience.\"]', 'easy', 'Summer Time', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(52, '7 Days Rwanda Ultra Luxury Safari', '7-days-rwanda-ultra-luxury-safari', 'Experience our unforgettable 7 days luxury safari package through Rwanda\'s breathtaking landscapes and diverse wildlife', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '7 days', 7, 2, 0, 50, 'uploads/tours/52_main_1765303182_3961.jpg', NULL, '[\"uploads\\/tours\\/52_main_1765303182_3961.jpg\",\"uploads\\/tours\\/52_cover_1765303182_6653.png\",\"uploads\\/tours\\/52_gallery_0_1765303182_7543.jpg\",\"uploads\\/tours\\/52_gallery_1_1765303182_6213.jpg\"]', 'uploads/tours/52_cover_1765303182_6653.png', '[\"uploads\\/tours\\/52_gallery_0_1765303182_7543.jpg\",\"uploads\\/tours\\/52_gallery_1_1765303182_6213.jpg\"]', '[{\"day\":\"1\",\"title\":\"Arrival in Kigali Luxurious Welcome at The Retreat by Heaven\",\"activities\":\"Upon arrival at Kigali International Airport, you will be warmly greeted by your private guide who will take you to The Retreat by Heaven, Kigali\\u2019s most luxurious boutique hotel. Relax in your elegant suite and enjoy the hotel top-tier amenities, including a spa, fitness center, and serene outdoor pool. Unwind and prepare for the incredible journey ahead.\"},{\"day\":\"2\",\"title\":\"Scenic Helicopter Transfer to One&Only Gorilla\\u2019s Nest, Musanze.\",\"activities\":\"Start your day with a delicious breakfast before boarding a private helicopter for a spectacular flight to One&Only Gorilla\\u2019s Nest in Musanze. Take in panoramic views of Rwanda\\u2019s lush, rolling hills and striking landscapes. Upon arrival, settle into your opulent suite, surrounded by breathtaking views of the Virunga Mountains. Spend the afternoon indulging in the resort\\u2019s exceptional amenities, such as the spa and outdoor pool, or simply relax amidst nature splendor.\"},{\"day\":\"3\",\"title\":\"Gorilla Trekking in Volcanoes National Park.\",\"activities\":\"The highlight of your adventure. Rise early and prepare for an extraordinary gorilla trekking experience in Volcanoes National Park. After a briefing at the park headquarters, embark on a guided trek through dense forests to encounter a habituated family of majestic mountain gorillas. The trek may be challenging, but the intimate encounter with these gentle giants is an unparalleled experience. Return to One&Only Gorilla\\u2019s Nest to relax.\"},{\"day\":\"4\",\"title\":\"Golden Monkey Trekking & Ellen DeGeneres Campus Visit.\",\"activities\":\"Begin the day with a trek to observe the rare and energetic golden monkey in their natural bamboo forest habitat. Watch as they leap and play among the trees, providing a delightful wildlife encounter. Later, visit the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund, where you will delve into Dian Fossey\\u2019s groundbreaking work in gorilla conservation. Explore exhibits showcasing her life, research, and the ongoing efforts to protect these incredible primates.\"},{\"day\":\"5\",\"title\":\"Helicopter Transfer to Wilderness Magashi Camp, Akagera National Park.\",\"activities\":\"After breakfast, take another scenic helicopter ride to Wilderness Magashi Camp in Akagera National Park. Upon arrival, settle into your luxurious tent, offering stunning views of the park. In the afternoon, embark on a serene sunset boat ride on Lake Ihema, where you will spot over 550 bird species, including the rare Shoebill and Papyrus Gondek, as well as hippos and crocodiles. Cap off the day with a thrilling night game drive to observe the park\\u2019s elusive nocturnal wildlife.\"},{\"day\":\"6\",\"title\":\"Big Five Safari in Akagera National Park.\",\"activities\":\"Rise early for exhilarating game drive through Akagera National Park, home to Africa\\u2019s iconic Big Five: lions, leopards, rhinos, elephants, and buffaloes. Witness a vibrant array of wildlife against the park\\u2019s diverse landscape of savannah, wetland and lake. Return to Wilderness Magashi Camp to unwind, enjoy gourmet dining, and savor your final evening in this serene wilderness.\"},{\"day\":\"7\",\"title\":\"Helicopter Transfer to Kigali & Departure.\",\"activities\":\"Conclude your incredible journey with breakfast before your helicopter transfer back to Kigali. Upon arrival, you may choose to visit local craft shops for unique souvenirs or gifts. Finally, you will be escorted to Kigali International Airport for your departure, carrying memories of a once-in-a-lifetime Rwandan adventure.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and greet assistance on arrival.\\r\",\"Helicopter transportation for scenic transfers.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Comprehensive emergency evacuation insurance.\\r\",\"Luxurious accommodation on a Full-board basis.\\r\",\"Park entrance fees.\\r\",\"Private Kigali city tour.\\r\",\"Gorilla & Golden Monkey Permit.\\r\",\"All taxes included.\"]', '[\"Visa fees.\\r\",\"Gifts and souvenirs.\\r\",\"Tips for local guides and staff.\"]', '', NULL, 'active', 0, 1, '2025-12-04 09:59:50', '2025-12-09 17:59:42', 'Experience our unforgettable 7 days luxury safari package through Rwanda\'s breathtaking landscapes and diverse wildlife. Begin your journey in Kigali setting the tone for your adventure. Enjoy a scenic helicopter transfer to the One & Only Gorilla\'s Nest in Musanze, your gateway to Volcanoes National Park. Trek through the lush forest to witness the awe-inspiring mountain gorillas and lively golden monkey and explore the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund.Next, embark on a scenic helicopter ride to the serene Wilderness Magashi Camp in Akagera National Park, where you will experience a thrilling game drive to spot the Big Five and immerse yourself in the park\'s natural beauty. Conclude your journey with a helicopter transfer back to Kigali for your departure from Kigali International Airport. This luxury safari is a perfect blend of adventure, wildlife promising memories that will last a lifetime', '[\"Arrival in Kigali with a luxurious stay at The Retreat by Heaven.\\r\",\"Scenic helicopter transfer to One&Only Gorilla\'s Nest with stunning views.\\r\",\"Gorilla trekking in Volcanoes National Park for an intimate encounter with mountain gorillas.\\r\",\"Golden monkey trekking and a visit to Ellen DeGeneres Campus.\\r\",\"Helicopter transfer to Wilderness Magashi Camp, sunset boat ride on Lake Ihema, and a night game drive.\\r\",\"Thrilling Big Five safari in Akagera National Park with unforgettable wildlife encounters.\\r\",\"Helicopter transfer to Kigali, optional souvenir shopping, and departure\"]', 'easy', 'Summer Time', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(53, '3 Days Akagera National Park Wildlife Safari Experience', '3-days-akagera-national-park-wildlife-safari-experience', 'Embark on 3 days, 2-night safari in Akagera National Park, Rwanda only savannah park', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '3 days', 3, 2, 0, 50, 'uploads/tours/53_main_1765222306_4617.jpg', NULL, '[\"uploads\\/tours\\/53_main_1765222306_4617.jpg\",\"uploads\\/tours\\/53_cover_1765222306_1539.jpg\"]', 'uploads/tours/53_cover_1765222306_1539.jpg', '[\"uploads\\/tours\\/53_gallery_0_1765192982_6694.jpg\",\"uploads\\/tours\\/53_gallery_0_1765193045_4350.jpg\",\"uploads\\/tours\\/53_gallery_0_1765193648_6916.jpg\"]', '[{\"day\":\"1\",\"title\":\"Arrival and Game Drive in Akagera National Park.\",\"activities\":\"Upon arrival at Akagera National Park, you check-in to your tented camp or lodge. Start your safari experience with an exciting half-day game drive, exploring the park\\u2019s diverse wildlife. Relax and enjoy a serene sunset boat ride on Lake Ihema later in the day, where you will spot hippos, crocodiles and a number of bird species. Conclude your day with a relaxing dinner and overnight stay.\"},{\"day\":\"2\",\"title\":\"Morning Full Game Drive.\",\"activities\":\"Begin your day with an early morning full game drive to explore the park further, taking advantage of the cooler temperatures to observe more wildlife in their natural habitat. Then back at accommodation for overnight stay.\"},{\"day\":\"3\",\"title\":\"City tour and Departure.\",\"activities\":\"Start your day with a scenic drive from Akagera National Park to Kigali, enjoying Rwanda\\u2019s stunning landscapes. Explore Kigali\\u2019s vibrant culture and history on a city tour, then shop for unique souvenirs. Conclude your journey with a trip to the airport, leaving with unforgettable memories of Rwanda.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and greet assistant on arrival.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open roof Safari Vehicle.\\r\",\"Professional English and French speaking driver guide.\\r\",\"Airport pick up and drop off.\\r\",\"Emergency evacuation assurance.\\r\",\"Accommodation on full board basis.\\r\",\"Park entrance fees.\\r\",\"All taxes included.\"]', '[\"Luxury alcoholic drinks.\\r\",\"Visa fees.\\r\",\"Gifts and souvenirs.\\r\",\"Tips for local guides and staff.\"]', '', NULL, 'active', 0, 1, '2025-12-04 10:05:01', '2025-12-11 19:31:06', 'Embark on 3 days, 2-night safari in Akagera National Park, Rwanda only savannah park. This incredible experience will reward you with sightings of varieties of wild animal species, including the Big Five, Giraffes, Zebra, Hippos and more. In addition to the thrilling game drive, you will enjoy a sunset boat ride on Lake Ihema, the third largest lake in Rwanda. This scenic cruise to spot animals such as Crocodiles and Hippos, as well as a variety of bird species. Many visitors choose this 3 day Akagera National Park safari because it offers an authentic wildlife adventure. It is the only location in Rwanda where you can enjoy a game drive. Akagera is also one of Africa\'s protected areas.', '[\"Game Drives, explore wildlife in Akagera.\\r\",\"Sunset Boat Ride.\\r\",\"Explore Big Five like Lion, Elephants and Buffalo.\\r\",\"Birdwatching.\\r\",\"Kigali city tour.\"]', 'easy', 'Summer Time ', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(54, '6 Days Rwanda Adventure Luxury Safari', '6-days-rwanda-adventure-luxury-safari', 'Explore and experience the beauty of Rwanda, within 6 days extraordinary safari tour, where you will enjoy different activities to provide with you the insight into the Land of 1000 hills. ', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '6 days', 6, 2, 0, 50, 'uploads/tours/54_main_1765307540_6703.jpg', NULL, '[\"uploads\\/tours\\/54_main_1765307540_6703.jpg\",\"uploads\\/tours\\/54_cover_1765307540_5921.jpg\",\"uploads\\/tours\\/54_gallery_0_1765307540_8183.jpg\",\"uploads\\/tours\\/54_gallery_1_1765307540_2654.jpg\"]', 'uploads/tours/54_cover_1765307540_5921.jpg', '[\"uploads\\/tours\\/54_gallery_0_1765307540_8183.jpg\",\"uploads\\/tours\\/54_gallery_1_1765307540_2654.jpg\"]', '[{\"day\":\"1\",\"title\":\"Meet and greet assistance on arrival & Transfer to Accommodation.\",\"activities\":\"Your experience starts with meet and greet assistance on arrival and transfer to your preferred accommodation for overnight stay, relax, unwind while enjoying the beauty of Kigali city view, before diverse into Rwanda wildlife and culture.\"},{\"day\":\"2\",\"title\":\"Transfer to Musanze & Visit Ellen DeGeneres of Dian Fossey Gorilla Fund.\",\"activities\":\"After breakfast transfer to Volcanoes National Park, the journey will take around 2.5 hours with exploring Rwanda Landscapes and Eco-system, once reaching there explore the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund. Here, you will learn about the dedicated efforts toward gorilla conservation, setting the stage for your upcoming trekking experiences.\"},{\"day\":\"3\",\"title\":\"Gorilla Trekking experience for 1st time.\",\"activities\":\"On Day 3 You will embark on your highly anticipated gorilla trekking experience. Led by expert guides, you will hike through the beautiful Volcanoes National Park in search of the rare mountain gorillas. This once-in-a-lifetime experience offers you the view of these lively primates in their natural habitat, creating unforgettable memories.\"},{\"day\":\"4\",\"title\":\" Gorilla Trekking for deep experience for 2nd time.\",\"activities\":\"On Day 4 you will start with another gorilla trekking experience, where you will get to visit a different family, offering a unique opportunity to further immerse yourself in Rwanda wilderness and wildlife. In the afternoon, relax, unwind at your accommodation while enjoying the iconic volcanoes National Park or visit Iby\\u2019iwacu culture Village (Gorilla Guardians Village), where you will experience local culture firsthand. Engage with the community, discover traditional Rwandan life and gain a deeper appreciation of the country\\u2019s vibrant heritage, while preparing the next day\'s trek.\"},{\"day\":\"5\",\"title\":\"Golden Monkey Trekking Experience and Visit Ibere rya Bigogwe.\",\"activities\":\"Resume your 5th day of tour with Golden Monkey trekking experience. These rare primates, known for their playful behavior, are found in the same park as the gorillas. After this exciting trek, visit Ibere rya bigogwe, enjoy the incredible natural beauty of rwanda green hill view, with Inyambo cows lifestyle, make your way back to musanze for overnight stay while reflecting wildlife \\/ cultural experiences you have enjoyed throughout your journey.\"},{\"day\":\"6\",\"title\":\"Transfer back to Kigali & Visit Kigali Genocide Memorial site.\",\"activities\":\"After breakfast Diverse into Rwanda\\u2019s vibrant capital city by visiting the Kigali Genocide Memorial site, where you will gain a powerful and poignant insight into the country past. After this emotional experience, it flowed by a visit to different local shops for interacting with the community and Gifts and souvenirs shopping before departure.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"Meet and greet assistance on arrival.\\r\",\"Gorilla trekking Permit.\\r\",\"Golden monkey trekking permit.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open Roof Safari Vehicle.\\r\",\"Audio guide device at the Kigali Genocide Memorial.\\r\",\"Emergency evacuation Insurance.\\r\",\"Accommodation on full board basis.\\r\",\"All taxes included.\"]', '[\"Visa fees.\\r\",\"Gifts and souvenirs.\\r\",\"Tips for local guides and staff.\"]', '', NULL, 'active', 0, 1, '2025-12-04 10:15:42', '2025-12-09 19:12:20', 'Explore and experience the beauty of Rwanda, within 6 days extraordinary safari tour, where you will enjoy different activities to provide with you the insight into the Land of 1000 hills. Experience start with meet and greet assistance on arrival and transfer to your preferred accommodation for overnight stay, relax, unwind while enjoying the beauty of Kigali city view, flowed by a scenic transfer to Mountain Volcanoes National Park, to visit, explore and learn more about the Ellen DeGeneres Campus of the Dian Fossey Gorilla fund, where you will gain insight into the effort of gorilla conservation before overnight at nearby accommodation, then experience gorilla trekking on day 3 and 4 where you will get to visit two different families to get deep insight about Gorillas in their natural habitat, on day five you will also enjoy Golden Monkey trekking experience before visiting Ibere rya Bigogwe for Inyambo cows lifestyle and explore the beautiful view of Rwanda green hills, before heading back to Kigali for overnight stay, on day 6 after breakfast a visit to Kigali Genocide Memorial site offering a powerful glimpse into the country history, after that you will have a visit to different local shops.', '[\"Golden Monkey Trekking Experience.\\r\",\"Visit Ibere rya bigogwe for (inyambo cows lifestyle).\\r\",\"Visit Kigali Genocide Memorial site.\"]', 'easy', 'Summer Time', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(55, '8 days Luxury Primate Safari in Rwanda', '8-days-luxury-primate-safari-in-rwanda', 'Discover an exclusive luxury and Wildlife exploration during this 8 days Rwanda primate safari that delivers exceptional comfort alongside wildlife adventures', NULL, 'Rwanda', 'Rwanda', 10, NULL, 'adventure tours', 0.00, 0.00, '8 days', 8, 35, 0, 2, 'uploads/tours/55_main_1765216866_5874.png', NULL, '[\"uploads\\/tours\\/55_main_1765216866_5874.png\",\"uploads\\/tours\\/55_cover_1765216866_3444.png\"]', 'uploads/tours/55_cover_1765216866_3444.png', '[\"uploads\\/tours\\/55_gallery_0_1765216018_7777.jpg\",\"uploads\\/tours\\/55_gallery_0_1765216207_4751.jpg\"]', '[{\"day\":\"1\",\"title\":\"Arrival in Kigali \\u2013 Transfer to Nyungwe\",\"activities\":\"Upon arrival at Kigali International Airport, enjoy seamless VIP assistance provided by Akagera Aviation. You will be fast-tracked through immigration and baggage collection before meeting your Forever Young Tours private guide. From here, embark on a scenic drive to One&Only Nyungwe House, nestled on the edge of the pristine Nyungwe Forest. Check in and relax with a gourmet lunch at the resort, followed by an afternoon at leisure to unwind and enjoy the tranquil surroundings.\"},{\"day\":\"2\",\"title\":\"Nyungwe National Park \\u2013 Leisure Day\",\"activities\":\"Enjoy a full day at leisure surrounded by the peaceful ambiance of Nyungwe Forest. With your private safari vehicle and expert guide at your disposal, you have the flexibility to explore at your own pace or simply relax and soak in the resort\\u2019s exceptional amenities. Optional activities, scenic nature walks, or spa treatments can be arranged on request.\"},{\"day\":\"3\",\"title\":\"Chimpanzee Trekking in Nyungwe\",\"activities\":\"Begin your day with an early breakfast before departing at 04:45 for an unforgettable chimpanzee trekking experience in the heart of Nyungwe National Park. Venture into the ancient rainforest with a specialist guide, following the calls and movements of these fast-moving, intelligent primates. The trek is both thrilling and enriching, offering chances to spot rare birds and other forest wildlife along the way. After your encounter, return to the resort and spend the afternoon at leisure relaxing, reflecting, or enjoying the resort\\u2019s luxury offerings.\"},{\"day\":\"4\",\"title\":\"Nyungwe Canopy Walkway.\",\"activities\":\"After breakfast, your guide will transfer you to the Uwinka Reception Centre for a 10:00 AM Canopy Walk. Suspended 70 meters above the forest floor, this thrilling walkway offers a unique perspective of Nyungwe\\u2019s lush rainforest, teeming with rare bird species, colorful butterflies, and exotic orchids. The walk is both peaceful and exhilarating, providing panoramic views of the treetops and valleys below.Afterward, return to the resort for lunch and enjoy the rest of your day at leisure.\"},{\"day\":\"5\",\"title\":\"Helicopter Transfer to Volcanoes National Park\",\"activities\":\"Start your day with a leisurely breakfast and a tranquil morning at the lodge. At 12:00 PM, board a scenic helicopter flight offering breathtaking aerial views of Rwanda\\u2019s hills and forests as you fly from Nyungwe to Volcanoes National Park. Upon arrival, you will be warmly welcomed and transferred to the luxurious One&Only Gorilla\\u2019s Nest. Check in and enjoy a gourmet lunch, followed by a visit to Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund, then after.\"},{\"day\":\"6\",\"title\":\"Gorilla Trekking in Volcanoes National Park\",\"activities\":\"After an early breakfast, depart at 06:30 AM for the Volcanoes National Park Headquarters. There, you will attend a detailed briefing and receive your gorilla family allocation. Soon after, venture into the dense forest for one of the most profound wildlife experiences on Earth, a face-to-face encounter with a habituated mountain gorilla family. Spend an awe-inspiring hour observing these majestic primates in their natural habitat, watching their behavior and interactions in silence and wonder. After the trek, return to the resort for a well-deserved lunch and a peaceful afternoon at leisure.\"},{\"day\":\"7\",\"title\":\"Golden Monkey Trekking\",\"activities\":\"Begin your day with another early departure at 06:30 AM for an exciting golden monkey trekking experience. These endangered and playful primates, known for their vibrant fur and curious behavior, offer a completely different but equally captivating encounter in the bamboo forests of Volcanoes National Park. After your trek, return to the resort for lunch and enjoy your final afternoon at leisure, surrounded by the beauty and serenity of the park.\"},{\"day\":\"8\",\"title\":\"Return to Kigali & Departure\",\"activities\":\"Enjoy a final breakfast at the resort before checking out. At 11:00 AM, begin your scenic transfer back to Kigali with a packed lunch provided for the journey. Upon arrival at Kigali International Airport, you will be met once again by VIP assistance to ensure a smooth departure process for your outbound flight.\"}]', NULL, NULL, NULL, NULL, NULL, '[\"International flights.\\r\",\"Travel insurance.\\r\",\"VIP airport pick-up and drop-off, including a scenic helicopter transfer.\\r\",\"Ground transportation in 4 x 4 SUV \\/ Pop-up Open Roof Safari Vehicle.\\r\",\"Professional English or French-speaking driver guide.\\r\",\"Emergency evacuation insurance.\\r\",\"Accommodation on a full board basis.\\r\",\"Park entrance fees.\\r\",\"Gorilla Permit.\\r\",\"Golden monkey permit.\\r\",\"All taxes included.\"]', '[\"Visa fees.\\r\",\"Gifts and souvenirs.\\r\",\"Tips for local guides and staff.\"]', '', NULL, 'active', 0, 1, '2025-12-04 10:25:41', '2025-12-16 08:50:29', 'Discover an exclusive luxury and Wildlife exploration during this 8 days Rwanda primate safari that delivers exceptional comfort alongside wildlife adventures. The journey will take you through the ancient mist of Nyungwe Rainforests and iconic volcanic landscapes of Volcanoes National Park to experience rare and majestic primates. The trip includes both forest treks to encounter Chimpanzees tracking and Mountain Gorillas trekking experience and a treetop walk on the Nyungwe Canopy Walk along with Golden Monkey trekking in their natural environment. VIP airport assistance and private guided transfers combine with scenic helicopter flights to create seamless logistics that provide discerning travelers with exceptional service and exclusivity. The trip features stays at Africa’s most luxurious resorts which include One&Only Nyungwe House and One&Only Gorilla’s Nest.', '[\"Chimpanzee trekking experience in Nyungwe National Park.\\r\",\"Nyungwe Canopy Walkway adventure.\\r\",\"Scenic helicopter transfer from Nyungwe to Volcanoes National Park.\\r\",\"Gorilla trekking experience in Volcanoes National Park.\\r\",\"Golden Monkey trekking experience in Volcanoes National Park.\"]', 'easy', 'Any Time', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(56, '7-Day Niagara Falls & Toronto.', '7-day-niagara-falls-&-toronto.', 'Discover Niagara Falls which is the collective name for the Horseshoe Falls and the adjacent American Falls along with the comparatively small Bridal Veil Falls. Located on the Niagara River which drains Lake Erie into Lake Ontario, the combined falls form the highest flow rate of any waterfall in the world, with a vertical drop of more than 165 feet. Horseshoe Falls is the most powerful waterfall in North America.', NULL, 'Canada', 'Canada', 0, NULL, 'motorcoach tours', 0.00, 0.00, '7 days', 7, 50, 0, 2, '', NULL, '[]', '', '[]', '[{\"day\":\"1\",\"title\":\"\",\"activities\":\"Depart your group\\u2019s location in a spacious, video and restroom equipped motorcoach as you head for your destination: captivating, awe-inspiring Niagara Falls! This evening, you will check into an en route hotel and relax for the evening.\"},{\"day\":\"2\",\"title\":\"\",\"activities\":\"Enjoy a Continental Breakfast before continuing towards your destination. Later, enjoy a relaxing Dinner and check into your Niagara Falls area hotel for four nights\"},{\"day\":\"3\",\"title\":\"\",\"activities\":\"Start the day with a Continental Breakfast before you begin a Guided Tour of the Niagara Falls area. Visit an engineering marvel, the Welland Shipping Canal and beautiful Queen Victoria Park \\u2013 home of one of the world\\u2019s largest Floral Clocks. You\\u2019ll have Dinner this evening at a local restaurant.\"},{\"day\":\"4\",\"title\":\"\",\"activities\":\"Enjoy a Continental Breakfast before departing for a Guided Tour of the beautiful cosmopolitan city of Toronto, Ontario. You will also visit Toronto\\u2019s majestic castle estate \\u2013 Casa Loma! Later, you will dine at a local restaurant.\"},{\"day\":\"5\",\"title\":\"\",\"activities\":\"Start the day with a Continental Breakfast before enjoying one of Niagara\\u2019s most popular and breath-taking attractions, a boat ride with \\u201cNiagara City Cruises.\\u201d Sail near the base of the Horseshoe Falls and enjoy a truly awe-inspiring view of the mighty Niagara. Then, you\\u2019ll take a tour of historical Niagara-on-the-Lake, one of the prettiest towns in Canada and full of 19th century charm. Later, enjoy Dinner and a visit to exciting Fallsview Casino and get in some gaming action before returning to your hotel.\"},{\"day\":\"6\",\"title\":\"\",\"activities\":\"Enjoy a Continental Breakfast before leaving for the Cleveland Museum of Natural History. This evening, relax at your en route hotel.\"},{\"day\":\"7\",\"title\":\"\",\"activities\":\"Today after enjoying a Continental Breakfast, you depart for home... a time to chat with your friends about all the fun things you\\u2019ve done, the great sights you\\u2019ve seen and where your next group trip will take you!\"}]', NULL, NULL, NULL, NULL, NULL, '[\"Price Includes Transportation\\r\",\"We\\u2019ll pick up your group at the location YOU choose. We use only top-quality motorcoaches with at least 54 seats that are restroom and video equipped.\"]', '[]', '', NULL, 'active', 0, 1, '2025-12-05 11:18:48', '2025-12-05 19:02:36', 'Experience the very best of the Niagara region on this exciting 7-day group tour filled with breathtaking natural wonders, vibrant city life, and unforgettable cultural attractions. Travel in comfort aboard a luxury motorcoach as you journey to the awe-inspiring Niagara Falls, where you’ll enjoy spectacular guided sightseeing, a thrilling Niagara City Cruises boat ride, and visits to iconic landmarks such as the Welland Shipping Canal and Queen Victoria Park. Discover the charm of historic Niagara-on-the-Lake and explore the cosmopolitan city of Toronto, including a visit to the famous Casa Loma castle. The adventure continues with a stop at the Cleveland Museum of Natural History before returning home with beautiful memories, new friendships, and inspiring travel stories.', '[\"Luxury motorcoach transportation with restroom & video\\r\",\"Awe-inspiring views of Niagara Falls\\r\",\"Thrilling Niagara City Cruises boat ride\\r\",\"Guided Niagara Falls sightseeing tour\\r\",\"Visit to Welland Shipping Canal\\r\",\"Explore Queen Victoria Park & the world-famous Floral Clock\\r\",\"Guided tour of Toronto, Ontario\\r\",\"Visit to Toronto\\u2019s iconic Casa Loma\\r\",\"Explore historic Niagara-on-the-Lake\\r\",\"Evening entertainment at Fallsview Casino\\r\",\"Visit to the Cleveland Museum of Natural History\\r\",\"Daily Continental Breakfasts & selected Dinners\\r\",\"Comfortable hotel stays, including four nights in the Niagara Falls area\"]', 'easy', 'summer', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL),
(57, 'Kenya Signature Safari and City Highlights', 'kenya-signature-safari-and-city-highlights', 'A beautifully curated 7-day Kenyan adventure blending iconic wildlife encounters, breathtaking landscapes, authentic Maasai culture, and Nairobi’s most memorable highlights. Featuring a sunrise hot-air balloon safari, close-up giraffe interaction, and immersive game drives in the legendary Maasai Mara.', NULL, 'Nairobi', 'Kenya', 7, NULL, 'adventure tours', 0.00, 0.00, '7 days', 7, 50, 0, 2, 'uploads/tours/57_main_1765480999_2035.png', NULL, '[\"uploads\\/tours\\/57_main_1765480999_2035.png\",\"uploads\\/tours\\/57_cover_1765568529_8748.png\"]', 'uploads/tours/57_cover_1765568529_8748.png', '[\"uploads\\/tours\\/57_gallery_0_1765480999_5373.jpeg\",\"uploads\\/tours\\/57_gallery_1_1765480999_8050.jpeg\",\"uploads\\/tours\\/57_gallery_0_1765567349_5131.png\"]', '[{\"day\":\"1\",\"title\":\"Arrival in Nairobi + Welcome Dinner\",\"activities\":\"Arrive at Jomo Kenyatta International Airport (NBO)\\r\\nMeet & greet by FYT representative\\r\\nTransfer to hotel and relax\\r\\nEvening welcome dinner overlooking Nairobi city\"},{\"day\":\"2\",\"title\":\"Nairobi City Experience + Giraffe Centre\",\"activities\":\"Visit Giraffe Centre \\u2013 close interaction & feeding\\r\\nOptional: Karen Blixen Museum \\/ Nairobi National Park\\r\\nAfternoon Nairobi cultural sites or coffee tasting\\r\\nDinner at a selected Nairobi specialty restaurant\"},{\"day\":\"3\",\"title\":\"Drive to Lake Naivasha + Walking Safari\",\"activities\":\"Scenic drive through the Great Rift Valley\\r\\nBoat transfer to Crescent Island\\r\\nWalking safari among zebras, giraffes, gazelles\\r\\nRelaxation at lakeside lodge\"},{\"day\":\"4\",\"title\":\"Naivasha to Maasai Mara + First Game Drive\",\"activities\":\"Drive into the world-famous Maasai Mara\\r\\nCheck-in at luxury tented camp\\/lodge\\r\\nAfternoon game drive in search of big cats\\r\\nEvening campfire & dinner\"},{\"day\":\"5\",\"title\":\"Sunrise Balloon Safari + Full-Day Game Drive\",\"activities\":\"Early morning hot-air balloon flight\\r\\nChampagne bush breakfast\\r\\nFull-day safari across the Mara plains\\r\\nSunset relaxation at lodge\"},{\"day\":\"6\",\"title\":\"Maasai Cultural Village + Afternoon Safari\",\"activities\":\"Visit a traditional Maasai village\\r\\nLearn about culture, dances, and daily life\\r\\nAfternoon game drive (chance for Big Five sightings)\\r\\nFarewell dinner at lodge\"}]', NULL, NULL, NULL, NULL, NULL, '[\"Premium accommodation for 6 nights\\r\",\"Professional English-speaking safari guide\\r\",\"Transport in 4x4 Safari Land Cruiser (pop-up roof)\\r\",\"Daily breakfast + dinners\\r\",\"All park entrance fees (Maasai Mara, Crescent Island)\\r\",\"Sunrise Hot-Air Balloon Safari + Champagne Breakfast\\r\",\"All scheduled game drives\\r\",\"Bottled water in vehicle\\r\",\"Airport pick-up & drop-off\\r\",\"Government taxes & levies\"]', '[\"International flights\\r\",\"Kenya entry visa\\r\",\"Travel and medical insurance\\r\",\"Lunches (unless specified)\\r\",\"Tips for guide & hotel staff\\r\",\"Personal expenses (souvenirs, drinks, laundry)\\r\",\"Optional activities not included in the itinerary.\"]', 'Valid passport (≥ 6 months validity)\r\n\r\nKenya eVisa (apply online before travel)\r\n\r\nYellow fever vaccination for some travelers\r\n\r\nTravel & medical insurance strongly recommended\r\n\r\nComfortable outdoor clothing & closed shoes\r\n\r\nBinoculars and camera for game viewing', NULL, 'active', 0, 1, '2025-12-11 18:10:56', '2025-12-12 19:42:09', 'This premium Kenya safari package takes travelers through three of Kenya’s most celebrated destinations: Nairobi, Lake Naivasha, and the Maasai Mara. Designed for comfort, adventure, and cultural connection, the tour includes top-tier lodges, exclusive activities, professional safari guides, and seamless logistics from arrival to departure.\r\nGuests will enjoy city highlights, a walking safari among zebras, unforgettable big cat sightings, and a magical balloon safari over the Mara plains.', '[\"Face-to-face encounter with giraffes at Giraffe Centre\\r\",\"Nairobi city highlights and welcome dinner\\r\",\"Walking safari on Crescent Island with zebras\\r\",\"Scenic drive into the world-famous Maasai Mara\\r\",\"Big cat game drives (lions, leopards, cheetahs)\\r\",\"Sunrise hot-air balloon safari with champagne breakfast\\r\",\"Authentic Maasai village cultural experience\\r\",\"VIP shopping experience in Nairobi markets.\"]', 'easy', 'June to October (Peak Season, Great Migration)', NULL, NULL, 'group', NULL, NULL, NULL, NULL, NULL, NULL, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.00, 5.00, 0, 0.00, 0, NULL, 0, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `tour_availability`
--

CREATE TABLE `tour_availability` (
  `id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `available_date` date NOT NULL,
  `available_spots` int(11) NOT NULL,
  `price_override` decimal(10,2) DEFAULT NULL,
  `status` enum('available','limited','full','unavailable') DEFAULT 'available',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tour_bookings`
--

CREATE TABLE `tour_bookings` (
  `id` int(11) NOT NULL,
  `booking_number` varchar(50) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `booking_type` enum('booking','inquiry') DEFAULT 'booking',
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(50) NOT NULL,
  `customer_country` varchar(100) DEFAULT NULL,
  `tour_date` date NOT NULL,
  `number_of_travelers` int(11) NOT NULL DEFAULT 1,
  `adults` int(11) DEFAULT 1,
  `children` int(11) DEFAULT 0,
  `infants` int(11) DEFAULT 0,
  `travelers_info` text DEFAULT NULL,
  `price_per_person` decimal(10,2) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `discount_amount` decimal(10,2) DEFAULT 0.00,
  `paid_amount` decimal(10,2) DEFAULT 0.00,
  `special_requests` text DEFAULT NULL,
  `dietary_requirements` text DEFAULT NULL,
  `accommodation_preference` varchar(255) DEFAULT NULL,
  `payment_status` enum('pending','partial','paid','refunded','failed') DEFAULT 'pending',
  `payment_method` varchar(50) DEFAULT NULL,
  `payment_reference` varchar(255) DEFAULT NULL,
  `booking_status` enum('pending','confirmed','cancelled','completed','no_show') DEFAULT 'pending',
  `inquiry_message` text DEFAULT NULL,
  `admin_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `confirmed_at` timestamp NULL DEFAULT NULL,
  `cancelled_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tour_faqs`
--

CREATE TABLE `tour_faqs` (
  `id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `question` text NOT NULL,
  `answer` text NOT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tour_images`
--

CREATE TABLE `tour_images` (
  `id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `image_title` varchar(200) DEFAULT NULL,
  `image_description` text DEFAULT NULL,
  `image_type` enum('main','gallery','cover','thumbnail') DEFAULT 'gallery',
  `sort_order` int(11) DEFAULT 0,
  `alt_text` varchar(200) DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tour_order_details`
--

CREATE TABLE `tour_order_details` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `tour_id` int(11) DEFAULT NULL,
  `tour_name` varchar(255) NOT NULL,
  `booking_date` date NOT NULL,
  `number_of_travelers` int(11) NOT NULL,
  `traveler_details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`traveler_details`)),
  `special_requests` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tour_reviews`
--

CREATE TABLE `tour_reviews` (
  `id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `booking_id` int(11) DEFAULT NULL,
  `customer_name` varchar(100) NOT NULL,
  `customer_email` varchar(100) DEFAULT NULL,
  `rating` int(11) NOT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `review_title` varchar(200) DEFAULT NULL,
  `review_text` text DEFAULT NULL,
  `travel_date` date DEFAULT NULL,
  `verified_booking` tinyint(1) DEFAULT 0,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `helpful_votes` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Triggers `tour_reviews`
--
DELIMITER $$
CREATE TRIGGER `update_tour_rating_after_review` AFTER INSERT ON `tour_reviews` FOR EACH ROW BEGIN
    UPDATE tours 
    SET average_rating = (
        SELECT AVG(rating) 
        FROM tour_reviews 
        WHERE tour_id = NEW.tour_id AND status = 'approved'
    ),
    review_count = (
        SELECT COUNT(*) 
        FROM tour_reviews 
        WHERE tour_id = NEW.tour_id AND status = 'approved'
    )
    WHERE id = NEW.tour_id;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `tour_schedules`
--

CREATE TABLE `tour_schedules` (
  `id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `scheduled_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `available_slots` int(11) NOT NULL DEFAULT 20,
  `booked_slots` int(11) NOT NULL DEFAULT 0,
  `price` decimal(10,2) NOT NULL,
  `status` enum('active','full','cancelled','completed') DEFAULT 'active',
  `notes` text DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tour_schedule_bookings`
--

CREATE TABLE `tour_schedule_bookings` (
  `id` int(11) NOT NULL,
  `schedule_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `booking_reference` varchar(50) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_email` varchar(255) NOT NULL,
  `customer_phone` varchar(50) DEFAULT NULL,
  `number_of_people` int(11) NOT NULL DEFAULT 1,
  `total_amount` decimal(10,2) NOT NULL,
  `status` enum('pending','confirmed','paid','cancelled') DEFAULT 'pending',
  `payment_status` enum('unpaid','paid','refunded') DEFAULT 'unpaid',
  `special_requests` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tour_wishlist`
--

CREATE TABLE `tour_wishlist` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `tour_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `training_assignments`
--

CREATE TABLE `training_assignments` (
  `id` int(11) NOT NULL,
  `assigned_by` int(11) NOT NULL,
  `assigned_to` int(11) NOT NULL,
  `module_id` int(11) NOT NULL,
  `due_date` date DEFAULT NULL,
  `priority` enum('low','medium','high') DEFAULT 'medium',
  `notes` text DEFAULT NULL,
  `status` enum('assigned','in_progress','completed','overdue') DEFAULT 'assigned',
  `assigned_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `completed_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `training_certificates`
--

CREATE TABLE `training_certificates` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `module_id` int(11) NOT NULL,
  `certificate_number` varchar(50) DEFAULT NULL,
  `issued_date` date NOT NULL,
  `expiry_date` date DEFAULT NULL,
  `certificate_url` varchar(500) DEFAULT NULL,
  `status` enum('active','expired','revoked') DEFAULT 'active',
  `issued_by` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `training_modules`
--

CREATE TABLE `training_modules` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `video_url` varchar(500) DEFAULT NULL,
  `duration_minutes` int(11) DEFAULT 0,
  `difficulty_level` enum('beginner','intermediate','advanced') DEFAULT 'beginner',
  `category` enum('product_knowledge','sales_techniques','customer_service','compliance','marketing') DEFAULT 'product_knowledge',
  `is_mandatory` tinyint(1) DEFAULT 0,
  `order_sequence` int(11) DEFAULT 0,
  `status` enum('active','inactive','draft') DEFAULT 'active',
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `training_modules`
--

INSERT INTO `training_modules` (`id`, `title`, `description`, `content`, `video_url`, `duration_minutes`, `difficulty_level`, `category`, `is_mandatory`, `order_sequence`, `status`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'African Tourism Fundamentals', 'Introduction to African tourism industry, key destinations, and cultural awareness', 'Comprehensive overview of African tourism landscape, major destinations, cultural considerations, and industry trends.', NULL, 45, 'beginner', 'product_knowledge', 1, 1, 'active', NULL, '2025-10-23 00:36:28', '2025-10-23 00:36:28'),
(2, 'Sales Techniques for Tourism', 'Effective sales strategies for tourism products and services', 'Learn proven sales techniques specific to tourism industry, handling objections, and closing deals.', NULL, 60, 'intermediate', 'sales_techniques', 1, 2, 'active', NULL, '2025-10-23 00:36:28', '2025-10-23 00:36:28'),
(3, 'Customer Service Excellence', 'Delivering exceptional customer service in tourism', 'Best practices for customer service, handling complaints, and ensuring customer satisfaction.', NULL, 30, 'beginner', 'customer_service', 1, 3, 'active', NULL, '2025-10-23 00:36:28', '2025-10-23 00:36:28'),
(4, 'Compliance and Legal Requirements', 'Understanding legal and compliance requirements in tourism', 'Important legal considerations, licensing requirements, and compliance standards.', NULL, 40, 'intermediate', 'compliance', 1, 4, 'active', NULL, '2025-10-23 00:36:28', '2025-10-23 00:36:28'),
(5, 'Digital Marketing for Tourism', 'Modern marketing strategies for tourism businesses', 'Social media marketing, content creation, and digital promotion strategies.', NULL, 50, 'intermediate', 'marketing', 0, 5, 'active', NULL, '2025-10-23 00:36:28', '2025-10-23 00:36:28'),
(6, 'Advanced Destination Knowledge', 'In-depth knowledge of specific African destinations', 'Detailed information about popular African destinations, attractions, and experiences.', NULL, 90, 'advanced', 'product_knowledge', 0, 6, 'active', NULL, '2025-10-23 00:36:28', '2025-10-23 00:36:28');

-- --------------------------------------------------------

--
-- Table structure for table `training_progress`
--

CREATE TABLE `training_progress` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `module_id` int(11) NOT NULL,
  `status` enum('not_started','in_progress','completed','failed') DEFAULT 'not_started',
  `progress_percentage` int(11) DEFAULT 0,
  `score` int(11) DEFAULT 0,
  `attempts` int(11) DEFAULT 0,
  `started_at` timestamp NULL DEFAULT NULL,
  `completed_at` timestamp NULL DEFAULT NULL,
  `last_accessed` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `training_quiz_attempts`
--

CREATE TABLE `training_quiz_attempts` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `module_id` int(11) NOT NULL,
  `attempt_number` int(11) NOT NULL,
  `total_questions` int(11) NOT NULL,
  `correct_answers` int(11) DEFAULT 0,
  `score_percentage` decimal(5,2) DEFAULT 0.00,
  `time_taken_minutes` int(11) DEFAULT 0,
  `status` enum('in_progress','completed','abandoned') DEFAULT 'in_progress',
  `started_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `completed_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `training_quiz_questions`
--

CREATE TABLE `training_quiz_questions` (
  `id` int(11) NOT NULL,
  `module_id` int(11) NOT NULL,
  `question` text NOT NULL,
  `question_type` enum('multiple_choice','true_false','text') DEFAULT 'multiple_choice',
  `options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`options`)),
  `correct_answer` text NOT NULL,
  `explanation` text DEFAULT NULL,
  `points` int(11) DEFAULT 1,
  `order_sequence` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `training_quiz_questions`
--

INSERT INTO `training_quiz_questions` (`id`, `module_id`, `question`, `question_type`, `options`, `correct_answer`, `explanation`, `points`, `order_sequence`, `status`, `created_at`) VALUES
(1, 1, 'Which of the following is considered the \"Big Five\" in African wildlife?', 'multiple_choice', '[\"Lion, Elephant, Rhino, Buffalo, Leopard\", \"Lion, Elephant, Giraffe, Zebra, Cheetah\", \"Elephant, Hippo, Crocodile, Lion, Leopard\", \"Buffalo, Antelope, Lion, Elephant, Rhino\"]', 'Lion, Elephant, Rhino, Buffalo, Leopard', 'The Big Five refers to the five most difficult and dangerous animals to hunt on foot in Africa.', 2, 0, 'active', '2025-10-23 00:36:28'),
(2, 1, 'What is the best time to visit East Africa for the Great Migration?', 'multiple_choice', '[\"December-February\", \"June-September\", \"March-May\", \"October-November\"]', 'June-September', 'The Great Migration typically occurs during the dry season when animals move in search of water and fresh grazing.', 2, 0, 'active', '2025-10-23 00:36:28'),
(3, 2, 'What is the most important factor in closing a tourism sale?', 'multiple_choice', '[\"Price\", \"Building trust and rapport\", \"Product features\", \"Competitor comparison\"]', 'Building trust and rapport', 'Trust is the foundation of any successful tourism sale as customers are investing in experiences and memories.', 3, 0, 'active', '2025-10-23 00:36:28'),
(4, 3, 'How should you handle a customer complaint about accommodation?', 'multiple_choice', '[\"Blame the hotel\", \"Listen actively and offer solutions\", \"Ignore the complaint\", \"Offer a discount immediately\"]', 'Listen actively and offer solutions', 'Active listening and solution-focused approach builds customer confidence and loyalty.', 2, 0, 'active', '2025-10-23 00:36:28');

-- --------------------------------------------------------

--
-- Table structure for table `translations`
--

CREATE TABLE `translations` (
  `id` int(11) NOT NULL,
  `language_code` varchar(5) NOT NULL,
  `translation_key` varchar(255) NOT NULL,
  `translation_value` text NOT NULL,
  `category` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `translations`
--

INSERT INTO `translations` (`id`, `language_code`, `translation_key`, `translation_value`, `category`) VALUES
(1, 'en', 'welcome', 'Welcome', 'general'),
(2, 'fr', 'welcome', 'Bienvenue', 'general'),
(3, 'es', 'welcome', 'Bienvenido', 'general'),
(4, 'en', 'dashboard', 'Dashboard', 'navigation'),
(5, 'fr', 'dashboard', 'Tableau de bord', 'navigation'),
(6, 'es', 'dashboard', 'Panel de control', 'navigation');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('super_admin','mca','advisor','client') NOT NULL DEFAULT 'client',
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive','suspended') DEFAULT 'active',
  `email_verified` tinyint(1) DEFAULT 0,
  `last_login` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `sponsor_id` int(11) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `full_name` varchar(100) DEFAULT NULL,
  `level` int(11) DEFAULT 1,
  `upline_id` int(11) DEFAULT NULL,
  `mca_id` int(11) DEFAULT NULL,
  `team_size` int(11) DEFAULT 0,
  `kyc_status` enum('pending','approved','rejected') DEFAULT 'pending',
  `training_status` enum('not_started','in_progress','completed','expired') DEFAULT 'not_started',
  `training_completion_date` date DEFAULT NULL,
  `kyc_approval_date` date DEFAULT NULL,
  `can_sell` tinyint(1) DEFAULT 0,
  `training_score` int(11) DEFAULT 0,
  `license_status` enum('none','pending','active','expired') DEFAULT 'none',
  `license_expiry_date` datetime DEFAULT NULL,
  `license_paid_amount` decimal(10,2) DEFAULT 0.00,
  `referral_code` varchar(20) DEFAULT NULL,
  `referred_by_code` varchar(20) DEFAULT NULL,
  `advisor_rank` enum('certified','senior','executive') DEFAULT 'certified',
  `total_sales` decimal(10,2) DEFAULT 0.00,
  `team_l2_count` int(11) DEFAULT 0,
  `team_l3_count` int(11) DEFAULT 0,
  `license_type` enum('none','basic','premium') DEFAULT 'none',
  `license_paid_date` date DEFAULT NULL,
  `license_amount` decimal(10,2) DEFAULT 0.00,
  `bio` text DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `postal_code` varchar(20) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `emergency_contact_name` varchar(100) DEFAULT NULL,
  `emergency_contact_phone` varchar(20) DEFAULT NULL,
  `preferences` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `role`, `first_name`, `last_name`, `phone`, `country`, `city`, `address`, `profile_image`, `status`, `email_verified`, `last_login`, `created_at`, `updated_at`, `sponsor_id`, `username`, `full_name`, `level`, `upline_id`, `mca_id`, `team_size`, `kyc_status`, `training_status`, `training_completion_date`, `kyc_approval_date`, `can_sell`, `training_score`, `license_status`, `license_expiry_date`, `license_paid_amount`, `referral_code`, `referred_by_code`, `advisor_rank`, `total_sales`, `team_l2_count`, `team_l3_count`, `license_type`, `license_paid_date`, `license_amount`, `bio`, `state`, `postal_code`, `date_of_birth`, `emergency_contact_name`, `emergency_contact_phone`, `preferences`) VALUES
(1, 'admin@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin', 'Super', 'Admin', '+254700000000', 'Kenya', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-10-22 14:29:47', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(2, 'mca.kenya@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'mca', 'John', 'Kamau', '+254701000000', 'Kenya', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-10-22 19:43:24', 1, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(3, 'mca.tanzania@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'mca', 'Grace', 'Mwangi', '+254702000000', 'Tanzania', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-10-22 19:43:24', 1, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(4, 'mca.uganda@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'mca', 'Peter', 'Ochieng', '+254703000000', 'Uganda', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-10-22 19:43:24', 1, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(5, 'advisor1@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'advisor', 'Mary', 'Wanjiku', '+254704000000', 'Kenya', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-11-23 18:06:52', 2, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, 'ADV000005', NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(6, 'advisor2@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'advisor', 'James', 'Mutua', '+254705000000', 'Kenya', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-11-23 18:06:52', 2, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, 'ADV000006', NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(7, 'advisor3@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'advisor', 'Sarah', 'Njeri', '+254706000000', 'Tanzania', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-11-23 18:06:52', 2, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, 'ADV000007', NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(8, 'client1@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'client', 'David', 'Kiprotich', '+254707000000', 'Kenya', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-10-22 19:43:24', 5, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(9, 'client2@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'client', 'Lucy', 'Akinyi', '+254708000000', 'Kenya', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-10-22 19:43:24', 5, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(10, 'client3@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'client', 'Michael', 'Otieno', '+254709000000', 'Uganda', NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 14:29:47', '2025-10-22 19:43:24', 5, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(11, 'mca.africa@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'mca', '', '', NULL, NULL, NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 19:43:24', '2025-10-22 19:43:24', 1, 'mca_africa', 'John MCA Africa', 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(12, 'mca.east@foreveryoungtours.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'mca', '', '', NULL, NULL, NULL, NULL, NULL, 'active', 0, NULL, '2025-10-22 19:43:24', '2025-10-22 19:43:24', 1, 'mca_east', 'Sarah MCA East', 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(19, 'admin@foreveryoung.com', '$2y$10$Mr7/RbpcIkueovurt1HzN.rYsAfsGWmZOqeFLILysNgp245F7jn8m', 'super_admin', 'Super', 'Admin', '+1234567890', NULL, NULL, NULL, NULL, 'active', 1, NULL, '2025-10-26 18:00:23', '2025-10-26 18:28:46', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(20, 'mca@foreveryoung.com', '$2y$10$FunnRDzvnojL.qJcYtHhdOWc.MIJoNpaHgg6dfWVAGUHwLb9qZ/Ja', 'mca', 'MCA', 'User', '+1234567891', NULL, NULL, NULL, NULL, 'active', 1, NULL, '2025-10-26 18:00:24', '2025-10-26 18:06:16', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(21, 'advisor@foreveryoung.com', '$2y$10$A6sg7U2tGB33ly7lbx9ZW.zpnyJm7Z0r.vG2UzQSdaFZS27jK6/q.', 'advisor', 'Advisor', 'User', '+1234567892', NULL, NULL, NULL, NULL, 'active', 1, NULL, '2025-10-26 18:00:24', '2025-11-23 18:06:52', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, 'ADV000021', NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(22, 'client@foreveryoung.com', '$2y$10$0GLvYk5IIl9codQIW2Byx.1D8luDhTCBTOmRbV5BppQ9dy3Tr5omG', 'client', 'Client', 'User', '+1234567893', NULL, NULL, NULL, NULL, 'active', 1, NULL, '2025-10-26 18:00:24', '2025-10-26 18:28:46', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(23, 'testname450@gmail.com', '$2y$10$oN60lriwsPA3JdA6x/1P2.LlEop0mbVocV0D4EKdwauCJV5x6f84W', 'client', 'Test', 'Name', '+250788712679', NULL, NULL, NULL, NULL, 'active', 0, NULL, '2025-10-30 07:15:37', '2025-10-30 07:15:37', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(0, 'Jacomeorg@gmail.com', '$2y$10$B7V6nRDxOTCnj5AfOeJIkORf2GVFp0Nr7FBF8LQAPr7KopsWaRt2O', 'client', 'Desale', 'ABRAHA', '+818033442695', 'Japan', '埼玉県,', NULL, NULL, 'active', 1, NULL, '2026-01-06 08:07:41', '2026-01-06 08:07:41', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(0, 'ysnc006@gmail.com', '$2y$10$rcwOqVlLWtTB6Ooe2CIBa.OXeRbMo9R9Srw4SrCmBlc7x.zv6Yery', 'client', 'CC', 'HSHS', '+626959595969', 'Indonesia', 'Hshs', NULL, NULL, 'active', 1, NULL, '2026-02-18 02:34:48', '2026-02-18 02:34:48', NULL, NULL, NULL, 1, NULL, NULL, 0, 'pending', 'not_started', NULL, NULL, 0, 0, 'none', NULL, 0.00, NULL, NULL, 'certified', 0.00, 0, 0, 'none', NULL, 0.00, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `user_addresses`
--

CREATE TABLE `user_addresses` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `address_type` enum('shipping','billing','both') DEFAULT 'both',
  `full_name` varchar(255) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `address_line1` varchar(255) NOT NULL,
  `address_line2` varchar(255) DEFAULT NULL,
  `city` varchar(100) NOT NULL,
  `state` varchar(100) DEFAULT NULL,
  `country` varchar(100) NOT NULL,
  `postal_code` varchar(20) NOT NULL,
  `is_default` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_hierarchy_view`
--

CREATE TABLE `user_hierarchy_view` (
  `id` int(11) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `user_name` varchar(201) DEFAULT NULL,
  `user_email` varchar(255) DEFAULT NULL,
  `user_role` enum('super_admin','mca','advisor','client') DEFAULT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `parent_name` varchar(201) DEFAULT NULL,
  `parent_email` varchar(255) DEFAULT NULL,
  `level` int(11) DEFAULT NULL,
  `path` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_memberships`
--

CREATE TABLE `user_memberships` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `tier_id` int(11) NOT NULL,
  `start_date` datetime NOT NULL,
  `expiry_date` datetime NOT NULL,
  `status` enum('active','expired','cancelled') DEFAULT 'active',
  `payment_amount` decimal(10,2) DEFAULT NULL,
  `stripe_payment_id` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `vip_services`
--

CREATE TABLE `vip_services` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `service_type` enum('airport_transfer','concierge','private_tour','meet_greet','lounge_access') NOT NULL,
  `booking_id` int(11) DEFAULT NULL,
  `service_date` datetime DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `details` text DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `status` enum('requested','confirmed','completed','cancelled') DEFAULT 'requested',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `visa_services`
--

CREATE TABLE `visa_services` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `destination_country` varchar(100) NOT NULL,
  `visa_type` varchar(50) DEFAULT NULL,
  `application_status` enum('pending','processing','approved','rejected','delivered') DEFAULT 'pending',
  `passport_number` varchar(50) DEFAULT NULL,
  `passport_expiry` date DEFAULT NULL,
  `travel_date` date DEFAULT NULL,
  `documents` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`documents`)),
  `fee_amount` decimal(10,2) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `assigned_to` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `wishlist`
--

CREATE TABLE `wishlist` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `tours`
--
ALTER TABLE `tours`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `tours`
--
ALTER TABLE `tours`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=58;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
