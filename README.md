# 🧱 Проект с использованием Гексагональной Архитектуры (Hexagonal Architecture)

Этот проект реализован на **Nest JS** с применением принципов **Гексагональной архитектуры (Hexagonal Architecture / Ports and Adapters)**.  
Он демонстрирует, как можно выстроить изолированное и тестируемое ядро приложения с четким разделением слоев.

---

## 🧩 Основная идея

Гексагональная архитектура (или **Ports and Adapters**) предполагает разделение приложения на три ключевых слоя:

1. **Domain (домен)** — бизнес-логика и правила, независимые от инфраструктуры.
2. **Application (приложение)** — сценарии использования (**use cases**), которые управляют доменом.
3. **Infrastructure / Presentation (инфраструктура и представление)** — адаптеры и контроллеры, обеспечивающие взаимодействие с внешним миром (HTTP, база данных и т.д.).

---

## 🏗️ Структура проекта

```
user/
├── application/
│ ├── ports/
│ │ └── user.repository.port.ts # Порт (интерфейс репозитория пользователя)
│ └── use-cases/
│   ├── create-user.use-case.ts # Use Case: создание пользователя
│   ├── delete-user.use-case.ts # Use Case: удаление пользователя
│   ├── get-user.use-case.ts # Use Case: получение пользователя
│   ├── list-users.use-case.ts # Use Case: список пользователей
│   └── update-user.use-case.ts # Use Case: обновление пользователя
│
├── domain/
│ ├── entity/
│ │ └── user.entity.ts # Сущность пользователя
│ └── value-objects/
│   ├── email.vo.ts # Value Object: Email
│   └── user-id.vo.ts # Value Object: UserId
│
├── infrastructure/
│ └── adapters/
│   └── in-memory-user.repository.ts # In-memory адаптер репозитория
│
├── presentation/
│ └── user.controller.ts # Контроллер (например, для REST API)
└── user.module.ts # Модуль пользователя (DI, зависимости)
```

---

## ⚙️ Текущая реализация

В текущей версии реализовано:
- 🧠 **Домен**: сущность `User` с value-объектами `Email` и `UserId`
- 🧩 **Use Cases**: базовые операции CRUD для пользователя
- 🧱 **Адаптер**: in-memory реализация `UserRepository`
- 🚪 **Порты**: интерфейс `UserRepositoryPort` для взаимодействия между слоями
- 🌐 **Контроллер**: базовый REST-контроллер (например, для NestJS)

---

## 🧠 Пример взаимодействия слоёв

```
[Controller] → вызывает → [Use Case] → использует → [UserRepositoryPort] → реализуется → [InMemoryUserRepository]
```

Каждый слой знает только о "внутренних" зависимостях.  
Домен не знает ничего о контроллерах или базах данных, что делает систему гибкой и легко тестируемой.

---

## 🚀 Пример кода

```ts
// application/ports/user.repository.port.ts
export interface UserRepositoryPort {
  save(user: User): Promise<void>;
  findById(id: UserId): Promise<User | null>;
  findAll(): Promise<User[]>;
  delete(id: UserId): Promise<void>;
}

// infrastructure/adapters/in-memory-user.repository.ts
export class InMemoryUserRepository implements UserRepositoryPort {
  private users = new Map<string, User>();

  async save(user: User): Promise<void> {
    this.users.set(user.id.value, user);
  }

  async findById(id: UserId): Promise<User | null> {
    return this.users.get(id.value) || null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async delete(id: UserId): Promise<void> {
    this.users.delete(id.value);
  }
}
```

---

🧩 Преимущества архитектуры

- ✅ Независимость бизнес-логики от технологий и фреймворков
- ✅ Простое модульное тестирование (in-memory адаптеры легко подменяются)
- ✅ Гибкость — можно заменить хранилище или транспортный слой без изменения домена
- ✅ Чёткая структура и разделение ответственности

---

## 🗺️ Дальнейшее развитие

* [ ] Добавить реализацию репозитория с использованием БД (PostgreSQL / MongoDB)
* [ ] Добавить REST API (или GraphQL) интерфейс
* [ ] Реализовать тесты для доменного и прикладного слоёв
* [ ] Добавить валидацию входных данных
* [ ] Интеграция с CI/CD

---

## 📚 Полезные ссылки

* [Hexagonal Architecture — Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture/)
* [Ports and Adapters Pattern Explained](https://medium.com/@javierfernandes/hexagonal-architecture-ports-and-adapters-pattern-239f7a7c57d3)
* [Domain-Driven Design Reference](https://www.domainlanguage.com/ddd/)