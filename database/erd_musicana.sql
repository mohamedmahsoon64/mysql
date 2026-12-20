CREATE DATABASE IF NOT EXISTS musicana;
USE musicana;

CREATE TABLE Musicians (
  MusicianID INT PRIMARY KEY,
  MusicianName VARCHAR(150) NOT NULL,
  Street VARCHAR(150),
  City VARCHAR(100),
  PhoneNumber VARCHAR(30)
);
CREATE TABLE Instruments (
  InstrumentName VARCHAR(100) PRIMARY KEY,
  MusicalKey VARCHAR(30) NOT NULL
);
CREATE TABLE Albums (
  AlbumID INT PRIMARY KEY,
  AlbumTitle VARCHAR(200) NOT NULL UNIQUE,
  CopyrightDate DATE,
  ProducerID INT NOT NULL,
  FOREIGN KEY (ProducerID) REFERENCES Musicians(MusicianID)
);
CREATE TABLE Songs (
  SongID INT PRIMARY KEY AUTO_INCREMENT,
  SongTitle VARCHAR(200) NOT NULL UNIQUE,
  Author VARCHAR(150) NOT NULL,
  AlbumID INT NOT NULL,
  FOREIGN KEY (AlbumID) REFERENCES Albums(AlbumID)
);
CREATE TABLE MusicianInstruments (
  MusicianID INT NOT NULL,
  InstrumentName VARCHAR(100) NOT NULL,
  PRIMARY KEY (MusicianID, InstrumentName),
  FOREIGN KEY (MusicianID) REFERENCES Musicians(MusicianID),
  FOREIGN KEY (InstrumentName) REFERENCES Instruments(InstrumentName)
);
CREATE TABLE MusicianSongs (
  MusicianID INT NOT NULL,
  SongID INT NOT NULL,
  PRIMARY KEY (MusicianID, SongID),
  FOREIGN KEY (MusicianID) REFERENCES Musicians(MusicianID),
  FOREIGN KEY (SongID) REFERENCES Songs(SongID)
);
