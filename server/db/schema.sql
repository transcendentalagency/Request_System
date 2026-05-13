-- Disable FK checks for clean rebuild
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS user;
DROP TABLE IF EXISTS roles;
DROP TABLE IF EXISTS request;

SET FOREIGN_KEY_CHECKS = 1;

-- =========================
-- user
-- =========================
CREATE TABLE user (
    id INT PRIMARY KEY AUTO_INCREMENT,
    Username VARCHAR(255) NOT NULL UNIQUE,
    Email VARCHAR(255) NOT NULL UNIQUE,
    Position VARCHAR(255),
    Active BOOLEAN NOT NULL DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =========================
-- roles
-- =========================
CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    Role ENUM('Admin', 'Manager', 'Employee') NOT NULL,
    User INT NOT NULL,
    CONSTRAINT fk_user_role
        FOREIGN KEY (User)
        REFERENCES user(id),

    INDEX idx_user_role (User)
) ENGINE=InnoDB;

-- =========================
-- request
-- =========================
CREATE TABLE request (
    id INT PRIMARY KEY AUTO_INCREMENT,
    Title VARCHAR(255) NOT NULL UNIQUE,
    Manager VARCHAR(255) NOT NULL,
    User INT NOT NULL,
    Approved BOOLEAN NOT NULL DEFAULT 0,
    Notes VARCHAR(255),
    StartDay DATE NOT NULL,
    StartTime TIME NOT NULL,
    EndDay DATE NOT NULL,
    EndTime TIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_on DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_request
        FOREIGN KEY (User)
        REFERENCES user(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;