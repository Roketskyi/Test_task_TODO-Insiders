# ⚡ Quick Start Guide

Швидкий старт для запуску TODO застосунку за 5 хвилин!

## 📋 Передумови

```bash
node --version  # v18 або новіше
npm --version   # v9 або новіше
psql --version  # PostgreSQL 14 або новіше
```

## 🚀 Швидкий запуск (5 хвилин)

### 1️⃣ Встановлення (1 хв)

```bash
# Встановити всі залежності
npm run install:all
```

### 2️⃣ База даних (1 хв)

```bash
# Створити базу даних
psql -U postgres -c "CREATE DATABASE todo_db;"
```

### 3️⃣ Конфігурація (2 хв)

**Backend:**
```bash
cd backend
cp .env.example .env
# Відредагуйте DB_PASSWORD в .env
```

**Frontend:**
```bash
cd frontend
cp .env.example .env
# Залишити як є
```

### 4️⃣ Запуск (1 хв)

```bash
# З кореневої директорії
npm run dev
```

## 🎉 Готово!

Відкрийте браузер:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📝 Перші кроки

1. Зареєструйтеся (будь-який email)
2. Створіть перше завдання
3. Змініть статус: Todo → In Progress → Done
4. Спробуйте фільтри та пошук

## 🐛 Проблеми?

### База даних не підключається
```bash
# Перевірте чи запущений PostgreSQL
sudo service postgresql status

# Або
brew services list | grep postgresql
```

### Порт зайнятий
```bash
# Змініть PORT в backend/.env
PORT=5001
```

### Помилка встановлення
```bash
# Очистити кеш та перевстановити
rm -rf node_modules package-lock.json
npm install
```

## 📚 Детальна документація

- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API endpoints
- [FEATURES.md](FEATURES.md) - Функціонал

## 💡 Корисні команди

```bash
# Запустити тільки backend
npm run dev:backend

# Запустити тільки frontend
npm run dev:frontend

# Перевірити здоров'я API
curl http://localhost:5000/health
```

## 🎯 Наступні кроки

1. Вивчіть [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
2. Додайте свої фічі!

---