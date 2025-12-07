// Завантажуємо dotenv тільки якщо не в режимі тестування
if (process.env.NODE_ENV !== 'test') {
  require('dotenv').config();
}
const express = require('express');
const app = express();
const PORT = 3000;

// Отримуємо текст з змінної середовища або використовуємо значення за замовчуванням
const responseText = process.env.RESPONSE_TEXT || 'Hello World';

app.get('/', (req, res) => {
  res.send(responseText);
});

// Запускаємо сервер тільки якщо файл запущений напряму, а не при require (для тестів)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;

