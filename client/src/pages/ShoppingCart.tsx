import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { Product } from "../interface/interface";

export default function ShoppingCart() {
  const cart = useSelector((state: any) => state.cart.cart);
  const dispatch = useDispatch();
  const handleDelete = (id: number) => {
    const ok= window.confirm("Ban co chac chan?")
    if(!ok)return
    dispatch({ type: "DELETE", payload: id });
  };

  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-danger">
          <div className="panel-heading">
            <h1 className="panel-title">Gio hang cua ban</h1>
          </div>
          <div className="panel-body">
            <table className="table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Ten</th>
                  <th>Gia</th>
                  <th>So luong</th>
                  <th>Thao tac</th>
                </tr>
              </thead>
              <tbody>
                {cart.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center" }}>
                      Khong co san pham trong gio hang
                    </td>
                  </tr>
                ) : (
                  cart.map((item: Product, index: number) => (
                    <tr key={item.id}>
                      <th scope="row">{index + 1}</th>
                      <td>{item.title}</td>
                      <td>{item.price} USD</td>
                      <td>{item.quantity}</td>
                      <td>
                        <button
                          className="btn btn-xs btn-danger"
                          onClick={() => handleDelete(item.id)}
                        >
                          Xoa
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              {cart.length > 0 && (
                <tfoot>
                  <tr>
                    <td colSpan={4}>
                      Co <b>{cart.length}</b> san pham trong gio hang.
                    </td>
                    <td colSpan={2} className="total-price text-left">
                      {cart.reduce(
                        (acc: number, item: Product) =>
                          acc + item.price * item.quantity,
                        0
                      )}{" "}
                      USD
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
        <div className="alert alert-success" role="alert" id="mnotification">
          Them vao gio hang thanh cong
        </div>
      </div>
    </div>
  );
}
