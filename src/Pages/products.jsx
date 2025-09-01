import React, { useEffect, useState } from "react";
import { data } from "react-router-dom";

export function Products() {
    const [content, setContent] = useState(<ProductList showForm={showForm} />);

    function showList() {
        setContent(<ProductList showForm={showForm} />);
    }

    function showForm(product) {
        setContent(<ProductForm product={product} showList={showList} />);
    }



    return (
        <div className="container my-5">
            {content}
        </div>
    )
}


function ProductList(props) {
    const [products, setProducts] = useState([])

    function fetchProducts() {
        fetch("http://localhost:3004/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Unexpected Server Response")
                }
                return response.json()
            })
            .then((data) => {

                // console.log(data);
                setProducts(data);

            })
            .catch((error) => console.log("Error:", error));

    }

    // fetProducts();

    useEffect(() => fetchProducts(), []);

   async function deleteProduct(id) {
  try {
    const response = await fetch("http://localhost:3004/products/" + id, {
      method: "DELETE",
    });

    if (!response.ok) {
      console.error(`Product with ID ${id} not found. Status: ${response.status}`);
      return; // Stop here if product doesn't exist
    }

    console.log(`Product ${id} deleted successfully`);
    fetchProducts(); // Refresh list after delete
  } catch (error) {
    console.error("Error while deleting product:", error);
  }
}

    return (
        <>
            <h2 className="text-center mb-3">list of Products</h2>
            <button onClick={() => props.showForm({})} type="button" className="btn btn-primary me-2">Create</button>
            {/* <button onClick={() => fetchProducts()} type="button" className="btn btn-outline-primary me-2">Refresh</button> */}

            <table className="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Brand</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Created At</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product, index) => {
                            return (
                                <tr key={index++}>
                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>{product.brand}</td>
                                    <td>{product.category}</td>
                                    <td>{product.price}$</td>
                                    <td>{product.createdAt}</td>
                                    <td style={{ width: "10px", whiteSpace: "nowrap" }}>
                                        <button onClick={() => props.showForm(product)} type="button" className="btn btn-primary btn-sm me-2"> Edit </button>
                                        <button onClick={() => deleteProduct(product.id)} type="button" className="btn btn-danger btn-sm" >Delete </button>
                                    </td>
                                </tr>
                            );
                        })
                    }
                </tbody>
            </table>
        </>
    );
}
function ProductForm(props) {

    const [errorMessage, setErrorMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);

        const product = Object.fromEntries(formData.entries());

        if (!product.name || !product.brand || !product.category || !product.price) {
            console.log("Please provide all the required filds!");
            setErrorMessage(
                <div className="alert alert-warning text-center"   role="alert">
                    Please provide all the required filds!
                </div>
            )
            return;
        }

        if (props.product.id) {
            fetch("http://localhost:3004/products/" + props.product.id, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(product)
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("Network response was not OK")
                    }
                    return response.json()
                })
                .then((data) => props.showList())
                .catch((error) => {
                    console.error("Error :", error)

                });

        }
        else {
            product.createdAt = new Date().toISOString().slice(0, 10);
            fetch("http://localhost:3004/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(product)
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("Network response was not OK")
                    }
                    return response.json()
                })
                .then((data) => props.showList())
                .catch((error) => {
                    console.error("Error :", error)

                });
        }
    }


    return (
        <>
            <h2 className="text-center mb-3">{props.product.id ? "Edit Product" : "Create New Product"}</h2>

            <div className="col-lg-6 mx-auto">

                {errorMessage}

                <form onSubmit={(event) => handleSubmit(event)}>
                    {props.product.id && <div className="row mb-3">
                        <label className="col-sm-4 col-form-label">ID</label>
                        <div className="col-sm-8">
                            <input readOnly
                                type="text"
                                className="form-control-plaintext"
                                name="id"
                                defaultValue={props.product.id} />
                        </div>
                    </div>}

                    <div className="row mb-3">
                        <label className="col-sm-4 col-form-label">Name</label>
                        <div className="col-sm-8">
                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                defaultValue={props.product.name} />
                        </div>
                    </div>

                    <div className="row mb-3">
                        <label className="col-sm-4 col-form-label">Brand</label>
                        <div className="col-sm-8">
                            <input
                                type="text"
                                className="form-control"
                                name="brand"
                                defaultValue={props.product.brand} />
                        </div>
                    </div>

                    <div className="row mb-3">
                        <label className="col-sm-4 col-form-label">Category</label>
                        <div className="col-sm-8">
                            <select
                                type="text"
                                className="form-select"
                                name="category"
                                defaultValue={props.product.Category}>
                                <option value="Other">Other</option>
                                <option value="Phones">Phones</option>
                                <option value="Computers">Computers</option>
                                <option value="Accessories">Accessories</option>
                                <option value="GPS">GPS</option>
                                <option value="Cameras">Cameras</option>
                            </select>


                        </div>
                    </div>

                    <div className="row mb-3">
                        <label className="col-sm-4 col-form-label">Price</label>
                        <div className="col-sm-8">
                            <input
                                type="text"
                                className="form-control"
                                name="price"
                                defaultValue={props.product.price} />
                        </div>
                    </div>

                    <div className="row mb-3">
                        <label className="col-sm-4 col-form-label">Description</label>
                        <div className="col-sm-8">
                            <textarea
                                type="text"
                                className="form-control"
                                name="description"
                                defaultValue={props.product.description} />
                        </div>
                    </div>

                    <div className="row">
                        <div className="offset-sm-4 col-sm-4 d-grid">
                            <button type="submit" className="btn btn-primary btn-sm me-3">Save </button>
                        </div>
                        <div className="col-sm-4 d-grid">
                            <button onClick={() => props.showList()} type="button" className="btn btn-secondary me-2">Cancel</button>

                        </div>
                    </div>
                </form>

            </div>
        </>
    );
}