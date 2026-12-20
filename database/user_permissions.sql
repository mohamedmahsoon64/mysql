-- Run this script as a MySQL administrator. Replace the password before execution.
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'CHANGE_THIS_STRONG_PASSWORD';
GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';
REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';
GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- Final effective privileges: SELECT and INSERT on all retail_store tables;
-- DELETE on Sales only; UPDATE revoked. No DELETE on Products or Suppliers.
