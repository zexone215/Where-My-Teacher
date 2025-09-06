-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Aug 27, 2025 at 12:09 PM
-- Server version: 8.4.3
-- PHP Version: 8.3.16

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_app`
--

-- --------------------------------------------------------


--
-- Table structure for table `teachers`
--





--
-- Dumping data for table `teacher_schedules`
--

INSERT INTO `teacher_schedules` (`id`, `teacher_id`, `day`, `time`, `subject`, `room`, `class`) VALUES
(1, 1, 'Senin', '08.00 – 12.00', 'Mata Pelajaran', 'B4', 'XI RPL 4'),
(2, 1, 'Senin', '15.00 – 15.50', 'Mata Pelajaran', 'C3', 'XI RPL 3'),
(3, 1, 'Selasa', '09.40 – 12.00', 'Mata Pelajaran', 'C3', 'XI RPL 2'),
(4, 1, 'Rabu', '13.00 – 15.50', 'Mata Pelajaran', 'C3', 'XI RPL 1'),
(5, 1, 'Kamis', '07.30 – 11.20', 'Mata Pelajaran', 'B4', 'XI RPL 2'),
(6, 1, 'Kamis', '13.00 – 14.25', 'Mata Pelajaran', 'C3', 'XI RPL 4'),
(7, 1, 'Jumat', '08.00 – 11.15', 'Mata Pelajaran', 'Q3', 'XI RPL 3'),
(8, 1, 'Jumat', '14.15 – 16.45', 'Mata Pelajaran', 'B4', 'XI RPL 1'),
(9, 2, 'Senin', '08.00 - 15.00', 'RPL', 'Q3', 'XI RPL 2'),
(10, 2, 'Selasa', '07.30 – 15.00', 'RPL', 'Q1', 'XI RPL 3'),
(11, 2, 'Rabu', '13.00 – 15.50', 'RPL', 'Q3', 'XI RPL 4'),
(12, 2, 'Kamis', '07.30 – 15.50', 'RPL', 'Q1', 'XI RPL 1'),
(13, 3, 'Senin', '08.00 - 15.50', 'RPL', 'Q1', 'XI RPL 1'),
(14, 3, 'Selasa', '07.30 – 15.50', 'RPL', 'B4', 'XI RPL 4'),
(15, 3, 'Rabu', '07.30 – 15.50', 'RPL', 'B4', 'XI RPL 3'),
(16, 3, 'Jumat', '08.00 – 15.50', 'RPL', 'C3', 'XI RPL 2'),
(17, 4, 'Senin', '09.55 – 12.00', 'SIJA', 'C3', 'XI RPL 3'),
(18, 4, 'Senin', '13.00– 15.10', 'SIJA', 'B4', 'XI RPL 4'),
(19, 4, 'Selasa', '13.00 – 15.50', 'SIJA', 'C3', 'XI RPL 2'),
(20, 4, 'Kamis', '11.20 – 13.45', 'SIJA', 'B4', 'XI RPL 2'),
(21, 4, 'Kamis', '14.25 – 15.50', 'SIJA', 'C3', 'XI RPL 4'),
(22, 4, 'Jumat', '08.00 – 14.15', 'SIJA', 'B4', 'XI RPL 1'),
(23, 4, 'Jumat', '14.55 – 16.45', 'SIJA', 'Q3', 'XI RPL 3'),
(24, 5, 'Selasa', '07.30 - 15.50', 'RPL', 'Q3', 'XI RPL 1'),
(25, 5, 'Rabu', '07.30 - 15.50', 'RPL', 'Q3', 'XI RPL 2'),
(26, 5, 'Kamis', '07.30 - 15.50', 'RPL', 'Q3', 'XI RPL 3'),
(27, 5, 'Jumat', '07.30 - 15.50', 'RPL', 'Q3', 'XI RPL 4'),
(28, 6, 'Senin', '08.00 - 09.15', 'KKA', 'G3', 'X RPL4'),
(29, 6, 'Senin', '09.15-12.00', 'DPK', 'G2', 'X RPL1'),
(30, 6, 'Senin', '13.00 - 14.25', 'DPK', 'MS2', 'X RPL1'),
(31, 6, 'Rabu', '08.55 - 15.50', 'DPK', 'G2', 'X RPL3'),
(32, 6, 'Kamis', '10.35 -12.00', 'DPK', 'G3', 'X RPL1'),
(33, 6, 'Kamis', '13.00-15.50', 'DPK', 'MS2', 'X RPL 1'),
(34, 6, 'Jumat', '08.00 - 10.50', 'DPK', 'G2', 'X RPL3'),
(35, 7, 'Selasa', '07.30 - 10.20', 'INF', 'G2', 'X RPL3'),
(36, 7, 'Selasa', '13.00 - 15.50', 'INF', 'LR', 'X RPL 1'),
(37, 7, 'Rabu', '07.30 - 10.20', 'INF', 'MS5', 'X RPL2'),
(38, 7, 'Rabu', '11.20 - 15.50', 'INF', 'MS 3', 'X MT 1'),
(39, 7, 'Kamis', '08.55 - 10.20', 'KKA', 'G2', 'X RPL3'),
(40, 7, 'Jumat', '08.00 - 10.50', 'INF', 'G3', 'X RPL4'),
(41, 8, 'Senin', '08.00 – 09.55', 'PEMWEB', 'C3', 'XI RPL3'),
(42, 8, 'Senin', '10.45 – 14.25', 'DPK', 'A5', 'X RPL4'),
(43, 8, 'Selasa', '07.30 – 9.40', 'PEMWEB', 'C3', 'XI RPL2'),
(44, 8, 'Selasa', '10.35– 14.25', 'DPK', 'A5', 'X RPL4'),
(45, 8, 'Rabu', '07.30 – 12.00', 'PEMWEB', 'C3', 'XI RPL1'),
(46, 8, 'Rabu', '13.00 – 15.50', 'DPK', 'A5', 'X RPL4'),
(47, 8, 'Kamis', '07.30 – 12.00', 'PEMWEB', 'C3', 'XI RPL4'),
(48, 8, 'Kamis', '13.00 – 15.50', 'PEMWEB', 'B4', 'XI RPL2'),
(49, 8, 'Jumat', '10.50 – 14.10', 'PEMWEB', 'Q3', 'XI RPL3'),
(50, 8, 'Jumat', '14.10 – 15.10', 'KKA', 'MS2', 'X RPL2');

--
-- Indexes for dumped tables
--

--

--
-- Indexes for table `teacher_schedules`
--
ALTER TABLE `teacher_schedules`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `teachers`
--
ALTER TABLE `teachers`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `teacher_schedules`
--
ALTER TABLE `teacher_schedules`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `teacher_schedules`
--
ALTER TABLE `teacher_schedules`
  ADD CONSTRAINT `teacher_schedules_ibfk_1` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE CASCADE;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
