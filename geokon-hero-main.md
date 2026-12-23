# Geokon — главный экран (основной вариант)

Дизайн-система и разметка для переноса в код. Основной вариант — светлый (`screen.home`).

---

## 1. Дизайн-токены

```css
:root {
  --c-text: #2A3933;        /* Основной текст */
  --c-text2: #5A6B62;       /* Вторичный текст */
  --c-accent: #4FB78D;      /* Акцент, кнопки */
  --c-accent-dark: #2F7D5C; /* Акцент тёмный, подписи */
  --c-border: #E2EAE5;      /* Рамки */
  --c-surface: #F4F8F5;     /* Светлый фон блоков */
}
```

Шрифты: `Bebas Neue` (заголовки), `Golos Text` (текст). На сайте Geokon подключён файл `BebasNeue-Bold.ttf` с кириллицей.

---

## 2. Шапка (header)

Высота 76px, фон белый, нижняя граница 1px `var(--c-border)`. Внутри — 3 зоны: лого слева, меню по центру, иконки + CTA справа.

```html
<header class="header">
  <div class="container header__container">
    <a href="/" class="logo">
      <span class="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 34 34"><!-- G --></svg>
      </span>
      <span class="logo__text">ГЕОКОН</span>
    </a>

    <nav class="header__nav">
      <a href="#about" class="header__link">О компании</a>
      <a href="#services" class="header__link">Услуги</a>
      <a href="#projects" class="header__link">Проекты</a>
      <a href="#howWeWork" class="header__link">Как мы работаем</a>
      <a href="#team" class="header__link">Команда</a>
    </nav>

    <div class="header__actions">
      <a href="tel:+73472926853" class="header__icon" aria-label="Телефон">
        <i class="fas fa-phone"></i>
      </a>
      <a href="https://t.me/..." class="header__icon" aria-label="Telegram">
        <i class="fab fa-telegram"></i>
      </a>
      <a href="mailto:geokon02@mail.ru" class="header__icon" aria-label="Email">
        <i class="fas fa-envelope"></i>
      </a>
      <a href="#order" class="button button--sm">Разместить заказ</a>
    </div>
  </div>
</header>
```

```css
.header {
  height: 76px;
  background: #fff;
  border-bottom: 1px solid var(--c-border);
}
.header__container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.logo__mark { width: 32px; height: 33px; }
.logo__text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 26px;
  font-weight: 400;
  letter-spacing: 2px;
  color: var(--c-text);
}
.header__nav { display: flex; gap: 32px; }
.header__link {
  font-family: 'Golos Text', sans-serif;
  font-size: 15px;
  color: var(--c-text);
  text-decoration: none;
}
.header__actions { display: flex; align-items: center; gap: 20px; }
.header__icon {
  width: 20px; height: 20px;
  color: var(--c-text);
  display: flex;
  align-items: center;
  justify-content: center;
}
.button--sm {
  height: 42px;
  padding: 0 22px;
  background: var(--c-accent);
  color: #fff;
  border-radius: 4px;
  font-family: 'Golos Text', sans-serif;
  font-size: 14px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}
```

---

## 3. Hero — основная часть

Две колонки: текст слева, визуал справа. Ниже — полоса статистики.

### 3.1 Левая колонка

```html
<section class="hero">
  <div class="container hero__container">
    <div class="hero__content">
      <div class="hero__tag">
        <span class="hero__tag-dot"></span>
        <span class="hero__tag-text">Инжиниринговая компания</span>
      </div>

      <h1 class="hero__title">
        BIM-проектирование<br>зданий
      </h1>

      <p class="hero__subtitle">
        Информационные модели позволяют оптимизировать процессы
        проектирования, строительства и эксплуатации объектов.
      </p>

      <div class="hero__buttons">
        <a href="#order" class="button button--lg">Разместить заказ</a>
        <a href="#projects" class="hero__link">
          Смотреть проекты
          <span class="hero__link-arrow">→</span>
        </a>
      </div>

      <div class="hero__contacts">
        <a href="tel:+73472926853" class="hero__contact">
          <i class="fas fa-phone"></i>
        </a>
        <a href="https://t.me/..." class="hero__contact">
          <i class="fab fa-telegram"></i>
        </a>
        <a href="mailto:geokon02@mail.ru" class="hero__contact">
          <i class="fas fa-envelope"></i>
        </a>
        <span class="hero__contacts-text">Свяжитесь с нами</span>
      </div>
    </div>

    <div class="hero__visual">
      <img src="/img/first.png" alt="" class="hero__blueprint" aria-hidden="true">
      <img src="/img/bim-hero.png" alt="BIM-модель здания" class="hero__model">
      <div class="hero__chip">
        <div class="hero__chip-icon">
          <i class="fas fa-cube"></i>
        </div>
        <div class="hero__chip-texts">
          <div class="hero__chip-title">Единая цифровая модель</div>
          <div class="hero__chip-sub">Все разделы проекта в одной среде</div>
        </div>
      </div>
    </div>
  </div>

  <div class="hero__stats">
    <div class="hero__stat">
      <span class="hero__stat-num">50+</span>
      <span class="hero__stat-label">клиентов</span>
    </div>
    <div class="hero__stat-divider"></div>
    <div class="hero__stat">
      <span class="hero__stat-num">200</span>
      <span class="hero__stat-label">проектов</span>
    </div>
    <div class="hero__stat-divider"></div>
    <div class="hero__stat">
      <span class="hero__stat-num">10</span>
      <span class="hero__stat-label">лет на рынке</span>
    </div>
  </div>
</section>
```

