USE retail_store;

INSERT INTO Suppliers (SupplierName, ContactNumber)
SELECT 'FreshFoods', '01001234567'
WHERE NOT EXISTS (SELECT 1 FROM Suppliers WHERE SupplierName = 'FreshFoods');

INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
SELECT 'Milk', 15.00, 50, SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods'
AND NOT EXISTS (SELECT 1 FROM Products WHERE ProductName = 'Milk');

INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
SELECT 'Bread', 10.00, 30, SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods'
AND NOT EXISTS (SELECT 1 FROM Products WHERE ProductName = 'Bread');

INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
SELECT 'Eggs', 20.00, 40, SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods'
AND NOT EXISTS (SELECT 1 FROM Products WHERE ProductName = 'Eggs');

INSERT INTO Sales (ProductID, QuantitySold, SaleDate)
SELECT ProductID, 2, '2025-05-20' FROM Products
WHERE ProductName = 'Milk'
AND NOT EXISTS (SELECT 1 FROM Sales s WHERE s.ProductID = Products.ProductID AND s.QuantitySold = 2 AND s.SaleDate = '2025-05-20');

UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread';
-- Run the following only when you are ready to delete Eggs:
-- DELETE FROM Products WHERE ProductName = 'Eggs';
