<script setup>
import { useRouter } from 'vue-router'
import { Lock, Eye, ArrowRight } from 'lucide-vue-next'

const router = useRouter()

const goToDashboard = () => {
  router.push('/')
}
</script>

<template>
  <div class="login-page">
    <!-- Верхняя чёрная шапка -->
    <header class="top-bar">
      <div class="top-brand">
        <div class="top-logo">
          <img src="../assets/Logo.png" alt="Логотип" />
        </div>
        <div class="top-brand-text">
          <span>ПЕРЕВОЗКИ</span>
          <span>СОТРУДНИКОВ</span>
        </div>
      </div>
      <a href="#" class="top-login-link">/ ВХОД</a>
    </header>

    <!-- Основная область -->
    <main class="login-main">
      <!-- Левая колонка -->
      <section class="hero-section">
        <h1>Всё начинается<br />с маршрута.</h1>
        <p class="hero-subtitle">
          Войдите, чтобы управлять<br />
          корпоративными перевозками.
        </p>
      </section>

      <!-- Правая колонка: карточка входа -->
      <section class="form-card">
        <form class="login-form" @submit.prevent="goToDashboard">
          <div class="input-group">
            <label for="email">Рабочая почта</label>
            <input
              id="email"
              type="email"
              placeholder="name@company.ru"
              autocomplete="email"
            />
          </div>

          <div class="input-group">
            <label for="password">Пароль</label>
            <div class="password-wrapper">
              <input
                id="password"
                type="password"
                placeholder="Введите пароль"
                autocomplete="current-password"
              />
              <span class="eye-icon">
                <Eye size="16" color="#aaa" />
              </span>
            </div>
          </div>

          <div class="form-row">
            <label class="checkbox-label">
              <input type="checkbox" />
              <span>Запомнить меня</span>
            </label>
            <a href="#" class="forgot-link">Забыли пароль?</a>
          </div>

          <button type="submit" class="btn-submit">
            <span>Войти</span>
            <ArrowRight size="16" />
          </button>
        </form>

        <div class="notice">
          <Lock size="12" color="#888" />
          <span>Доступ только для сотрудников компании</span>
        </div>

        <div class="card-footer">
          <span>Нет доступа к системе?</span>
          <a href="#" class="admin-link">Связаться с администратором ↗</a>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
/* ===== Десктоп (база) ===== */
.login-page {
  min-height: 100vh;
  width: 100%;
  background: #f2f2f2;
  display: flex;
  flex-direction: column;
}

/* Чёрная шапка */
.top-bar {
  width: 100%;
  height: 56px;
  background: #000;
  color: #fff;
  padding: 0 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
}

.top-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.top-logo {
  width: 44px;
  height: 34px;
  background: #fff;
  border-radius: 4px;
  padding: 2px 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.top-logo img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}

.top-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
  font-size: 9px;
  letter-spacing: 0.5px;
  color: #fff;
}

.top-login-link {
  font-size: 11px;
  font-weight: 600;
  color: #ccc;
  text-decoration: none;
  letter-spacing: 0.5px;
}

/* Контент по центру */
.login-main {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 96px 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 80px;
}

/* Заголовок слева */
.hero-section {
  flex: 1;
  max-width: 480px;
}

h1 {
  font-size: 48px;
  line-height: 1.15;
  font-weight: 700;
  color: #000;
  margin: 0 0 20px;
  letter-spacing: -0.5px;
}

.hero-subtitle {
  font-size: 15px;
  line-height: 1.5;
  color: #888;
  margin: 0;
}

/* Карточка справа */
.form-card {
  width: 380px;
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-group label {
  font-size: 11px;
  font-weight: 600;
  color: #000;
}

.input-group input {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 13px;
  background: #fff;
  color: #000;
  outline: none;
  transition: border-color 0.2s;
}

.input-group input::placeholder {
  color: #aaa;
}

.input-group input:focus {
  border-color: #000;
}

.password-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.password-wrapper input {
  padding-right: 36px;
}

.eye-icon {
  position: absolute;
  right: 10px;
  display: flex;
  align-items: center;
  pointer-events: none;
}

.form-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #888;
  cursor: pointer;
}

.checkbox-label input {
  margin: 0;
  width: 12px;
  height: 12px;
  accent-color: #000;
}

.forgot-link {
  font-size: 11px;
  color: #000;
  text-decoration: none;
  font-weight: 500;
}

.forgot-link:hover {
  text-decoration: underline;
}

.btn-submit {
  width: 100%;
  height: 40px;
  margin-top: 4px;
  background: #000;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-submit:hover {
  opacity: 0.85;
}

.notice {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  font-size: 10px;
  color: #888;
}

.card-footer {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
  font-size: 10px;
  color: #888;
}

.admin-link {
  color: #000;
  font-weight: 500;
  text-decoration: none;
  font-size: 11px;
}

.admin-link:hover {
  text-decoration: underline;
}

/* ===== Планшет (до 1024px) ===== */
@media (max-width: 1024px) {
  .login-main {
    padding: 64px 32px;
    gap: 40px;
  }

  h1 {
    font-size: 38px;
  }

  .form-card {
    width: 340px;
  }
}

/* ===== Мобильный (до 767px) ===== */
@media (max-width: 767px) {
  .top-bar {
    height: 48px;
    padding: 0 16px;
  }

  .login-main {
    flex-direction: column;
    justify-content: center;
    align-items: stretch;
    padding: 32px 16px;
    gap: 24px;
  }

  .hero-section {
    max-width: 100%;
  }

  h1 {
    font-size: 28px;
  }

  .hero-subtitle br {
    display: none;
  }

  .form-card {
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
    padding: 18px;
  }
}
</style>