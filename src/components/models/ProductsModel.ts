import type { IProduct } from '../../types';

interface IProductsModelEvents {
    onCatalogChanged: () => void;
    onPreviewChanged: () => void;
}

export class ProductsModel {
    private readonly events: IProductsModelEvents;
    private items: IProduct[] = [];
    private preview: IProduct | null = null;

    constructor(events: IProductsModelEvents) {
        this.events = events;
    }

    setItems(items: IProduct[]): void {
        this.items = items;
        this.events.onCatalogChanged();
    }

    getItems(): IProduct[] {
        return this.items;
    }

    getItem(id: string): IProduct | undefined {
        return this.items.find((item) => item.id === id);
    }

    setPreview(product: IProduct | null): void {
        this.preview = product;
        this.events.onPreviewChanged();
    }

    getPreview(): IProduct | null {
        return this.preview;
    }
}
