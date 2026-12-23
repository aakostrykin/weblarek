import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IProduct } from '../../types';

interface IBasketItemData {
    index: number;
    title: string;
    priceLabel: string;
}

export class BasketItem extends Component<IBasketItemData> {
    protected indexElement: HTMLElement;
    protected titleElement: HTMLElement;
    protected priceElement: HTMLElement;
    protected deleteButton: HTMLButtonElement;

    constructor(container: HTMLElement, actions: { onRemove: () => void }) {
        super(container);
        this.indexElement = ensureElement<HTMLElement>('.basket__item-index', container);
        this.titleElement = ensureElement<HTMLElement>('.card__title', container);
        this.priceElement = ensureElement<HTMLElement>('.card__price', container);
        this.deleteButton = ensureElement<HTMLButtonElement>('.basket__item-delete', container);
        this.deleteButton.addEventListener('click', () => actions.onRemove());
    }

    set index(value: number) {
        this.indexElement.textContent = String(value);
    }

    set title(value: string) {
        this.titleElement.textContent = value;
    }

    set priceLabel(value: string) {
        this.priceElement.textContent = value;
    }

    static fromProduct(product: IProduct, index: number): IBasketItemData {
        return {
            index,
            title: product.title,
            priceLabel: product.price === null ? 'Бесценно' : `${product.price.toLocaleString('ru-RU')} синапсов`,
        };
    }
}
