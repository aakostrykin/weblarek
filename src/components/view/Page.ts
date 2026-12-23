import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

interface IPageData {
    counter: number;
    catalog: HTMLElement[];
    locked: boolean;
}

export class Page extends Component<IPageData> {
    protected counterElement: HTMLElement;
    protected catalogElement: HTMLElement;

    constructor(container: HTMLElement, protected actions: { onBasketOpen: () => void }) {
        super(container);
        this.counterElement = ensureElement<HTMLElement>('.header__basket-counter', container);
        this.catalogElement = ensureElement<HTMLElement>('.gallery', container);
        const basketButton = ensureElement<HTMLElement>('.header__basket', container);
        basketButton.addEventListener('click', () => this.actions.onBasketOpen());
    }

    set counter(value: number) {
        this.counterElement.textContent = String(value);
    }

    set catalog(items: HTMLElement[]) {
        this.catalogElement.replaceChildren(...items);
    }

    set locked(value: boolean) {
        this.container.classList.toggle('page_locked', value);
    }
}
