import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

interface IModalData {
    content: HTMLElement | null;
}

export class Modal extends Component<IModalData> {
    protected contentElement: HTMLElement;
    protected closeButton: HTMLButtonElement;

    constructor(container: HTMLElement, protected actions: { onClose: () => void }) {
        super(container);
        this.contentElement = ensureElement<HTMLElement>('.modal__content', container);
        this.closeButton = ensureElement<HTMLButtonElement>('.modal__close', container);
        this.closeButton.addEventListener('click', () => this.actions.onClose());
        container.addEventListener('click', (event) => {
            if (event.target === container) {
                this.actions.onClose();
            }
        });
    }

    set content(value: HTMLElement | null) {
        this.contentElement.replaceChildren();
        if (value) {
            this.contentElement.append(value);
        }
    }

    open(content: HTMLElement): HTMLElement {
        this.content = content;
        this.container.classList.add('modal_active');
        return this.container;
    }

    close(): void {
        this.container.classList.remove('modal_active');
        this.content = null;
    }

    render(data?: Partial<IModalData>): HTMLElement {
        if (data?.content !== undefined) {
            this.content = data.content;
        }
        return this.container;
    }
}
