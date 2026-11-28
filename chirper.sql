-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 28-11-2026 a las 01:53:35
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `chirper`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `chirps`
--

CREATE TABLE `chirps` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `text` varchar(280) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `chirps`
--

INSERT INTO `chirps` (`id`, `user_id`, `text`, `created_at`) VALUES
(3, 1, 'dsgfaefgh', '2026-11-20 16:25:42'),
(4, 1, 'hola', '2026-11-20 16:25:44'),
(5, 2, 'fgg', '2026-11-20 16:25:55'),
(6, 2, 'eghfd', '2026-11-20 16:26:11'),
(7, 1, 'Este es mi primer chirp de prueba con Mocha', '2026-11-24 21:59:58'),
(8, 1, 'Este texto ha sido modificado con Mocha', '2026-11-24 22:04:32'),
(10, 1, 'Este es mi primer chirp de prueba con Mocha', '2026-11-24 22:04:52'),
(11, 1, 'Este texto ha sido modificado con Mocha', '2026-11-24 22:06:34'),
(13, 2, 'mensajso dieh0dgb', '2026-11-27 23:21:27'),
(14, 1, 'Este es mi primer chirp de prueba con Mocha', '2026-11-27 23:27:29'),
(15, 1, 'Este texto ha sido modificado con Mocha', '2026-11-27 23:38:50');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(30) NOT NULL,
  `password_hash` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `users`
--

INSERT INTO `users` (`id`, `username`, `password_hash`, `created_at`) VALUES
(1, 'antoni', '$2b$10$wRSfKlPWItpQYvAKg4crW.UCABoyS3UYOcJsSHyMNmsi1g98KvnI6', '2026-11-20 16:24:07'),
(2, 'antonio', '$2b$10$C3BAFHgcm3Y1RW9r9Q30PuwPoWLiExC0LIv6WcnS172hTpjHtBsAO', '2026-11-20 16:25:52');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `chirps`
--
ALTER TABLE `chirps`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indices de la tabla `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `chirps`
--
ALTER TABLE `chirps`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT de la tabla `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `chirps`
--
ALTER TABLE `chirps`
  ADD CONSTRAINT `chirps_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
