-- Create database (use hidaya_db)
-- إذا لم تنشئ القاعدة يدوياً، يمكنك تنفيذ: CREATE DATABASE hidaya_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hidaya_db;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT,
  image VARCHAR(255) DEFAULT 'images/placeholder.png',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150),
  email VARCHAR(150) UNIQUE,
  password VARCHAR(255), 
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  total DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample products
INSERT INTO products (name, price, description, image) VALUES
('مجوهرات يديوية - عقد فضي', 49.99, 'عقد يدوي بتصميم أنيق مناسب للهدايا والمناسبات.', 'images/placeholder.png'),
('شمعة معطرة - مجموعة هدايا', 15.50, 'شمعة مصنوعة يدوياً برائحة اللافندر والتوابل.', 'images/placeholder.png'),
('حقيبة قماشية - مقاس وسط', 25.00, 'حقيبة قماشية متعددة الاستخدامات والأنماط.', 'images/placeholder.png');
