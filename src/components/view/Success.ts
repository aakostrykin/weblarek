import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

interface ISuccessData {
    total: number;
}

export class Success extends Component<ISuccessData> {
    protected descriptionElement: HTMLElement;

    constructor(container: HTMLElement, actions: { onClose: () => void }) {
        super(container);
        this.descriptionElement = ensureElement<HTMLElement>('.order-success__description', container);
        const button = ensureElement<HTMLButtonElement>('.order-success__close', container);
        button.addEventListener('click', () => actions.onClose());
    }

    set total(value: number) {
        this.descriptionElement.textContent = `Списано ${value.toLocaleString('ru-RU')} синапсов`;
    }
}
