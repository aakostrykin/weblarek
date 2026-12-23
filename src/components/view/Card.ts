import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import { categoryMap } from '../../utils/constants';
import type { ICardData } from '../../types';

interface ICardActions {
    onClick: () => void;
}

function categoryClass(category: string): string {
    return (categoryMap as Record<string, string>)[category] ?? 'card__category_other';
}

export class Card extends Component<ICardData> {
    protected titleElement: HTMLElement;
    protected imageElement: HTMLImageElement;
    protected categoryElement: HTMLElement;
    protected priceElement: HTMLElement;

    constructor(container: HTMLElement, protected actions: ICardActions) {
        super(container);
        this.titleElement = ensureElement<HTMLElement>('.card__title', container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', container);
        this.categoryElement = ensureElement<HTMLElement>('.card__category', container);
        this.priceElement = ensureElement<HTMLElement>('.card__price', container);
        container.addEventListener('click', () => this.actions.onClick());
    }

    set title(value: string) {
        this.titleElement.textContent = value;
    }

    set image(value: string) {
        this.setImage(this.imageElement, value, this.titleElement.textContent ?? '');
    }

    set category(value: string) {
        this.categoryElement.textContent = value;
        this.categoryElement.className = `card__category ${categoryClass(value)}`;
    }

    set priceLabel(value: string) {
        this.priceElement.textContent = value;
    }
}