```css
.hero { padding: 64px 0 0; }
.hero__container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 80px;
  display: flex;
  gap: 48px;
  align-items: center;
}
.hero__content { flex: 1; display: flex; flex-direction: column; gap: 28px; }
.hero__tag { display: flex; align-items: center; gap: 10px; }
.hero__tag-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--c-accent); }
.hero__tag-text {
  font-family: 'Golos Text', sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 2.5px;
  color: var(--c-accent-dark);
  text-transform: uppercase;
}
.hero__title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 84px;
  line-height: 80px;
  font-weight: 400;
  color: var(--c-text);
  margin: 0;
}
.hero__subtitle {
  font-family: 'Golos Text', sans-serif;
  font-size: 17px;
  line-height: 27px;
  color: var(--c-text2);
  max-width: 540px;
  margin: 0;
}
.hero__buttons { display: flex; align-items: center; gap: 28px; }
.button--lg {
  height: 54px;
  padding: 0 32px;
  background: var(--c-accent);
  color: #fff;
  border-radius: 4px;
  font-family: 'Golos Text', sans-serif;
  font-size: 16px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}
.hero__link {
  font-family: 'Golos Text', sans-serif;
  font-size: 15px;
  font-weight: 500;
  color: var(--c-text);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
}
.hero__link-arrow { color: var(--c-accent-dark); }
.hero__contacts { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
.hero__contact {
  width: 44px; height: 44px;
  border: 1px solid var(--c-border);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--c-accent-dark);
}
.hero__contacts-text {
  font-family: 'Golos Text', sans-serif;
  font-size: 14px;
  color: var(--c-text2);
  margin-left: 8px;
}

/* Визуал справа */
.hero__visual { position: relative; width: 560px; height: 600px; flex-shrink: 0; }
.hero__blueprint {
  position: absolute; left: 40px; top: 80px;
  width: 480px; height: 456px;
  object-fit: cover;
  opacity: 0.5;
}
.hero__model {
  position: absolute; left: 20px; top: 0;
  width: 520px; height: 555px;
  object-fit: contain;
}
.hero__chip {
  position: absolute; left: 10px; top: 490px;
  display: flex; align-items: center; gap: 12px;
  padding: 14px 18px;
  background: #fff;
  border: 1px solid var(--c-border);
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(42, 57, 51, 0.08);
}
.hero__chip-icon {
  width: 36px; height: 36px;
  background: var(--c-surface);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: var(--c-accent-dark);
}
.hero__chip-texts { display: flex; flex-direction: column; gap: 2px; }
.hero__chip-title { font-size: 13px; font-weight: 600; color: var(--c-text); }
.hero__chip-sub { font-size: 12px; color: var(--c-text2); }

/* Статистика */
.hero__stats {
  max-width: 1280px;
  margin: 56px auto 0;
  padding: 28px 80px;
  border-top: 1px solid var(--c-border);
  display: flex;
  gap: 64px;
  align-items: center;
}
.hero__stat { display: flex; align-items: baseline; gap: 16px; }
.hero__stat-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 44px;
  color: var(--c-text);
}
.hero__stat-label { font-size: 14px; color: var(--c-text2); }
.hero__stat-divider { width: 1px; height: 36px; background: var(--c-border); }
```

---

## 4. Адаптив

| Брейкпоинт | Поведение |
|---|---|
| ≤1024px | `hero__container` — колонка, визуал под текстом; меню шапки скрывается в бургер |
| ≤640px | Заголовок 48px, статистика в ряд с переносом, визуал 100% ширины |

---

## 5. Изображения

| Файл | Назначение |
|---|---|
| `first.png` | Чертёж подложки (уже на сайте) |
| `bim-hero.png` | 3D BIM-модель (сгенерировано) |
| `logo-mark.svg` | Логотип-значок |

Иконки — Font Awesome (`fas:phone`, `fab:telegram`, `fas:envelope`, `fas:cube`, `fas:layer-group`).

---

## 6. Что отличается от текущего сайта

- Добавлена шапка с меню и CTA «Разместить заказ»
- Подзаголовок и кнопка «Смотреть проекты» под заголовком
- Блок контактов «Свяжитесь с нами»
- Карточка «Единая цифровая модель» поверх визуала
- Полоса статистики 50+ / 200 / 10 внизу первого экрана
