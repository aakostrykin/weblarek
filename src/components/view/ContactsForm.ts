import { Form } from './Form';
import { ensureElement } from '../../utils/utils';

interface IContactsFormData {
    email: string;
    phone: string;
    valid: boolean;
    errors: string;
}

export class ContactsForm extends Form<IContactsFormData> {
    protected emailInput: HTMLInputElement;
    protected phoneInput: HTMLInputElement;

    constructor(container: HTMLElement, protected actions: {
        onChange: (data: Partial<IContactsFormData>) => void;
        onSubmit: () => void;
    }) {
        super(container);
        this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', container);
        this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', container);
        this.emailInput.addEventListener('input', () => {
            this.actions.onChange({ email: this.emailInput.value });
        });
        this.phoneInput.addEventListener('input', () => {
            this.actions.onChange({ phone: this.phoneInput.value });
        });
    }

    protected onSubmit(): void {
        this.actions.onSubmit();
    }

    set email(value: string) {
        if (this.emailInput.value !== value) {
            this.emailInput.value = value;
        }
    }

    set phone(value: string) {
        if (this.phoneInput.value !== value) {
            this.phoneInput.value = value;
        }
    }

    render(data?: Partial<IContactsFormData>): HTMLElement {
        if (data?.email !== undefined) {
            this.emailInput.value = data.email;
        }
        if (data?.phone !== undefined) {
            this.phoneInput.value = data.phone;
        }
        if (data?.valid !== undefined) {
            this.valid = data.valid;
        }
        if (data?.errors !== undefined) {
            this.errors = data.errors;
            this.clearInputErrors();
        }
        return this.container;
    }
}
