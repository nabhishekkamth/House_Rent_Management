/*
SQLyog Enterprise - MySQL GUI v8.12 
MySQL - 5.7.23-log : Database - house_rent_db
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;

CREATE DATABASE /*!32312 IF NOT EXISTS*/`house_rent_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;

USE `house_rent_db`;

/*Table structure for table `booking` */

DROP TABLE IF EXISTS `booking`;

CREATE TABLE `booking` (
  `book_rid` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `roomId` int(11) DEFAULT NULL,
  `booked_date` date DEFAULT NULL,
  `is_paid` varchar(10) DEFAULT 'no' COMMENT 'no-not paid,yes-paid',
  `booking_status` int(11) DEFAULT '0' COMMENT '0-under process,1-accepted,2-rejected',
  `payment_type` varchar(20) DEFAULT NULL,
  `is_vacate` int(5) DEFAULT '0',
  PRIMARY KEY (`book_rid`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1;

/*Data for the table `booking` */

insert  into `booking`(`book_rid`,`user_id`,`roomId`,`booked_date`,`is_paid`,`booking_status`,`payment_type`,`is_vacate`) values (1,1,1,'2023-06-20','yes',1,'upi',0),(2,1,4,'2023-06-20','no',2,NULL,0),(3,1,2,'2023-06-20','no',0,NULL,0);

/*Table structure for table `feedback` */

DROP TABLE IF EXISTS `feedback`;

CREATE TABLE `feedback` (
  `feedback_id` int(5) NOT NULL AUTO_INCREMENT,
  `user_id` int(5) DEFAULT NULL,
  `room_id` int(5) DEFAULT NULL,
  `feedback` text,
  `date` date DEFAULT NULL,
  PRIMARY KEY (`feedback_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=latin1;

/*Data for the table `feedback` */

insert  into `feedback`(`feedback_id`,`user_id`,`room_id`,`feedback`,`date`) values (4,1,1,'Nice House and Have a greate facilityon it','2023-06-20'),(5,1,1,'nice','2023-06-20');

/*Table structure for table `gallery` */

DROP TABLE IF EXISTS `gallery`;

