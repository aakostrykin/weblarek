import type { IBuyer, TBuyerErrors } from '../../types';

export type TBuyerStep = 'order' | 'contacts' | 'all';

interface IBuyerModelEvents {
    onBuyerChanged: (errors: TBuyerErrors) => void;
}

const EMPTY_BUYER: IBuyer = {
    payment: '',
    email: '',
    phone: '',
    address: '',
};

export class BuyerModel {
    private readonly events: IBuyerModelEvents;
    private buyer: IBuyer = { ...EMPTY_BUYER };

    constructor(events: IBuyerModelEvents) {
        this.events = events;
    }

    setData(data: Partial<IBuyer>): void {
        this.buyer = { ...this.buyer, ...data };
        this.events.onBuyerChanged(this.validate());
    }

    getData(): IBuyer {
        return { ...this.buyer };
    }

    clear(): void {
        this.buyer = { ...EMPTY_BUYER };
        this.events.onBuyerChanged(this.validate());
    }

    validate(step: TBuyerStep = 'all'): TBuyerErrors {
        const errors: TBuyerErrors = {};

        if (step === 'order' || step === 'all') {
            if (this.buyer.payment !== 'card' && this.buyer.payment !== 'cash') {
                errors.payment = 'Необходимо выбрать способ оплаты';
            }
            if (!this.buyer.address.trim()) {
                errors.address = 'Необходимо указать адрес';
            }
        }

        if (step === 'contacts' || step === 'all') {
            if (!this.buyer.email.trim()) {
                errors.email = 'Укажите email';
            }
            if (!this.buyer.phone.trim()) {
                errors.phone = 'Укажите телефон';
            }
        }

        return errors;
    }

    isValid(step: TBuyerStep = 'all'): boolean {
        return Object.keys(this.validate(step)).length === 0;
    }
}
