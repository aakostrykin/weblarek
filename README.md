# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Vite

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```
## Сборка

```
npm run build
```

или

```
yarn build
```
# Интернет-магазин «Web-Larёk»
«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и  отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Component
Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`constructor(container: HTMLElement)` - принимает ссылку на DOM элемент за отображение, которого он отвечает.

Поля класса:  
`container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - Главный метод класса. Он принимает данные, которые необходимо отобразить в интерфейсе, записывает эти данные в поля класса и возвращает ссылку на DOM-элемент. Предполагается, что в классах, которые будут наследоваться от `Component` будут реализованы сеттеры для полей с данными, которые будут вызываться в момент вызова `render` и записывать данные в необходимые DOM элементы.  
`setImage(element: HTMLImageElement, src: string, alt?: string): void` - утилитарный метод для модификации DOM-элементов `<img>`


#### Класс Api
Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`baseUrl: string` - базовый адрес сервера  
`options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get(uri: string): Promise<object>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер  
`post(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<object>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.  
`handleResponse(response: Response): Promise<object>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter
Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<string | RegExp, Set<Function>>)` -  хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void` - возвращает функцию, при вызове которой инициализируется требуемое в параметрах событие с передачей в него данных из второго параметра.

## Данные

Типы лежат в `src/types/index.ts` (плюс стартовые `IApi`/`ApiPostMethods`).

- `IProduct` — товар из API: `id: string`, `description: string`, `image: string` (имя файла, полный путь = `CDN_URL + image`), `title: string`, `category: string`, `price: number | null` (`null` = недоступен).
- `IProductList` — ответ `GET /product/`: `{ total: number, items: IProduct[] }`.
- `IBuyer` — данные покупателя: `payment: TPayment | ''`, `email: string`, `phone: string`, `address: string`. Пустая строка означает «ещё не заполнено».
- `TPayment` — `'card' | 'cash'`.
- `TBuyerErrors` — `Partial<Record<keyof IBuyer, string>>`: поле есть только при ошибке валидации.
- `IOrderRequest` — тело `POST /order`: `IBuyer` с обязательным `payment: TPayment`, плюс `total: number`, `items: string[]` (id товаров). Формат — по Postman-коллекции урока.
- `IOrderResponse` — ответ `POST /order`: `{ id: string, total: number }`.
- `ICardData` — нормализованные данные карточки для View (`priceLabel`, полный `image`).

## Модели данных

Модели не знают про DOM и события; Presenter подписывается на колбэки `on*Changed`.

### Класс `ProductsModel` (`src/components/models/ProductsModel.ts`)
Хранит каталог и товар для подробного просмотра.
- Конструктор: `constructor(events: { onCatalogChanged: () => void; onPreviewChanged: () => void })`
- Поля: `items: IProduct[]`, `preview: IProduct | null`.
- Методы: `setItems(items: IProduct[]): void`, `getItems(): IProduct[]`, `getItem(id: string): IProduct | undefined`, `setPreview(product: IProduct | null): void`, `getPreview(): IProduct | null`.

### Класс `BasketModel` (`src/components/models/BasketModel.ts`)
Хранит выбранные товары (без дублей и без `price: null`).
- Конструктор: `constructor(events: { onBasketChanged: () => void })`
- Поля: `items: IProduct[]`.
- Методы: `getItems(): IProduct[]`, `addItem(product: IProduct): void`, `removeItem(id: string): void`, `clear(): void`, `getTotal(): number`, `getCount(): number`, `hasItem(id: string): boolean`.

### Класс `BuyerModel` (`src/components/models/BuyerModel.ts`)
Хранит данные покупателя и валидирует их по шагам формы.
- Конструктор: `constructor(events: { onBuyerChanged: (errors: TBuyerErrors) => void })`
- Поля: `buyer: IBuyer`.
- Методы: `setData(data: Partial<IBuyer>): void` (частичное обновление, остальные поля не сбрасываются), `getData(): IBuyer`, `clear(): void`, `validate(step?: 'order' | 'contacts' | 'all'): TBuyerErrors`, `isValid(step?: 'order' | 'contacts' | 'all'): boolean`.

## Слой коммуникации

### Класс `LarekApi` (`src/components/LarekApi.ts`)
Композиция над `IApi` (`Api` из стартера), без дублей типов.
- Конструктор: `constructor(api: IApi)`
- Поля: `api: IApi`.
- Методы: `getProducts(): Promise<IProductList>` (`GET /product/`), `getProduct(id: string): Promise<IProduct>` (`GET /product/:id`), `createOrder(order: IOrderRequest): Promise<IOrderResponse>` (`POST /order/`).

Примечание по факту проверки API: `GET /product/:id` на живом сервере возвращает 404, а в Postman-коллекции есть только список. Поэтому UI берёт товар из уже загруженного каталога, а `getProduct` оставлен как типизированный клиентский метод.

## События и поток данных (MVP)

View-компоненты (`src/components/view/*`, наследники `Component`) только рисуют и emit-ят события брокера `EventEmitter`; Presenter в `src/main.ts` слушает брокер, читает/меняет модели и перерисовывает View.

- `catalog:product-click` `{ id }` → открыть превью товара (модалка `CardPreview`).
- `preview:buy` / `preview:remove` / `basket:remove` `{ id }` → изменить `BasketModel`, обновить счётчик и модалку.
- `basket:open` → открыть корзину; `basket:order` → открыть форму заказа (шаг 1).
- `order:change` / `order:payment` → `BuyerModel.setData(...)`, валидация шага 1.
- `order:next` → шаг 2 (`ContactsForm`).
- `contacts:change` → `BuyerModel.setData(...)`, валидация шага 2.
- `contacts:submit` → `LarekApi.createOrder(...)`; при успехе — `SuccessView`, очистка корзины и покупателя.
- `modal:close` → закрыть модалку (клик вне, крестик, кнопка успеха).

Модалки не скроллятся: `.modal` без `overflow` (по стилям стартера), закрытие — клик по подложке и крестик, состояние — класс `modal_active`.

