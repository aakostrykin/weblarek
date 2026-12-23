import { Form } from './Form';
import { ensureAllElements, ensureElement } from '../../utils/utils';
import type { TPayment } from '../../types';

interface IOrderFormData {
    payment: TPayment | '';
    address: string;
    valid: boolean;
    errors: string;
}

export class OrderForm extends Form<IOrderFormData> {
    protected addressInput: HTMLInputElement;
    protected paymentButtons: HTMLButtonElement[] = [];
    protected paymentValue: TPayment | '' = '';

    constructor(container: HTMLElement, protected actions: {
        onChange: (data: Partial<IOrderFormData>) => void;
        onSubmit: () => void;
    }) {
        super(container);
        this.addressInput = ensureElement<HTMLInputElement>('input[name="address"]', container);
        this.paymentButtons = ensureAllElements<HTMLButtonElement>('.order__buttons .button_alt', container);
        this.paymentButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const value = button.name as TPayment;
                this.paymentValue = value;
                this.updatePaymentButtons();
                this.actions.onChange({ payment: value });
            });
        });
        this.addressInput.addEventListener('input', () => {
            this.actions.onChange({ address: this.addressInput.value });
        });
    }

    protected onSubmit(): void {
        this.actions.onSubmit();
    }

    private updatePaymentButtons(): void {
        this.paymentButtons.forEach((button) => {
            button.classList.toggle('button_alt-active', button.name === this.paymentValue);
        });
    }

    set payment(value: TPayment | '') {
        this.paymentValue = value;
        this.updatePaymentButtons();
    }

    set address(value: string) {
        if (this.addressInput.value !== value) {
            this.addressInput.value = value;
        }
    }

    render(data?: Partial<IOrderFormData>): HTMLElement {
        if (data?.payment !== undefined) {
            this.payment = data.payment;
        }
        if (data?.address !== undefined) {
            this.address = data.address;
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
