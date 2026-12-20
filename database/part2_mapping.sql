CREATE DATABASE IF NOT EXISTS assignment4_mapping;
USE assignment4_mapping;

CREATE TABLE Users (
  id INT PRIMARY KEY,
  firstName VARCHAR(100),
  lastName VARCHAR(100),
  userName VARCHAR(100),
  email VARCHAR(255),
  role VARCHAR(50),
  password VARCHAR(255)
);

-- phone is a multivalued attribute in the supplied ERD, so map it to a separate table.
CREATE TABLE UserPhones (
  userId INT NOT NULL,
  phone VARCHAR(30) NOT NULL,
  PRIMARY KEY (userId, phone),
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE
);

CREATE TABLE Products (
  id INT PRIMARY KEY,
  name VARCHAR(150),
  stock INT,
  price DECIMAL(10,2),
  isDeleted BOOLEAN DEFAULT FALSE,
  userId INT NOT NULL,
  FOREIGN KEY (userId) REFERENCES Users(id)
);
