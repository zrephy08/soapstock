-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 13, 2024 at 08:09 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.0.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `laundry_inventory`
--

-- --------------------------------------------------------

--
-- Table structure for table `activity_log`
--

CREATE TABLE `activity_log` (
  `log_id` int(7) UNSIGNED ZEROFILL NOT NULL,
  `user_id` int(5) UNSIGNED ZEROFILL NOT NULL,
  `act` varchar(255) NOT NULL,
  `date` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `activity_log`
--

INSERT INTO `activity_log` (`log_id`, `user_id`, `act`, `date`) VALUES
(0000024, 00038, 'Added a new user account: juber', '2024-12-04 22:17:11'),
(0000025, 00038, 'Updated a user account information: juber', '2024-12-04 22:17:18'),
(0000026, 00038, 'Updated a user account information: test', '2024-12-04 23:27:57'),
(0000027, 00038, 'Updated a user account information: test', '2024-12-04 23:32:21'),
(0000028, 00038, 'Updated a user account information: test', '2024-12-04 23:32:53'),
(0000029, 00038, 'Updated a user account information: john', '2024-12-04 23:34:48'),
(0000030, 00038, 'Updated a user account information: zrephy', '2024-12-05 09:17:59'),
(0000031, 00038, 'Added a customer: test', '2024-12-05 09:22:10'),
(0000032, 00038, 'Added a customer: test1', '2024-12-05 09:26:48'),
(0000033, 00038, 'Updated a customer: test_new', '2024-12-05 09:27:31'),
(0000034, 00038, 'Updated a customer: test_new1', '2024-12-05 09:28:01'),
(0000035, 00038, 'Deleted a customer: test_new1', '2024-12-05 09:28:25'),
(0000036, 00038, 'Deleted a customer: test_new', '2024-12-05 09:28:36'),
(0000037, 00038, 'Added a new user account: test_new', '2024-12-05 09:32:05'),
(0000038, 00038, 'Updated a user account information: test_new1', '2024-12-05 09:33:31'),
(0000039, 00038, 'Updated a user account information: test_new1', '2024-12-05 09:33:56'),
(0000041, 00038, 'Deleted a user account: test_new1', '2024-12-05 09:41:19'),
(0000044, 00038, 'Deleted a customer: added', '2024-12-05 09:44:21'),
(0000045, 00038, 'Added an inventory item: test', '2024-12-05 09:45:33'),
(0000046, 00038, 'Added an inventory item: test1', '2024-12-05 09:45:44'),
(0000047, 00038, 'Updated an inventory item: testedit', '2024-12-05 09:46:16'),
(0000048, 00038, 'Updated an inventory item: test3', '2024-12-05 09:46:33'),
(0000049, 00038, 'Updated an inventory item: test3', '2024-12-05 09:46:48'),
(0000050, 00038, 'Deleted an inventory item: test3', '2024-12-05 09:47:13'),
(0000051, 00038, 'Deleted an inventory item: testedit', '2024-12-05 09:47:17'),
(0000052, 00038, 'Added a new order', '2024-12-05 09:52:23'),
(0000053, 00038, 'Updated an order.', '2024-12-05 09:54:38'),
(0000054, 00038, 'Updated an order.', '2024-12-05 09:55:18'),
(0000055, 00038, 'Added a laundry item: item24', '2024-12-05 09:57:43'),
(0000056, 00038, 'Updated a laundry item: itemsss24', '2024-12-05 10:00:03'),
(0000057, 00038, 'Deleted a laundry item: itemsss24', '2024-12-05 10:01:07'),
(0000058, 00038, 'Deleted an order.', '2024-12-05 10:02:49'),
(0000059, 00038, 'Updated a user account information: john', '2024-12-05 10:08:13'),
(0000060, 00038, 'Updated a user account information: gwapo', '2024-12-11 10:49:56'),
(0000061, 00050, 'Added a customer: testing1', '2024-12-11 10:50:26'),
(0000062, 00050, 'Deleted a customer: testing1', '2024-12-11 10:50:30'),
(0000063, 00038, 'Updated a user account information: testttt1', '2024-12-12 22:31:12'),
(0000065, 00038, 'Deleted an order.', '2024-12-13 08:34:59');

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `customer_id` int(4) UNSIGNED ZEROFILL NOT NULL,
  `name` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `phone_num` varchar(15) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`customer_id`, `name`, `address`, `phone_num`) VALUES
(0001, 'zrephy', 'Gango purok 3', '09122936552'),
(0003, 'juber', 'Purok 3 Gango Ozamiz City', '09122936552'),
(0004, 'zen', 'Catadman Ozamiz City', '09122936553');

-- --------------------------------------------------------

--
-- Table structure for table `inventory`
--

