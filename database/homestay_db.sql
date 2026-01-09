-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th1 09, 2026 lúc 01:40 PM
-- Phiên bản máy phục vụ: 10.4.24-MariaDB
-- Phiên bản PHP: 8.1.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `homestay_db`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` bigint(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  `username` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `email`, `full_name`, `password`, `phone_number`, `role`, `username`) VALUES
(1, 'thang@gmail.com', 'Ho Quoc Thang', '$2a$10$xSV1Ul9k1/qlsENQZ7e0NOFGqjnPJLbtu3dR/MeG/XabzXglMC0QO', '0842875557', 'USER', 'thangho'),
(2, 'thangbike1412@gmail.com', 'Hồ Quốc Thắng', '$2a$10$JWqorQ2M.r0wa5UI9AxGj.9PAO2R4FpGE/L58JYgMSfPKoALucNXe', '0123456789', 'USER', 'thang'),
(3, 'vien@gmail.com', 'Viên đẹp trai', '$2a$10$g.t.K76iWpV5EWVvA9liVuHArfeNIZUvMMo9uvy7Gy.BIXZ.oyFey', '0123456789', 'USER', 'vien'),
(4, 'adminvip@gmail.com', 'adminvip', '$2a$10$xztcJ7H25jYGD1bqviG1wujBFf/r.uoYhaMjyOYBNNpdGu1ecrnem', '0999999999', 'USER', 'adminvip'),
(5, 'adminvip1@gmail.com', 'admin1', '$2a$10$R5piJjUy4Pt08EX1Q.RouOYeohy7rFfmZyzKva0T316sbERKRLhUK', '01111111111', 'USER', 'adminhai');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_6dotkott2kjsp8vw4d0m25fb7` (`email`),
  ADD UNIQUE KEY `UK_r43af9ap4edm43mmtq01oddj6` (`username`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
