import type { IProduct } from '../../types';

interface IBasketModelEvents {
    onBasketChanged: () => void;
}

export class BasketModel {
    private readonly events: IBasketModelEvents;
    private items: IProduct[] = [];

    constructor(events: IBasketModelEvents) {
        this.events = events;
    }

    getItems(): IProduct[] {
        return this.items;
    }

    addItem(product: IProduct): void {
        if (this.hasItem(product.id) || product.price === null) {
            return;
        }
        this.items.push(product);
        this.events.onBasketChanged();
    }

    removeItem(id: string): void {
        const next = this.items.filter((item) => item.id !== id);
        if (next.length === this.items.length) {
            return;
        }
        this.items = next;
        this.events.onBasketChanged();
    }

    clear(): void {
        if (this.items.length === 0) {
            return;
        }
        this.items = [];
        this.events.onBasketChanged();
    }

    getTotal(): number {
        return this.items.reduce((sum, item) => sum + (item.price ?? 0), 0);
    }

    getCount(): number {
        return this.items.length;
    }

    hasItem(id: string): boolean {
        return this.items.some((item) => item.id === id);
    }
}