CREATE TABLE `inventory` (
  `inventory_id` int(3) UNSIGNED ZEROFILL NOT NULL,
  `item_name` varchar(255) NOT NULL,
  `item_type` enum('supply','equipment') NOT NULL,
  `quantity` int(11) DEFAULT 0,
  `status` enum('available','in use','maintenance') DEFAULT 'available',
  `last_updated` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `inventory`
--

INSERT INTO `inventory` (`inventory_id`, `item_name`, `item_type`, `quantity`, `status`, `last_updated`) VALUES
(001, 'Laundry Detergent', 'supply', 50, 'available', '2024-12-04 13:09:44'),
(002, 'Fabric Softener', 'supply', 30, 'available', '2024-12-04 13:09:44'),
(003, 'Bleach', 'supply', 20, 'available', '2024-12-04 13:09:44'),
(004, 'Washing Powder', 'supply', 60, 'available', '2024-12-04 13:09:44'),
(005, 'Dryer Sheets', 'supply', 40, 'available', '2024-12-04 13:09:44'),
(006, 'Washing Machine A', 'equipment', 1, 'available', '2024-12-04 15:21:15'),
(007, 'Dryer A', 'equipment', 1, 'in use', '2024-12-04 15:21:22'),
(008, 'Ironing Machine', 'equipment', 1, 'maintenance', '2024-12-04 15:21:27'),
(009, 'Washing Machine B', 'equipment', 1, 'available', '2024-12-04 15:21:31'),
(010, 'Dryer B', 'equipment', 1, 'available', '2024-12-04 15:21:35');

-- --------------------------------------------------------

--
-- Table structure for table `items`
--

CREATE TABLE `items` (
  `item_id` int(3) UNSIGNED ZEROFILL NOT NULL,
  `order_id` int(6) UNSIGNED ZEROFILL NOT NULL,
  `item_desc` varchar(255) NOT NULL,
  `quantity` int(11) DEFAULT 0,
  `weight` decimal(7,2) NOT NULL,
  `price` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `items`
--

INSERT INTO `items` (`item_id`, `order_id`, `item_desc`, `quantity`, `weight`, `price`) VALUES
(012, 000014, 'item1', 1, 2.00, 6.00),
(013, 000014, 'item2', 2, 3.00, 18.00),
(015, 000014, 'item3', 2, 2.00, 12.00),
(016, 000015, 'item11', 2, 3.00, 18.00),
(017, 000015, 'item12', 2, 1.00, 6.00),
(018, 000015, 'item13', 3, 4.00, 36.00);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `order_id` int(6) UNSIGNED ZEROFILL NOT NULL,
  `customer_id` int(4) UNSIGNED ZEROFILL NOT NULL,
  `order_date` datetime DEFAULT current_timestamp(),
  `status` enum('pending','in progress','completed','cancelled') DEFAULT 'pending',
  `total_amount` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`order_id`, `customer_id`, `order_date`, `status`, `total_amount`) VALUES
(000014, 0003, '2024-12-03 18:28:00', 'pending', 36.00),
(000015, 0001, '2024-12-03 23:59:00', 'completed', 60.00);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(5) UNSIGNED ZEROFILL NOT NULL,
  `username` varchar(255) NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('STAFF','ADMIN') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `username`, `first_name`, `last_name`, `email`, `password`, `role`) VALUES
(00038, 'admin', 'juber', 'sahiol', 'juber@gmail.com', '$2y$10$tlhXl2wScHTzO.ievym9mu2ExYKc2aYLkMC3rEkvlD8XogQkAEt2O', 'ADMIN'),
(00039, 'juber', 'Aljubehr', 'Sahiol', 'zrephy08@gmail.com', '$2y$10$42fnIKkY8r4p.GCyEhgHuel.MIZx64Wa2Z3rEeDYQI0BHTE7hVk4.', 'STAFF'),
(00045, 'test', 'test1', 'test2', 'test@gmail.com', '$2y$10$DVgpakGCqWYAD/YtlIDM8.tjsOfUQ.5gjne9KI1G/CW0Nn26CGctq', 'STAFF'),
(00046, 'john', 'john', 'sanapo', 'john29@gmail.com', '$2y$10$5t7/K9hH.HzvrIq0s55UcuPGgnGEFpczxim2Ht3kmMAsNte/mC1iy', 'STAFF'),
(00050, 'gwapo', 'zrephy', 'steldt', 'zrephy08@gmail.com', '$2y$10$ekdw8.u5Pc67qKiOGwKQUeE8lgy88e4F8y33Ooqr9pDj7IFbtU3Ju', 'STAFF'),
(00051, 'testttt1', 'testtt111', 'teest11', 'zrephy08@gmail.com', '$2y$10$QY8cMozM4dg6bMjMWTK5q.pqswPyyuRLkQshTHlCNtl6to6O6a.A6', 'STAFF');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity_log`
--
ALTER TABLE `activity_log`
  ADD PRIMARY KEY (`log_id`),
  ADD KEY `fk_user_id` (`user_id`);

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`customer_id`);

--
-- Indexes for table `inventory`
--
ALTER TABLE `inventory`
  ADD PRIMARY KEY (`inventory_id`);

--
-- Indexes for table `items`
--
ALTER TABLE `items`
  ADD PRIMARY KEY (`item_id`),
  ADD KEY `fk_order` (`order_id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `fk_customer1` (`customer_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activity_log`
--
ALTER TABLE `activity_log`
  MODIFY `log_id` int(7) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `customer_id` int(4) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `inventory`
--
ALTER TABLE `inventory`
  MODIFY `inventory_id` int(3) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `items`
--
ALTER TABLE `items`
  MODIFY `item_id` int(3) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(6) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(5) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `activity_log`
--
ALTER TABLE `activity_log`
  ADD CONSTRAINT `fk_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);

--
-- Constraints for table `items`
--
ALTER TABLE `items`
  ADD CONSTRAINT `fk_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`);

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_customer1` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`customer_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
