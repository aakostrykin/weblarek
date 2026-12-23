import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

export interface IFormData {
    valid: boolean;
    errors: string;
}

export abstract class Form<T> extends Component<T> {
    protected formElement: HTMLFormElement;
    protected submitButton: HTMLButtonElement;
    protected errorsElement: HTMLElement;

    protected constructor(container: HTMLElement) {
        super(container);
        this.formElement = container as HTMLFormElement;
        this.submitButton = ensureElement<HTMLButtonElement>('button[type="submit"]', container);
        this.errorsElement = ensureElement<HTMLElement>('.form__errors', container);
        this.formElement.addEventListener('submit', (event) => {
            event.preventDefault();
            this.onSubmit();
        });
    }

    protected abstract onSubmit(): void;

    set valid(value: boolean) {
        this.submitButton.disabled = !value;
    }

    set errors(value: string) {
        this.errorsElement.textContent = value;
    }

    protected setInputError(name: string, message: string): void {
        const input = this.formElement.elements.namedItem(name);
        if (input instanceof HTMLInputElement) {
            input.setCustomValidity(message);
            input.reportValidity();
        }
    }

    protected clearInputErrors(): void {
        this.formElement.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
            input.setCustomValidity('');
        });
    }
}
