# Playwright Study Project

End-to-end тест публичного демомагазина [Sauce Demo](https://www.saucedemo.com/) в Firefox.

## Сценарий

1. Открываем страницу входа и проверяем тексты «Swag Labs» и «Accepted usernames are:».
2. Заполняем и отправляем форму входа под публичной демоучётной записью. Проверяем адрес каталога и текст «Products».
3. Добавляем рюкзак в корзину, проверяем счётчик и открываем страницу корзины. Проверяем её адрес, текст «Your Cart» и название товара.

## Запуск

Понадобятся Node.js 22, npm и доступ к Sauce Demo.

```bash
npm ci
npx playwright install firefox
npm test
```

HTML-отчёт последнего запуска открывается командой `npm run report`.
