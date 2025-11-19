# Лабораторна робота №5: Композиція компонентів і підйом стану (Lifting State Up)

## 📝 Опис проєкту
Цей проєкт є React-застосунком для перемикання мови інтерфейсу. Він демонструє патерн **"Підйом стану" (Lifting State Up)**, де стан обраної мови зберігається у спільному батьківському компоненті та передається дочірнім компонентам для відображення та керування.

### ✅ Реалізований функціонал (Варіант: Селектор мови)
1.  **LanguageSelector (Component A):** Дозволяє користувачеві обирати мову зі списку (UA, EN, DE, JP).
2.  **MessageDisplay (Component B):** Відображає контент (привітання, опис, цитату) відповідно до обраної мови.
3.  **LanguageDashboard (Parent):** Керує станом `language` та синхронізує роботу дочірніх компонентів.

---

## 🧱 Структура компонентів

- `src/components/LanguageDashboard.jsx` — Головний контейнер, містить `useState`.
- `src/components/LanguageSelector.jsx` — Компонент вибору, приймає `onLanguageChange`.
- `src/components/MessageDisplay.jsx` — Компонент відображення, приймає `language`.
- `src/components/Header.jsx` — Компонент заголовка.

---

## 📷 Скріншоти роботи

<img width="889" height="687" alt="image" src="https://github.com/user-attachments/assets/338326f7-f3b1-4162-95fa-48722f3c83a1" />
<img width="1000" height="742" alt="image" src="https://github.com/user-attachments/assets/adeb8f1f-ab3d-4527-bf6a-87aab436b13d" />


---