CREATE TABLE `gallery` (
  `gallery_rid` int(11) NOT NULL AUTO_INCREMENT,
  `room_id` int(11) DEFAULT NULL,
  `image` blob,
  `ownerId` int(11) DEFAULT NULL,
  PRIMARY KEY (`gallery_rid`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=latin1;

/*Data for the table `gallery` */

insert  into `gallery`(`gallery_rid`,`room_id`,`image`,`ownerId`) values (1,1,'110321148161336dc8af689.jpg',1),(2,1,'158221181261336d9061e72.jpg',1),(3,1,'166746939364913e9ce4594.jpg',1),(4,1,'166980281261336df08b230.jpg',1),(5,1,'274534696611630fd9e605.jpg',1),(6,1,'1199875056611699b856aad.jpg',1),(7,1,'10945724546116311e3a8a0.jpg',1),(8,1,'19898454446116307be213a.jpg',1),(9,1,'29460463561334461b9491.jpg',1),(10,1,'2062688227611607561f5fb.jpg',1),(11,2,'110321148161336dc8af689.jpg',1),(12,2,'158221181261336d9061e72.jpg',1),(13,2,'166746939364913e9ce4594.jpg',1),(14,2,'274534696611630fd9e605.jpg',1),(15,2,'1199875056611699b856aad.jpg',1),(16,2,'29460463561334461b9491.jpg',1),(17,2,'2062688227611607561f5fb.jpg',1),(18,2,'110321148161336dc8af689.jpg',1),(19,2,'158221181261336d9061e72.jpg',1),(20,2,'166746939364913e9ce4594.jpg',1),(21,2,'274534696611630fd9e605.jpg',1),(22,2,'1199875056611699b856aad.jpg',1),(23,2,'29460463561334461b9491.jpg',1),(24,2,'2062688227611607561f5fb.jpg',1),(25,4,'110321148161336dc8af689.jpg',1),(26,4,'158221181261336d9061e72.jpg',1),(27,4,'166746939364913e9ce4594.jpg',1),(28,4,'166980281261336df08b230.jpg',1),(29,4,'274534696611630fd9e605.jpg',1),(30,4,'1199875056611699b856aad.jpg',1),(31,4,'10945724546116311e3a8a0.jpg',1),(32,4,'19898454446116307be213a.jpg',1),(33,4,'29460463561334461b9491.jpg',1),(34,4,'2062688227611607561f5fb.jpg',1);

/*Table structure for table `home_locations` */

DROP TABLE IF EXISTS `home_locations`;

CREATE TABLE `home_locations` (
  `loc_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `home_loction` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`loc_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4;

/*Data for the table `home_locations` */

insert  into `home_locations`(`loc_id`,`home_loction`) values (1,'Lalbhag'),(2,'KPT'),(3,'Nanthoor'),(4,'PVS'),(5,'Bunts'),(6,'Jyothi'),(7,'Vamanjoor');

/*Table structure for table `home_types` */

DROP TABLE IF EXISTS `home_types`;

CREATE TABLE `home_types` (
  `home_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `home_type` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`home_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;

/*Data for the table `home_types` */

insert  into `home_types`(`home_id`,`home_type`) values (1,'Single Room'),(2,'Double Room'),(3,'Twin Room');

/*Table structure for table `owner` */

DROP TABLE IF EXISTS `owner`;

CREATE TABLE `owner` (
  `owner_rid` int(5) NOT NULL AUTO_INCREMENT,
  `name` varchar(40) DEFAULT NULL,
  `contact_no` varchar(12) DEFAULT NULL,
  `email_id` varchar(40) DEFAULT NULL,
  `address` varchar(40) DEFAULT NULL,
  `user_name` varchar(40) DEFAULT NULL,
  `password` varchar(40) DEFAULT NULL,
  `is_enabled` int(5) DEFAULT '1' COMMENT '1-enabled,0-disabled',
  PRIMARY KEY (`owner_rid`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;

/*Data for the table `owner` */

insert  into `owner`(`owner_rid`,`name`,`contact_no`,`email_id`,`address`,`user_name`,`password`,`is_enabled`) values (1,'Karthik','7338357926','Karthik@gmail.com','Address','root','1234',1);

/*Table structure for table `room` */

DROP TABLE IF EXISTS `room`;

CREATE TABLE `room` (
  `room_rid` int(11) NOT NULL AUTO_INCREMENT,
  `room_name` varchar(50) NOT NULL,
  `room_location` varchar(100) NOT NULL,
  `room_num` int(11) DEFAULT NULL,
  `room_type` varchar(100) DEFAULT NULL,
  `description` varchar(200) DEFAULT NULL,
  `room_rate` int(11) DEFAULT NULL,
  `is_booked` varchar(5) DEFAULT 'no',
  `owner_id` int(5) DEFAULT NULL,
  `photo` blob,
  `address` varchar(200) DEFAULT NULL,
  PRIMARY KEY (`room_rid`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1;

/*Data for the table `room` */

insert  into `room`(`room_rid`,`room_name`,`room_location`,`room_num`,`room_type`,`description`,`room_rate`,`is_booked`,`owner_id`,`photo`,`address`) values (1,'New Palace','Nanthoor',306780,'Twin Room','my new palace have all required speciality',6000,'yes',1,'187288440864913d5d8e7c3.jpg','near nanthoor junction'),(2,'Brundavana','Vamanjoor',733670,'Single Room','Have a grate facility for all members',4000,'yes',1,'153047023764913dcaa0a98.jpg','Near highway road'),(4,'Happy Family','KPT',407892,'Double Room','Enjoy with your family members',6000,'no',1,'191396244664913f0d6239c.jpg','Near KPT  junction');

/*Table structure for table `user` */

DROP TABLE IF EXISTS `user`;

CREATE TABLE `user` (
  `user_rid` int(5) NOT NULL AUTO_INCREMENT,
  `name` varchar(40) DEFAULT NULL,
  `contact_no` varchar(12) DEFAULT NULL,
  `email_id` varchar(40) DEFAULT NULL,
  `address` varchar(40) DEFAULT NULL,
  `user_name` varchar(40) DEFAULT NULL,
  `password` varchar(40) DEFAULT NULL,
  `is_enabled` int(5) DEFAULT '1' COMMENT '1-enabled,0-disabled',
  PRIMARY KEY (`user_rid`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;

/*Data for the table `user` */

insert  into `user`(`user_rid`,`name`,`contact_no`,`email_id`,`address`,`user_name`,`password`,`is_enabled`) values (1,'Karthik','7338357926','Karthik@gmail.com','My Address','Karthik','root',1);

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
