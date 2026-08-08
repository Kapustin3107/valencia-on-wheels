# Сборка для вёрстки (Gulp + SCSS + SVG-спрайт + оптимизация изображений)

## Установка

```bash
npm install
```

## Запуск в режиме разработки

```bash
npm start
```

Откроется `dist/index.html` с автообновлением при изменении файлов (BrowserSync).

## Финальная сборка (для продакшена)

```bash
npm run build
```

## Структура проекта

```
src/
  index.html          — HTML-файлы (можно добавить несколько)
  scss/
    style.scss        — точка входа, только @import
    base/              — переменные, миксины, шрифты, reset, утилиты
    components/        — стили отдельных блоков (header, footer, card...)
  js/
    main.js            — исходный JS (минифицируется в dist)
  img/
    src/               — сюда кладём картинки для оптимизации (jpg, png, webp)
    icons/              — сюда кладём SVG-иконки для спрайта
  fonts/                — шрифты (woff2 и т.д.)
dist/                   — результат сборки (не редактировать руками)
```

## Как использовать SVG-спрайт

1. Положите иконку (например `cart.svg`) в `src/img/icons/`.
2. Запустите сборку — появится единый `dist/img/sprite.svg`.
3. В HTML используйте так:

```html
<svg class="icon" width="24" height="24">
  <use xlink:href="img/sprite.svg#cart"></use>
</svg>
```

Имя `#cart` берётся из имени файла иконки (`cart.svg`).

## Как добавить шрифт Montserrat (или любой другой)

1. Скачайте нужные начертания в формате `.woff2` (300, 400, 600, 800).
2. Положите файлы в `src/fonts/` с именами:
   - `Montserrat-Light.woff2`
   - `Montserrat-Regular.woff2`
   - `Montserrat-SemiBold.woff2`
   - `Montserrat-ExtraBold.woff2`
3. Всё уже подключено в `src/scss/base/_fonts.scss` через `@font-face`.

## Оптимизация изображений

Все файлы из `src/img/src/` (jpg, png, gif, svg) автоматически сжимаются
(mozjpeg, optipng, svgo) и попадают в `dist/img/`.

## Основные Gulp-задачи

| Команда           | Что делает                                   |
|-------------------|-----------------------------------------------|
| `gulp html`       | Копирует и минифицирует HTML                  |
| `gulp styles`     | Компилирует SCSS → CSS, автопрефиксы, минификация |
| `gulp scripts`    | Минифицирует JS                               |
| `gulp images`     | Оптимизирует растровые изображения            |
| `gulp sprite`     | Собирает SVG-спрайт                           |
| `gulp fonts`      | Копирует шрифты                               |
| `gulp build`      | Полная сборка в `dist/`                       |
| `gulp` (default)  | Сборка + вотчер + локальный сервер            |
