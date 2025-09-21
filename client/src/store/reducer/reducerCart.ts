import type { Product } from "../../interface/interface";

type Action = {
    type: string,
    payload: any
}

const initialState = {
    cart: [
        {
            id: 1,
            title: "Cake",
            price: 10,
            quantity: 3
        },
        {
            id: 2,
            title: "Hamburger",
            price: 15,
            quantity: 1,
        }
    ],
}

export const reducerCart = (state = initialState, action: Action) => {
    switch (action.type) {
        case "ADDCART": {
            const itemAdd = action.payload;
            const exist = state.cart.find((sp: Product) => sp.id === itemAdd.id);
            if (exist) {
                if (exist.quantity >= itemAdd.productQuantity) {
                    alert("So luong san pham vuot qua so luong trong kho");
                    return state;
                }
                return {
                    ...state,
                    cart: state.cart.map((sp: Product) =>
                        sp.id === itemAdd.id
                            ? { ...sp, quantity: sp.quantity + 1 }
                            : sp
                    ),
                };
            }
            return {
                ...state,
                cart: [
                    ...state.cart,
                    { ...itemAdd, quantity: 1 },
                ],
            };
        }
        case "DELETE": {
            const idDel = action.payload;
            return {
                ...state,
                cart: state.cart.filter((sp: Product) => sp.id !== idDel),
            };
        }
        default:
            return state;
    }
};
