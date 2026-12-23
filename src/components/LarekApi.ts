import type { IApi, IOrderRequest, IOrderResponse, IProduct, IProductList } from '../types';

export class LarekApi {
    private readonly api: IApi;

    constructor(api: IApi) {
        this.api = api;
    }

    getProducts(): Promise<IProductList> {
        return this.api.get<IProductList>('/product/');
    }

    getProduct(id: string): Promise<IProduct> {
        return this.api.get<IProduct>(`/product/${encodeURIComponent(id)}`);
    }

    createOrder(order: IOrderRequest): Promise<IOrderResponse> {
        return this.api.post<IOrderResponse>('/order/', order);
    }
}
