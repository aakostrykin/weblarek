import { Card } from './Card';
import { ensureElement } from '../../utils/utils';
import type { ICardData, IProduct } from '../../types';
import { CDN_URL } from '../../utils/constants';

interface ICardPreviewData extends IProduct {
    inBasket: boolean;
}

function formatPrice(price: number | null): string {
    return price === null ? 'Бесценно' : `${price.toLocaleString('ru-RU')} синапсов`;
}

export class CardPreview extends Card {
    protected textElement: HTMLElement;
    protected buttonElement: HTMLButtonElement;
    protected productId = '';
    protected productPrice: number | null | undefined;
    protected inBasketFlag = false;

    constructor(container: HTMLElement, actions: { onBuy: (id: string) => void; onRemove: (id: string) => void }) {
        super(container, { onClick: () => undefined });
        this.textElement = ensureElement<HTMLElement>('.card__text', container);
        this.buttonElement = ensureElement<HTMLButtonElement>('.card__button', container);
        this.buttonElement.addEventListener('click', () => {
            if (this.buttonElement.disabled || !this.productId) {
                return;
            }
            if (this.inBasketFlag) {
                actions.onRemove(this.productId);
            } else {
                actions.onBuy(this.productId);
            }
        });
    }

    private updateButton(): void {
        if (this.productPrice === null) {
            this.buttonElement.disabled = true;
            this.buttonElement.textContent = 'Недоступно';
            return;
        }
        this.buttonElement.disabled = false;
        this.buttonElement.textContent = this.inBasketFlag ? 'Удалить из корзины' : 'Купить';
    }

    render(data?: Partial<ICardPreviewData>): HTMLElement {
        if (data?.id !== undefined) {
            this.productId = data.id;
        }
        if (data?.description !== undefined) {
            this.textElement.textContent = data.description;
        }
        if (data?.price !== undefined) {
            this.productPrice = data.price;
            this.priceElement.textContent = formatPrice(data.price);
        }
        if (data?.inBasket !== undefined) {
            this.inBasketFlag = data.inBasket;
        }
        this.updateButton();

        const cardData: Partial<ICardData> = {};
        if (data?.title !== undefined) {
            cardData.title = data.title;
        }
        if (data?.category !== undefined) {
            cardData.category = data.category;
        }
        if (data?.image !== undefined) {
            cardData.image = `${CDN_URL}${data.image}`;
        }
        if (data?.price !== undefined) {
            cardData.priceLabel = formatPrice(data.price);
        }
        super.render(cardData);
        this.updateButton();
        return this.container;
    }
}
