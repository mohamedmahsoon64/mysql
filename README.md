# Assignment 4 - Beginner Version

مشروع Assignment 4 باستخدام Node.js وExpress وMySQL. الكود مكتوب بطريقة مباشرة ومناسبة لمستوى مبتدئ في Backend.

## قبل التشغيل
- Node.js
- MySQL Server
- Postman للتجربة

## التشغيل
1. افتح Terminal داخل فولدر المشروع.
2. نفّذ `npm install`.
3. انسخ `.env.example` وسمّي النسخة `.env`.
4. اكتب بيانات MySQL داخل `.env`.
5. شغّل `npm start`.

التطبيق ينشئ قاعدة البيانات والجداول أول مرة عند التشغيل.

## تقسيم الملفات
- `src/server.js`: تشغيل السيرفر.
- `src/db.js`: الاتصال بـ MySQL وإنشاء الجداول.
- `src/app.js`: إعداد Express وربط الـ routes.
- `src/routes/`: ملفات المنتجات والموردين والمبيعات والتقارير.
- `database/`: ملفات SQL.
- `docs/`: شرح ERD وMapping وملاحظات للمبتدئ.

## Endpoints
### Products
- `POST /products`
- `GET /products`
- `GET /products/:id`
- `PUT /products/:id`
- `DELETE /products/:id`
- `PATCH /products/by-name/bread/price`
- `DELETE /products/by-name/eggs`

مثال Body:
```json
{"ProductName":"Milk","Price":15,"StockQuantity":50,"SupplierID":1}
```

### Suppliers
- `POST /suppliers`
- `GET /suppliers`
- `PUT /suppliers/:id`
- `DELETE /suppliers/:id`

### Sales
- `POST /sales`
- `GET /sales`
- `GET /sales/product/:productId`

مثال Body:
```json
{"ProductID":1,"QuantitySold":2,"SaleDate":"2025-05-20"}
```

### Reports
- `GET /reports/total-quantity-sold`
- `GET /reports/highest-stock`
- `GET /reports/suppliers-starting-f`
- `GET /reports/never-sold`
- `GET /reports/sales-details`

### Admin / ALTER TABLE
- `POST /admin/products/add-category`
- `DELETE /admin/products/remove-category`
- `PATCH /admin/suppliers/contact-number-type`
- `PATCH /admin/products/product-name-not-null`

أرسل Header اسمه `x-admin-key` وقيمته نفس `ADMIN_API_KEY` الموجودة في `.env`.

## Sample data
شغّل `database/seed.sql` بعد إنشاء الجداول لإضافة FreshFoods والمنتجات وبيع Milk وتعديل سعر Bread.

## ملاحظات مهمة
- استخدمنا `?` داخل SQL queries لحماية القيم القادمة من المستخدم.
- لا تحذف Supplier لديه Products أو Product لديه Sales؛ قاعدة البيانات تمنع ذلك بسبب Foreign Keys.
- لو أردت حذف Eggs وكان مرتبطًا بعملية بيع، احذف/عالج سجل البيع أولًا أو اترك المنتج حتى لا تفقد العلاقة.
- نفّذ عمليات ALTER TABLE بالترتيب المطلوب: إضافة Category ثم حذفها.
- `bonus.txt` يحتوي حل مسألة LeetCode المطلوبة.

## Part 1 and Part 2
راجع `docs/ERD_AND_MAPPING.md` وملفات SQL داخل `database`.
