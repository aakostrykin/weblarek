import './scss/styles.scss';
import { Api } from './components/base/Api';
import { EventEmitter } from './components/base/Events';
import { LarekApi } from './components/LarekApi';
import { ProductsModel } from './components/models/ProductsModel';
import { BasketModel } from './components/models/BasketModel';
import { BuyerModel } from './components/models/BuyerModel';
import { Page } from './components/view/Page';
import { Modal } from './components/view/Modal';
import { Card } from './components/view/Card';
import { CardPreview } from './components/view/CardPreview';
import { Basket } from './components/view/Basket';
import { OrderForm } from './components/view/OrderForm';
import { ContactsForm } from './components/view/ContactsForm';
import { Success } from './components/view/Success';
import { cloneTemplate, ensureElement } from './utils/utils';
import { API_URL, CDN_URL } from './utils/constants';
import { apiProducts } from './utils/data';
import type { ICardData, IProduct, TBuyerErrors } from './types';

const events = new EventEmitter();
const api = new LarekApi(new Api(API_URL));

type FormStep = 'order' | 'contacts' | null;
let currentStep: FormStep = null;

const pageContainer = document.body;
const page = new Page(pageContainer, {
    onBasketOpen: () => events.emit('basket:open'),
});

const modalContainer = ensureElement<HTMLElement>('#modal-container');
const modal = new Modal(modalContainer, {
    onClose: () => events.emit('modal:close'),
});

function formatPrice(price: number | null): string {
    return price === null ? 'Бесценно' : `${price.toLocaleString('ru-RU')} синапсов`;
}

function toCardData(product: IProduct): ICardData {
    return {
        id: product.id,
        title: product.title,
        category: product.category,
        image: `${CDN_URL}${product.image}`,
        priceLabel: formatPrice(product.price),
        price: product.price,
    };
}

const productsModel = new ProductsModel({
    onCatalogChanged: () => renderCatalog(),
    onPreviewChanged: () => renderPreview(),
});

const basketModel = new BasketModel({
    onBasketChanged: () => {
        page.render({ counter: basketModel.getCount() });
        if (modalContainer.classList.contains('modal_active')) {
            const preview = productsModel.getPreview();
            const content = modalContainer.querySelector('.modal__content');
            if (preview && content?.querySelector('.card_full')) {
                renderPreview();
            } else if (content?.querySelector('.basket')) {
                renderBasket();
            }
        }
    },
});

const buyerModel = new BuyerModel({
    onBuyerChanged: (errors: TBuyerErrors) => {
        if (currentStep === 'order') {
            orderForm?.render({
                payment: buyerModel.getData().payment,
                address: buyerModel.getData().address,
                valid: buyerModel.isValid('order'),
                errors: joinErrors(errors, ['payment', 'address']),
            });
        } else if (currentStep === 'contacts') {
            contactsForm?.render({
                email: buyerModel.getData().email,
                phone: buyerModel.getData().phone,
                valid: buyerModel.isValid('contacts'),
                errors: joinErrors(errors, ['email', 'phone']),
            });
        }
    },
});

function joinErrors(errors: TBuyerErrors, fields: (keyof TBuyerErrors)[]): string {
    return fields
        .map((field) => errors[field])
        .filter((value): value is string => Boolean(value))
        .join('; ');
}

const basketView = new Basket(cloneTemplate<HTMLElement>('#basket'), {
    onOrder: () => events.emit('basket:order'),
    onRemove: (id: string) => events.emit('basket:remove', { id }),
});

const orderForm = new OrderForm(cloneTemplate<HTMLElement>('#order'), {
    onChange: (data) => events.emit('order:change', { data }),
    onSubmit: () => events.emit('order:next'),
});

const contactsForm = new ContactsForm(cloneTemplate<HTMLElement>('#contacts'), {
    onChange: (data) => events.emit('contacts:change', { data }),
    onSubmit: () => events.emit('contacts:submit'),
});

const successView = new Success(cloneTemplate<HTMLElement>('#success'), {
    onClose: () => events.emit('modal:close'),
});

function renderCatalog(): void {
    const cards = productsModel.getItems().map((product) => {
        const element = cloneTemplate<HTMLElement>('#card-catalog');
        const card = new Card(element, {
            onClick: () => events.emit('catalog:product-click', { id: product.id }),
        });
        card.render(toCardData(product));
        return element;
    });
    page.render({ catalog: cards });
}

function renderPreview(): void {
    const product = productsModel.getPreview();
    if (!product) {
        return;
    }
    const element = cloneTemplate<HTMLElement>('#card-preview');
    const preview = new CardPreview(element, {
        onBuy: (id: string) => events.emit('preview:buy', { id }),
        onRemove: (id: string) => events.emit('preview:remove', { id }),
    });
    preview.render({ ...product, inBasket: basketModel.hasItem(product.id) });
    modal.open(element);
}

