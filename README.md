# RealEstate — учебный проект

Веб-приложение для размещения и просмотра объявлений о недвижимости.  
Есть **каталог объявлений** и **админ-панель** для добавления новых.

---

## 🚀 Запуск проекта

### 1. Установка Node.js и MySQL
- Установи [Node.js](https://nodejs.org/)
- Установи MySQL или OpenServer/XAMPP

### 2. Создание базы данных
Сначала создай пустую БД:

```sql
CREATE DATABASE realestate CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Импорт дампа
В проекте есть файл `realestate.sql` (дамп БД).  
Его нужно импортировать в только что созданную базу:

```bash
mysql -u root -p realestate < realestate.sql
```

> Если используешь OpenServer/XAMPP — можно импортировать дамп через phpMyAdmin.

### 4. Настройка `.env`
В папке `server` создай файл `.env`:

```
PORT=4000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASS=
DB_NAME=realestate
```

### 5. Установка зависимостей и запуск
```bash
cd server
npm install
npm run dev
```

После запуска сервер будет доступен по адресу:  
👉 http://localhost:4000/

- **Админка:** http://localhost:4000/admin  
- **Каталог:** http://localhost:4000/catalog  

---

## 📂 Работа с изображениями
- При добавлении объявления можно загрузить фото
- Все изображения сохраняются в `server/uploads/`
- Доступ к ним: `http://localhost:4000/uploads/имя_файла`

---

## 🛠 Стек технологий
- Node.js + Express
- MySQL (mysql2)
- Multer (загрузка файлов)
- TailwindCSS (стили фронтенда)

---

## 📄 Дополнительно
- Дамп базы данных: `realestate.sql`
