export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

/** Доступные способы оплаты. */
export type TPayment = 'card' | 'cash';

/** Товар каталога (ответ GET /product/). */
export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

/** Ответ GET /product/ — список товаров. */
export interface IProductList {
    total: number;
    items: IProduct[];
}

/** Данные покупателя, заполняемые при оформлении заказа. */
export interface IBuyer {
    payment: TPayment | '';
    email: string;
    phone: string;
    address: string;
}

/** Ошибки валидации покупателя: поле присутствует, только если оно невалидно. */
export type TBuyerErrors = Partial<Record<keyof IBuyer, string>>;

/** Данные отображения товара в интерфейсе (после нормализации CDN и цены). */
export interface ICardData {
    id: string;
    title: string;
    category: string;
    image: string;
    priceLabel: string;
    price: number | null;
}

/** Заказ, отправляемый POST /order (по Postman-коллекции). */
export interface IOrderRequest extends IBuyer {
    payment: TPayment;
    total: number;
    items: string[];
}

/** Ответ POST /order. */
export interface IOrderResponse {
    id: string;
    total: number;
}
