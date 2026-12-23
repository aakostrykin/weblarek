import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import { BasketItem } from './BasketItem';
import { cloneTemplate } from '../../utils/utils';
import type { IProduct } from '../../types';

interface IBasketData {
    items: HTMLElement[];
    total: number;
    isEmpty: boolean;
}

export class Basket extends Component<IBasketData> {
    protected listElement: HTMLUListElement;
    protected priceElement: HTMLElement;
    protected buttonElement: HTMLButtonElement;

    constructor(container: HTMLElement, protected actions: { onOrder: () => void; onRemove: (id: string) => void }) {
        super(container);
        this.listElement = ensureElement<HTMLUListElement>('.basket__list', container);
        this.priceElement = ensureElement<HTMLElement>('.basket__price', container);
        this.buttonElement = ensureElement<HTMLButtonElement>('.basket__button', container);
        this.buttonElement.addEventListener('click', () => this.actions.onOrder());
    }

    set items(elements: HTMLElement[]) {
        this.listElement.replaceChildren(...elements);
    }

    set total(value: number) {
        this.priceElement.textContent = `${value.toLocaleString('ru-RU')} синапсов`;
    }

    set isEmpty(value: boolean) {
        this.buttonElement.disabled = value;
    }

    renderItems(products: IProduct[]): HTMLElement[] {
        return products.map((product, index) => {
            const element = cloneTemplate<HTMLLIElement>('#card-basket');
            const item = new BasketItem(element, {
                onRemove: () => this.actions.onRemove(product.id),
            });
            item.render(BasketItem.fromProduct(product, index + 1));
            return element;
        });
    }
}
