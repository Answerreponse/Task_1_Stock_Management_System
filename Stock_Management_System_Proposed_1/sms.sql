-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 29, 2026 at 10:29 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sms`
--

-- --------------------------------------------------------

--
-- Table structure for table `product`
--

CREATE TABLE `product` (
  `productCode` varchar(50) NOT NULL,
  `productName` varchar(100) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `quantityInStock` int(11) DEFAULT NULL,
  `unitPrice` decimal(10,2) DEFAULT NULL,
  `supplierName` varchar(100) DEFAULT NULL,
  `dateReceived` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product`
--

INSERT INTO `product` (`productCode`, `productName`, `category`, `quantityInStock`, `unitPrice`, `supplierName`, `dateReceived`) VALUES
('ddd', 'dddd', 'ddddd', 3333, 333.00, 'ddddd', '2026-05-03'),
('qqq', 'callotes', 'foor', 232, 1000.00, 'gasore', '2026-05-21'),
('qqqsdsd', 'callotes', 'foor', 2, 1000.00, 'gasore', '2026-05-21'),
('qqqsdsdssa', 'callotes', 'foor', 2, 1000.00, 'gasore', '2026-05-21'),
('sccc', 'ffggfg', 'dfdf', 323, 465.00, 'vbffg', '2026-05-13'),
('we', 'maize', 'food', 12, 2000.00, 'kagabo', '2026-05-13');

-- --------------------------------------------------------

--
-- Table structure for table `stocktransaction`
--

CREATE TABLE `stocktransaction` (
  `transactionId` int(11) NOT NULL,
  `productCode` varchar(50) DEFAULT NULL,
  `warehouseCode` varchar(50) DEFAULT NULL,
  `transactionDate` date DEFAULT NULL,
  `quantityMoved` int(11) DEFAULT NULL,
  `transactionType` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stocktransaction`
--

INSERT INTO `stocktransaction` (`transactionId`, `productCode`, `warehouseCode`, `transactionDate`, `quantityMoved`, `transactionType`) VALUES
(2, 'we', 'wwww', '2026-05-13', 332, 'eeww'),
(4, 'qqq', 'wwww', '2026-05-08', 2, 'rere'),
(5, 'qqq', 'wwww', '2026-05-20', 21, 'wwews'),
(6, 'we', 'sssssaadddd', '2026-05-13', 2, 'ssd');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`) VALUES
(1, 'bene', '12');

-- --------------------------------------------------------

--
-- Table structure for table `warehouse`
--

CREATE TABLE `warehouse` (
  `warehouseCode` varchar(50) NOT NULL,
  `warehouseName` varchar(100) DEFAULT NULL,
  `warehouseLocation` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `warehouse`
--

INSERT INTO `warehouse` (`warehouseCode`, `warehouseName`, `warehouseLocation`) VALUES
('ddddd', 'ddddd', 'ddddd'),
('sss', 'aasw', 'kigali'),
('sssssaadddd', 'aaswawssa', 'rubavu'),
('wwww', 'well', 'musanze');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`productCode`);

--
-- Indexes for table `stocktransaction`
--
ALTER TABLE `stocktransaction`
  ADD PRIMARY KEY (`transactionId`),
  ADD KEY `fk_product` (`productCode`),
  ADD KEY `fk_warehouse` (`warehouseCode`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `warehouse`
--
ALTER TABLE `warehouse`
  ADD PRIMARY KEY (`warehouseCode`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `stocktransaction`
--
ALTER TABLE `stocktransaction`
  MODIFY `transactionId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `stocktransaction`
--
ALTER TABLE `stocktransaction`
  ADD CONSTRAINT `fk_product` FOREIGN KEY (`productCode`) REFERENCES `product` (`productCode`),
  ADD CONSTRAINT `fk_warehouse` FOREIGN KEY (`warehouseCode`) REFERENCES `warehouse` (`warehouseCode`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
