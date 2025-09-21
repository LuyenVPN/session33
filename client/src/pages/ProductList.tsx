import React, { useState } from "react";
import bread from "../images/bread.jpg";
import pizza from "../images/pizza.jpg";
import cake from "../images/Cake.jpg";
import hamburger from "../images/Hamburger.jpg";
import type { Product } from "../interface/interface";
import { useDispatch, useSelector } from "react-redux";


const data = [
  {
    id: 1,
    title: "Pizza",
    image: pizza,
    content: "Pizza",
    price: 30,
    productQuantity:10
  },
  {
    id: 2,
    title: "Hamburger",
    image: hamburger,
    content: "Hamburger",
    price: 15,
    productQuantity:5
  },
  {
    id: 3,
    title: "Bread",
    image: bread,
    content: "Banh Mi",
    price: 20,
    productQuantity:20
  },
  {
    id: 4,
    title: "Cake",
    image: cake,
    content: "Com",
    price: 10,
    productQuantity:15
  },
];
export default function ProductList() {
  const [product, setProduct] = useState<Product[]>(data);
  const cart = useSelector((state: any) => state.cart.cart);
  const dispatch = useDispatch();

  const addToCart = (item: Product) => {
    const cartItem = cart.find((sp: Product) => sp.id === item.id);
    const cartQuantity = cartItem ? cartItem.quantity : 0;
    if (cartQuantity >= item.productQuantity) {
      alert("So luong san pham vuot qua so luong trong kho");
      return;
    }
    dispatch({ type: "ADDCART", payload: item });
  };

  return (
    <div>
      <div>
        <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
          <div className="panel panel-primary">
            <div className="panel-heading">
              <h1 className="panel-title">List Products</h1>
            </div>
            {/* Danh sach san pham */}
            <div className="panel-body" id="list-product">
              {product.map((item: Product, index: number) => (
                <div key={item.id}>
                  <div className="media product">
                    <div className="media-left">
                      <a href="#">
                        <img
                          className="media-object"
                          src={item.image}
                          alt={item.title}
                        />
                      </a>
                    </div>
                    <div className="media-body">
                      <h4 className="media-heading">{item.title}</h4>
                      <p>{item.content}</p>
                      <input
                        name={`quantity-product-${item.id}`}
                        // type="number"
                        value={item.productQuantity}
                      />
                      <a data-product={item.id} className="price"
                       onClick={() => addToCart(item)}
                      >
                        {item.price} USD
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>


          </div>
        </div>
      </div>
    </div>
  );
}