function renderBasket(): void {
    basketView.render({
        items: basketView.renderItems(basketModel.getItems()),
        total: basketModel.getTotal(),
        isEmpty: basketModel.getCount() === 0,
    });
    modal.open(basketView.render());
}

function renderOrderForm(): void {
    currentStep = 'order';
    const data = buyerModel.getData();
    orderForm.render({
        payment: data.payment,
        address: data.address,
        valid: buyerModel.isValid('order'),
        errors: joinErrors(buyerModel.validate('order'), ['payment', 'address']),
    });
    modal.open(orderForm.render());
}

function renderContactsForm(): void {
    currentStep = 'contacts';
    const data = buyerModel.getData();
    contactsForm.render({
        email: data.email,
        phone: data.phone,
        valid: buyerModel.isValid('contacts'),
        errors: joinErrors(buyerModel.validate('contacts'), ['email', 'phone']),
    });
    modal.open(contactsForm.render());
}

function renderSuccess(total: number): void {
    successView.render({ total });
    modal.open(successView.render());
    currentStep = null;
}

events.on('catalog:product-click', ({ id }: { id: string }) => {
    const product = productsModel.getItem(id);
    if (product) {
        productsModel.setPreview(product);
    }
});

events.on('preview:buy', ({ id }: { id: string }) => {
    const product = productsModel.getItem(id);
    if (product) {
        basketModel.addItem(product);
    }
    events.emit('modal:close');
});

events.on('preview:remove', ({ id }: { id: string }) => {
    basketModel.removeItem(id);
    events.emit('modal:close');
});

events.on('basket:open', () => {
    currentStep = null;
    renderBasket();
});

events.on('basket:remove', ({ id }: { id: string }) => {
    basketModel.removeItem(id);
});

events.on('basket:order', () => {
    renderOrderForm();
});

events.on<{ data: { payment?: 'card' | 'cash' | ''; address?: string } }>('order:change', ({ data }) => {
    buyerModel.setData(data);
});

events.on<{ data: { email?: string; phone?: string } }>('contacts:change', ({ data }) => {
    buyerModel.setData(data);
});

events.on('order:next', () => {
    if (buyerModel.isValid('order')) {
        renderContactsForm();
    } else {
        orderForm.render({
            valid: false,
            errors: joinErrors(buyerModel.validate('order'), ['payment', 'address']),
        });
    }
});

events.on('contacts:submit', async () => {
    if (!buyerModel.isValid('contacts') || !buyerModel.isValid('order')) {
        return;
    }
    const buyer = buyerModel.getData();
    if (!buyer.payment) {
        return;
    }
    try {
        const result = await api.createOrder({
            payment: buyer.payment,
            email: buyer.email,
            phone: buyer.phone,
            address: buyer.address,
            total: basketModel.getTotal(),
            items: basketModel.getItems().map((item) => item.id),
        });
        basketModel.clear();
        buyerModel.clear();
        renderSuccess(result.total);
    } catch (error) {
        contactsForm.render({
            valid: false,
            errors: error instanceof Error ? error.message : String(error),
        });
    }
});

events.on('modal:close', () => {
    currentStep = null;
    modal.close();
});

// Проверка моделей на фикстуре стартера (шаг 3 урока).
productsModel.setItems(apiProducts.items);
console.log('Массив товаров из каталога:', productsModel.getItems());
const testProduct = productsModel.getItems()[0];
if (testProduct) {
    productsModel.setPreview(testProduct);
    console.log('Товар для превью:', productsModel.getPreview());
    basketModel.addItem(testProduct);
    console.log('Корзина после добавления:', basketModel.getItems(), 'сумма:', basketModel.getTotal(), 'кол-во:', basketModel.getCount());
    console.log('Товар в корзине:', basketModel.hasItem(testProduct.id));
    basketModel.removeItem(testProduct.id);
    console.log('Корзина после удаления:', basketModel.getItems());
    basketModel.addItem(testProduct);
    basketModel.clear();
    console.log('Корзина после очистки:', basketModel.getItems());
}
buyerModel.setData({ email: 'test@test.ru', address: 'СПб, Восстания 1' });
console.log('Данные покупателя:', buyerModel.getData());
console.log('Ошибки валидации покупателя:', buyerModel.validate());
buyerModel.clear();
console.log('Данные покупателя после очистки:', buyerModel.getData());

// Загрузка каталога с сервера (шаг 4 урока).
api.getProducts()
    .then((data) => {
        productsModel.setItems(data.items);
        console.log('Каталог с сервера:', productsModel.getItems());
    })
    .catch((error: unknown) => {
        console.error('Не удалось загрузить каталог:', error);
    });
