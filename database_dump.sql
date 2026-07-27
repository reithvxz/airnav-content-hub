-- MariaDB dump 10.19  Distrib 10.4.28-MariaDB, for osx10.10 (x86_64)
--
-- Host: localhost    Database: airnav
-- ------------------------------------------------------
-- Server version	10.4.28-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `Contribution`
--

DROP TABLE IF EXISTS `Contribution`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `Contribution` (
  `id` varchar(191) NOT NULL,
  `submission_id` varchar(191) NOT NULL,
  `category` enum('DIRECTOR','VIDEOGRAPHER','EDITOR','PERWAKILAN','DESIGN_TEMPLATE','DESIGN_GAMBAR') NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `points` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `Contribution_submission_id_fkey` (`submission_id`),
  KEY `Contribution_user_id_fkey` (`user_id`),
  CONSTRAINT `Contribution_submission_id_fkey` FOREIGN KEY (`submission_id`) REFERENCES `Submission` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `Contribution_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Contribution`
--

LOCK TABLES `Contribution` WRITE;
/*!40000 ALTER TABLE `Contribution` DISABLE KEYS */;
INSERT INTO `Contribution` VALUES ('0f115a31-136c-455e-aa9d-781c582818d2','a0b16c45-e699-4c35-8a33-88e17e7d669b','EDITOR','c0129789-8d55-4783-8152-c4d5ab7350c2',30),('57646801-696e-4771-a81a-378d49017c56','a0b16c45-e699-4c35-8a33-88e17e7d669b','DIRECTOR','92f662ef-086a-4db1-ac1e-20311f4d746e',20),('7355f498-82f1-4cc3-a2bb-bff8dba86a01','a0b16c45-e699-4c35-8a33-88e17e7d669b','PERWAKILAN','4223e41d-9d79-4abf-818b-3cc14f42a701',20),('9c1013c0-8b99-4395-9b0d-2f2170c9dd7a','a0b16c45-e699-4c35-8a33-88e17e7d669b','VIDEOGRAPHER','4223e41d-9d79-4abf-818b-3cc14f42a701',20),('b80c89d9-c880-4635-a73b-27f92ef62d16','a0b16c45-e699-4c35-8a33-88e17e7d669b','DESIGN_TEMPLATE','4fa193c1-056c-48f5-bd78-dbb1e0329634',20),('cc28ee75-0d4c-4067-870f-e52005009ea5','a0b16c45-e699-4c35-8a33-88e17e7d669b','DESIGN_GAMBAR','4223e41d-9d79-4abf-818b-3cc14f42a701',10);
/*!40000 ALTER TABLE `Contribution` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Notification`
--

DROP TABLE IF EXISTS `Notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `Notification` (
  `id` varchar(191) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `type` enum('NEW_SUBMISSION','FORWARDED','REJECTED','PUBLISHED','POINTS_AWARDED') NOT NULL,
  `message` varchar(191) NOT NULL,
  `submission_id` varchar(191) DEFAULT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`),
  KEY `Notification_user_id_fkey` (`user_id`),
  CONSTRAINT `Notification_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Notification`
--

LOCK TABLES `Notification` WRITE;
/*!40000 ALTER TABLE `Notification` DISABLE KEYS */;
INSERT INTO `Notification` VALUES ('08fb8d45-2140-436c-ac0c-5f7879025461','4223e41d-9d79-4abf-818b-3cc14f42a701','POINTS_AWARDED','You earned 20 points for PERWAKILAN on Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:48:08.736'),('0e355e9f-0d9f-47be-93db-8c33b5466662','4223e41d-9d79-4abf-818b-3cc14f42a701','POINTS_AWARDED','You earned 20 points for VIDEOGRAPHER on Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:48:08.736'),('556d16dc-404d-409f-b56f-3623fe957cad','f6f7426c-70ef-4d4c-b9c4-86614ed56650','NEW_SUBMISSION','New submission pending review: Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:46:58.605'),('616c8460-c445-450a-89ed-7b1e49bf41f7','4fa193c1-056c-48f5-bd78-dbb1e0329634','POINTS_AWARDED','You earned 20 points for DESIGN_TEMPLATE on Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:48:08.736'),('656308e4-77c2-4e9b-9af5-2bbbbb5e0ade','c0129789-8d55-4783-8152-c4d5ab7350c2','POINTS_AWARDED','You earned 30 points for EDITOR on Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:48:08.736'),('8241f641-b65e-49f9-9e3d-5b88bd351b4a','8f74a2a4-9607-4728-af8d-4efa6258737a','FORWARDED','Submission forwarded for final approval: Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:47:39.403'),('85f4672e-35bb-4d81-8159-6547c5bbafaa','d4a63244-8566-4bc0-bead-044b29c7a00f','NEW_SUBMISSION','New submission pending review: Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:46:58.605'),('8a6918e1-b9b4-4100-9863-570b06284653','92f662ef-086a-4db1-ac1e-20311f4d746e','POINTS_AWARDED','You earned 20 points for DIRECTOR on Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:48:08.736'),('90b26caf-75f8-4608-82d3-ba8406da2948','5c407af7-e3ed-47d4-9690-ed7d225fc583','FORWARDED','Submission forwarded for final approval: Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:47:39.403'),('ca03ce53-ce96-4f37-ac15-49980d5f5a04','c0129789-8d55-4783-8152-c4d5ab7350c2','PUBLISHED','Your submission has been published to Instagram!','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:48:08.737'),('f605f91f-d046-4a8a-aeb2-1f76a002e518','4223e41d-9d79-4abf-818b-3cc14f42a701','POINTS_AWARDED','You earned 10 points for DESIGN_GAMBAR on Hari Penerbangan Nasional','a0b16c45-e699-4c35-8a33-88e17e7d669b',0,'2026-07-24 08:48:08.736');
/*!40000 ALTER TABLE `Notification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `PointTransaction`
--

DROP TABLE IF EXISTS `PointTransaction`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `PointTransaction` (
  `id` varchar(191) NOT NULL,
  `user_id` varchar(191) NOT NULL,
  `submission_id` varchar(191) NOT NULL,
  `category` varchar(191) NOT NULL,
  `points` int(11) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`),
  KEY `PointTransaction_user_id_fkey` (`user_id`),
  KEY `PointTransaction_submission_id_fkey` (`submission_id`),
  CONSTRAINT `PointTransaction_submission_id_fkey` FOREIGN KEY (`submission_id`) REFERENCES `Submission` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `PointTransaction_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `PointTransaction`
--

LOCK TABLES `PointTransaction` WRITE;
/*!40000 ALTER TABLE `PointTransaction` DISABLE KEYS */;
INSERT INTO `PointTransaction` VALUES ('28cdc3e1-4700-4718-926e-0486b75db7aa','4223e41d-9d79-4abf-818b-3cc14f42a701','a0b16c45-e699-4c35-8a33-88e17e7d669b','DESIGN_GAMBAR',10,'2026-07-24 08:48:08.734'),('433c993a-4589-42c1-9909-e4d7006383c0','4223e41d-9d79-4abf-818b-3cc14f42a701','a0b16c45-e699-4c35-8a33-88e17e7d669b','VIDEOGRAPHER',20,'2026-07-24 08:48:08.734'),('612fce66-ed0a-4b14-8c0b-2b91a93dac30','c0129789-8d55-4783-8152-c4d5ab7350c2','a0b16c45-e699-4c35-8a33-88e17e7d669b','EDITOR',30,'2026-07-24 08:48:08.734'),('7bdefc10-ccc5-49c2-921e-a930a45bad5b','4fa193c1-056c-48f5-bd78-dbb1e0329634','a0b16c45-e699-4c35-8a33-88e17e7d669b','DESIGN_TEMPLATE',20,'2026-07-24 08:48:08.734'),('b5c94bac-a136-4180-bd21-b7bdf66c9012','92f662ef-086a-4db1-ac1e-20311f4d746e','a0b16c45-e699-4c35-8a33-88e17e7d669b','DIRECTOR',20,'2026-07-24 08:48:08.734'),('ee0fb248-882c-4ed1-b0e9-38908368a3f5','4223e41d-9d79-4abf-818b-3cc14f42a701','a0b16c45-e699-4c35-8a33-88e17e7d669b','PERWAKILAN',20,'2026-07-24 08:48:08.734');
/*!40000 ALTER TABLE `PointTransaction` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Submission`
--

DROP TABLE IF EXISTS `Submission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `Submission` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `category` enum('DAILY_NEWS','UCAPAN','AVIQU','NAVIMAN','KEGIATAN_EKSTERNAL','LAINNYA') NOT NULL,
  `description` text NOT NULL,
  `status` enum('PENDING_SEKRE','PENDING_KETUA','REJECTED','PUBLISHED') NOT NULL DEFAULT 'PENDING_SEKRE',
  `caption` text DEFAULT NULL,
  `rejection_reason` text DEFAULT NULL,
  `rejected_by_role` enum('viewer','ketua','sekretaris','employee') DEFAULT NULL,
  `submitted_by` varchar(191) NOT NULL,
  `reviewed_by` varchar(191) DEFAULT NULL,
  `approved_by` varchar(191) DEFAULT NULL,
  `ig_post_id` varchar(191) DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL,
  `published_at` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Submission_submitted_by_fkey` (`submitted_by`),
  KEY `Submission_reviewed_by_fkey` (`reviewed_by`),
  KEY `Submission_approved_by_fkey` (`approved_by`),
  CONSTRAINT `Submission_approved_by_fkey` FOREIGN KEY (`approved_by`) REFERENCES `User` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Submission_reviewed_by_fkey` FOREIGN KEY (`reviewed_by`) REFERENCES `User` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Submission_submitted_by_fkey` FOREIGN KEY (`submitted_by`) REFERENCES `User` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Submission`
--

LOCK TABLES `Submission` WRITE;
/*!40000 ALTER TABLE `Submission` DISABLE KEYS */;
INSERT INTO `Submission` VALUES ('a0b16c45-e699-4c35-8a33-88e17e7d669b','Hari Penerbangan Nasional','UCAPAN','','PUBLISHED','Ini caption AirNav',NULL,NULL,'c0129789-8d55-4783-8152-c4d5ab7350c2','d4a63244-8566-4bc0-bead-044b29c7a00f','8f74a2a4-9607-4728-af8d-4efa6258737a','mock_ig_id_1784882888730','2026-07-24 08:46:58.565','2026-07-24 08:48:08.730','2026-07-24 08:48:08.730');
/*!40000 ALTER TABLE `Submission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `SubmissionMedia`
--

DROP TABLE IF EXISTS `SubmissionMedia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `SubmissionMedia` (
  `id` varchar(191) NOT NULL,
  `submission_id` varchar(191) NOT NULL,
  `file_url` varchar(191) NOT NULL,
  `file_type` enum('image','video') NOT NULL,
  `sort_order` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `SubmissionMedia_submission_id_fkey` (`submission_id`),
  CONSTRAINT `SubmissionMedia_submission_id_fkey` FOREIGN KEY (`submission_id`) REFERENCES `Submission` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `SubmissionMedia`
--

LOCK TABLES `SubmissionMedia` WRITE;
/*!40000 ALTER TABLE `SubmissionMedia` DISABLE KEYS */;
INSERT INTO `SubmissionMedia` VALUES ('d5dca1ea-2031-4cb3-815b-25794d27b72a','a0b16c45-e699-4c35-8a33-88e17e7d669b','/uploads/1784882804406-Spiderman2.jpg','image',0);
/*!40000 ALTER TABLE `SubmissionMedia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `TimelineItem`
--

DROP TABLE IF EXISTS `TimelineItem`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `TimelineItem` (
  `id` varchar(191) NOT NULL,
  `title` varchar(191) NOT NULL,
  `scheduled_date` date NOT NULL,
  `category` varchar(191) DEFAULT NULL,
  `status` enum('PLANNED','IN_PROGRESS','DONE') NOT NULL DEFAULT 'PLANNED',
  `notes` text DEFAULT NULL,
  `submission_id` varchar(191) DEFAULT NULL,
  `created_by` varchar(191) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `TimelineItem_submission_id_fkey` (`submission_id`),
  KEY `TimelineItem_created_by_fkey` (`created_by`),
  CONSTRAINT `TimelineItem_created_by_fkey` FOREIGN KEY (`created_by`) REFERENCES `User` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `TimelineItem_submission_id_fkey` FOREIGN KEY (`submission_id`) REFERENCES `Submission` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TimelineItem`
--

LOCK TABLES `TimelineItem` WRITE;
/*!40000 ALTER TABLE `TimelineItem` DISABLE KEYS */;
/*!40000 ALTER TABLE `TimelineItem` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `User`
--

DROP TABLE IF EXISTS `User`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `User` (
  `id` varchar(191) NOT NULL,
  `nik` varchar(191) NOT NULL,
  `name` varchar(191) NOT NULL,
  `jabatan` varchar(191) NOT NULL,
  `jabatan_tim` varchar(191) NOT NULL,
  `role` enum('viewer','ketua','sekretaris','employee') NOT NULL,
  `password_hash` varchar(191) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_nik_key` (`nik`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `User`
--

LOCK TABLES `User` WRITE;
/*!40000 ALTER TABLE `User` DISABLE KEYS */;
INSERT INTO `User` VALUES ('0e5f6967-be5b-4204-8bd2-b385a6469430','10012791','YHAM KEN YONDHA','Aeronautical Communication Officer','Anggota','employee','$2b$10$oOl7a1VxxSTc9x6afXbPDO67787zcI3YDYlHw6vYqIPP4QijyOym6',1,'2026-07-24 08:36:46.786'),('1c24591a-b0a7-4f54-b583-1fedb20c062f','10083363','ROSEDI','General Manager','Penanggung Jawab','viewer','$2b$10$pMe6At/yWFNzM28csSd2vOHyVuf1OuJ4PlPxQuD/1JcWFVpF9CP8G',1,'2026-07-24 08:36:45.050'),('3e283ddc-28c6-4f97-9f5f-58d623f4b5c9','10010113','DOLBY RUDOLF GUMILAR','Manager Administrasi dan Keuangan','Pengarah','viewer','$2b$10$94f6HdLmC15RBHFajkUc3e8Wb24G7ZW41QtP.iJQXUgpnMzBUdENm',1,'2026-07-24 08:36:45.225'),('4223e41d-9d79-4abf-818b-3cc14f42a701','10013494','FAJAR NUGROHO','Teknisi Penunjang','Anggota','employee','$2b$10$LoDBT9psazkqGhg8moEJJ.lFkPpRBLxV4rMH9GhAwWt8T5KbUsza2',1,'2026-07-24 08:36:46.675'),('4e2679ad-6444-4043-9f81-17443da6b361','10010824','FRENTNIDIA HERAWATI','Air Traffic Controller','Anggota','employee','$2b$10$pcmx8Y4KLkKQSldHwLVfXOHiEbNunpttwfa0LPUgNf57HAsEXh8fy',1,'2026-07-24 08:36:46.119'),('4fa193c1-056c-48f5-bd78-dbb1e0329634','10011669','ELVITA AGUSTINA','Teknisi Telekomunikasi','Anggota','employee','$2b$10$t2slbO6Hgp3Hbr73ingR3OHjgjyUELUyC8QY8Ry25z.DreLgXzj1i',1,'2026-07-24 08:36:46.453'),('5c407af7-e3ed-47d4-9690-ed7d225fc583','10011859','KUSINDRA ARSA HUDA','Staf Administrasi','Wakil Ketua','ketua','$2b$10$A8XBXYq1XlNW29onok/oY.kdeQZvjMDbipWa1K4DU9qjYzxJxgKFy',1,'2026-07-24 08:36:45.449'),('7c7c4b07-360e-4de9-a4e3-9c6099a82cec','10099037','RESANGGA HELMY P','Staf Administrasi','Anggota','employee','$2b$10$c1Exy4R2qj1qPkxKV3IH9urWYBUyMnKl6T7f7WPj/Q1wHEw2Xw/de',1,'2026-07-24 08:36:46.230'),('7cb1ae41-6d04-4361-ba8f-0afe96bf919d','10012400','YOGA ARIFAL','Teknisi Penunjang','Anggota','employee','$2b$10$JM1xuSvh073tExmB4Iqgs.LS0g/9wUrveAMDV0Qu1fm00bQ.yWXRG',1,'2026-07-24 08:36:46.564'),('8f74a2a4-9607-4728-af8d-4efa6258737a','10012290','FAISAL D. SINAGA','Spesialis ATS System','Ketua Tim','ketua','$2b$10$RGd5gqe38XNQ.lsQKoO3c.oanZdhBhXXoeTL27X44f1X1z0624O7i',1,'2026-07-24 08:36:45.338'),('92f662ef-086a-4db1-ac1e-20311f4d746e','10011610','AMINATUS SHOLIHAH','AIS Officer','Anggota','employee','$2b$10$KoYwBjccM9Z9Z7f2LjDVK.BIEbPKpT6eZoacpzAVmzy1UBcJKWfre',1,'2026-07-24 08:36:46.898'),('a18204c3-3169-4928-9a99-c16c56c7ad8b','10012088','ARINDA NIA KUSUMAWATI','Air Traffic Controller','Anggota','employee','$2b$10$ooyJO5ipcv1NQ/QJ4O6DG.axGdhnDJXFsKgPcp1b7CBMJSKvSqhda',1,'2026-07-24 08:36:46.007'),('a90ae76c-30c5-4073-b82f-9bb159e1ccb9','10011135','BINTI FITRIANI','Air Traffic Controller','Anggota','employee','$2b$10$XxcY/262KuqQ.XJENtNcTOKSnSdOqCz9cUiQRyPE5RQaKtHA/Mgl2',1,'2026-07-24 08:36:45.895'),('bd20621e-ac77-473d-b34f-59c8fcd29948','10011400','SILVY RETNO ANDRIANI','Teknisi Telekomunikasi','Anggota','employee','$2b$10$YsPzJCQaF/cknpMUWf8Ao.8i5vi7x5Mu1.xh5nH0AbNy7kuGhm7k6',1,'2026-07-24 08:36:46.342'),('c0129789-8d55-4783-8152-c4d5ab7350c2','10011065','MAYA KARTIKA SARI','Air Traffic Controller','Anggota','employee','$2b$10$vhnC2fktTaHklK.ON4GSS.6HElq5Q2CHOVvlKUy1VIICGhnqOzc7u',1,'2026-07-24 08:36:45.784'),('d4a63244-8566-4bc0-bead-044b29c7a00f','10011792','REGINA IVANNY','Staf Administrasi','Sekretaris 1','sekretaris','$2b$10$X8PAxMEfA1lpxfZHa7gUV.ijN.Yhc0Xl12FOV1PXol9FwzYmAGm5m',1,'2026-07-24 08:36:45.563'),('f6f7426c-70ef-4d4c-b9c4-86614ed56650','10010605','SEPRINA DEBORA L','Staf Administrasi','Sekretaris 2','sekretaris','$2b$10$44HDW3.vnBRExOR/yK0TBeY5yvVHSOyXUDhNE6xA2.N08RxkM1wim',1,'2026-07-24 08:36:45.673');
/*!40000 ALTER TABLE `User` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-27 13:07:00
