
// import React, { useEffect, useState } from "react";
// import { data } from "react-router-dom";

// function ProductForm(props) {
//   const [product, setProduct] = useState({
//     name: "",
//     brand: "",
//     category: "",
//     price: "",
//     description: ""
//   });

//   const [errors, setErrors] = useState({});

//   function handleChange(e) {
//     setProduct({ ...product, [e.target.name]: e.target.value });
//   }

//   function validate() {
//     let newErrors = {};

//     if (!product.name.trim()) newErrors.name = "Name is required!";
//     if (!product.brand.trim()) newErrors.brand = "Brand is required!";
//     if (!product.category.trim()) newErrors.category = "Category is required!";
//     if (!product.price.trim()) newErrors.price = "Price is required!";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (!validate()) return;

//     // API call
//     fetch("http://localhost:3004/products", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ ...product, createdAt: new Date().toISOString().slice(0, 10) }),
//     })
//       .then((res) => res.json())
//       .then(() => {
//         alert("✅ Product Saved Successfully!");
//         props.showList(); // go back to product list
//       })
//       .catch((err) => console.error("Error:", err));
//   }
// }

// export function Products() {
//     const [content, setContent] = useState(<ProductList showForm={showForm} />);

//     function showList() {
//         setContent(<ProductList showForm={showForm} />);
//     }

//     function showForm(product) {
//         setContent(<ProductForm product={product} showList={showList} />);
//     }

//     return (
//         <div className="container my-5">
//             {content}
//         </div>
//     )
// }

// function ProductList(props) {
//     const [products, setProducts] = useState([])

//     function fetchProducts() {
//         fetch("http://localhost:3004/products")
//             .then((response) => {
//                 if (!response.ok) {
//                     throw new Error("Unexpected Server Response")
//                 }
//                 return response.json()
//             })
//             .then((data) => setProducts(data))
//             .catch((error) => console.log("Error:", error));
//     }

//     useEffect(() => fetchProducts(), []);

//     async function deleteProduct(id) {
//         try {
//             const response = await fetch("http://localhost:3004/products/" + id, {
//                 method: "DELETE",
//             });

//             if (!response.ok) {
//                 console.error(`Product with ID ${id} not found. Status: ${response.status}`);
//                 return;
//             }

//             console.log(`Product ${id} deleted successfully`);
//             fetchProducts();
//         } catch (error) {
//             console.error("Error while deleting product:", error);
//         }
//     }

//     return (
//         <>
//             <h2 className="text-center mb-3">List of Products</h2>
//             <button onClick={() => props.showForm({})} type="button" className="btn btn-primary me-2">Create</button>

//             <table className="table">
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Name</th>
//                         <th>Brand</th>
//                         <th>Category</th>
//                         <th>Price</th>
//                         <th>Created At</th>
//                         <th>Action</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {
//                         products.map((product, index) => (
//                             <tr key={product.id}>
//                                 <td>{index + 1}</td>
//                                 <td>{product.name}</td>
//                                 <td>{product.brand}</td>
//                                 <td>{product.category}</td>
//                                 <td>{product.price}$</td>
//                                 <td>{product.createdAt}</td>
//                                 <td style={{ width: "10px", whiteSpace: "nowrap" }}>
//                                     <button onClick={() => props.showForm(product)} type="button" className="btn btn-primary btn-sm me-2"> Edit </button>
//                                     <button onClick={() => deleteProduct(product.id)} type="button" className="btn btn-danger btn-sm" >Delete </button>
//                                 </td>
//                             </tr>
//                         ))
//                     }
//                 </tbody>
//             </table>
//         </>
//     );
// }

// function ProductForm(props) {
//     const [errorMessage, setErrorMessage] = useState("");
//     const [successMessage, setSuccessMessage] = useState("");

//     function handleSubmit(event) {
//         event.preventDefault();

//         const formData = new FormData(event.target);
//         const product = Object.fromEntries(formData.entries());

//         if (!product.name || !product.brand || !product.category || !product.price) {
//             setErrorMessage(
//                 <div className="alert alert-warning text-center" role="alert">
//                     Please provide all the required fields!
//                 </div>
//             )
//             return;
//         }

//         const url = props.product.id
//             ? "http://localhost:3004/products/" + props.product.id
//             : "http://localhost:3004/products";

//         const method = props.product.id ? "PATCH" : "POST";

//         if (!props.product.id) {
//             product.createdAt = new Date().toISOString().slice(0, 10);
//         }

//         fetch(url, {
//             method: method,
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(product)
//         })
//             .then((response) => {
//                 if (!response.ok) throw new Error("Network response was not OK");
//                 return response.json();
//             })
//             .then(() => {
//                 setSuccessMessage(
//                     <div className="alert alert-success text-center" role="alert">
//                         ✅ Product saved successfully!
//                     </div>
//                 );
//                 setTimeout(() => props.showList(), 2000);
//             })
//             .catch((error) => console.error("Error :", error));
//     }

//     return (
//         <>
//             <h2 className="text-center mb-3">{props.product.id ? "Edit Product" : "Create New Product"}</h2>

//             <div className="col-lg-6 mx-auto">
//                 {errorMessage}
//                 {successMessage}

//                 <form onSubmit={handleSubmit}>
//                     <div className="row mb-3">
//                         <label className="col-sm-4 col-form-label">Name</label>
//                         <div className="col-sm-8">
//                             <input type="text" onChange={handleChange} className="form-control" name="name" defaultValue={props.product.name} />
//                               {errors.name && <small className="text-danger">{errors.name}</small>}
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <label className="col-sm-4 col-form-label">Brand</label>
//                         <div className="col-sm-8">
//                             <input onChange={handleChange} type="text" className="form-control" name="brand" defaultValue={props.product.brand} />
//                               {errors.name && <small className="text-danger">{errors.name}</small>}
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <label className="col-sm-4 col-form-label">Category</label>
//                         <div className="col-sm-8">
//                             <select onChange={handleChange} className="form-select" name="category" defaultValue={props.product.category}>
//                                 <option value="Other">Other</option>
//                                 <option value="Phones">Phones</option>
//                                 <option value="Computers">Computers</option>
//                                 <option value="Accessories">Accessories</option>
//                                 <option value="GPS">GPS</option>
//                                 <option value="Cameras">Cameras</option>
//                             </select>
//                               {errors.name && <small className="text-danger">{errors.name}</small>}
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <label className="col-sm-4 col-form-label">Price</label>
//                         <div className="col-sm-8">
//                             <input type="text" onChange={handleChange} className="form-control" name="price" defaultValue={props.product.price} />
//                               {errors.name && <small className="text-danger">{errors.name}</small>}
//                         </div>
//                     </div>

//                     <div className="row mb-3">
//                         <label className="col-sm-4 col-form-label">Description</label>
//                         <div className="col-sm-8">
//                             <textarea className="form-control" onChange={handleChange} name="description" defaultValue={props.product.description}></textarea>
//                               {errors.name && <small className="text-danger">{errors.name}</small>}
//                         </div>
//                     </div>

//                     <div className="row">
//                         <div className="offset-sm-4 col-sm-4 d-grid">
//                             <button type="submit"  onClick={props.showList} className="btn btn-primary btn-sm me-3">Save</button>
//                         </div>
//                         <div className="col-sm-4 d-grid">
//                             <button onClick={() => props.showList()} type="button" className="btn btn-secondary me-2">Cancel</button>
//                         </div>
//                     </div>
//                 </form>
//             </div>
//         </>
//     );
// }




import React, { useEffect, useState } from "react";

export function Products() {
  const [content, setContent] = useState(<ProductList showForm={showForm} />);

  function showList() {
    setContent(<ProductList showForm={showForm} />);
  }

  function showForm(product) {
    setContent(<ProductForm product={product} showList={showList} />);
  }

  return <div className="container my-5">{content}</div>;
}

function ProductList(props) {
  const [products, setProducts] = useState([]);

  function fetchProducts() {
    fetch("http://localhost:3004/products")
      .then((response) => {
        if (!response.ok) throw new Error("Unexpected Server Response");
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch((error) => console.log("Error:", error));
  }

  useEffect(() => fetchProducts(), []);

  async function deleteProduct(id) {
    try {
      const response = await fetch("http://localhost:3004/products/" + id, {
        method: "DELETE",
      });

      if (!response.ok) {
        console.error(`Product with ID ${id} not found. Status: ${response.status}`);
        return;
      }

      console.log(`Product ${id} deleted successfully`);
      fetchProducts();
    } catch (error) {
      console.error("Error while deleting product:", error);
    }
  }

  return (
    <>
      <h2 className="text-center mb-3">List of Products</h2>
      <button onClick={() => props.showForm({})} className="btn btn-primary mb-3">
        Create
      </button>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Category</th>
            <th>Price</th>
            <th>Created At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={product.id}>
              <td>{index + 1}</td>
              <td>{product.name}</td>
              <td>{product.brand}</td>
              <td>{product.category}</td>
              <td>{product.price}$</td>
              <td>{product.createdAt}</td>
              <td>
                <button
                  onClick={() => props.showForm(product)}
                  className="btn btn-primary btn-sm me-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(product.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function ProductForm(props) {
  const [product, setProduct] = useState({
    name: props.product.name || "",
    brand: props.product.brand || "",
    category: props.product.category || "",
    price: props.product.price || "",
    description: props.product.description || "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(e) {
    setProduct({ ...product, [e.target.name]: e.target.value });
  }

  function validate() {
    let newErrors = {};
    if (!product.name.trim()) newErrors.name = "Name is required!";
    if (!product.brand.trim()) newErrors.brand = "Brand is required!";
    if (!product.category.trim()) newErrors.category = "Category is required!";
    if (!product.price.trim()) newErrors.price = "Price is required!";
      if (!product.description .trim()) newErrors.description  = "description  is required!";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const url = props.product.id
      ? "http://localhost:3004/products/" + props.product.id
      : "http://localhost:3004/products";

    const method = props.product.id ? "PATCH" : "POST";

    if (!props.product.id) {
      product.createdAt = new Date().toISOString().slice(0, 10);
    }

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to save");
        return res.json();
      })
      .then(() => {
        setSuccessMessage("✅ Product saved successfully!");
        setTimeout(() => props.showList(), 2000);
      })
      .catch((err) => console.error("Error:", err));
  }

  return (
    <>
      <h2 className="text-center mb-3">
        {props.product.id ? "Edit Product" : "Create New Product"}
      </h2>

      <div className="col-lg-6 mx-auto">
        {successMessage && (
          <div className="alert alert-success text-center">{successMessage}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <label className="col-sm-4 col-form-label">Name</label>
            <div className="col-sm-8">
              <input
                type="text"
                onChange={handleChange}
                value={product.name}
                className="form-control"
                name="name"
              />
              {errors.name && <small className="text-danger">{errors.name}</small>}
            </div>
          </div>

          <div className="row mb-3">
            <label className="col-sm-4 col-form-label">Brand</label>
            <div className="col-sm-8">
              <input
                onChange={handleChange}
                type="text"
                value={product.brand}
                className="form-control"
                name="brand"
              />
              {errors.brand && <small className="text-danger">{errors.brand}</small>}
            </div>
          </div>

          <div className="row mb-3">
            <label className="col-sm-4 col-form-label">Category</label>
            <div className="col-sm-8">
              <select
                onChange={handleChange}
                value={product.category}
                className="form-select"
                name="category"
              >
                <option value="Other">Other</option>
                <option value="Phones">Phones</option>
                <option value="Computers">Computers</option>
                <option value="Accessories">Accessories</option>
                <option value="GPS">GPS</option>
                <option value="Cameras">Cameras</option>
              </select>
              {errors.category && (
                <small className="text-danger">{errors.category}</small>
              )}
            </div>
          </div>

          <div className="row mb-3">
            <label className="col-sm-4 col-form-label">Price</label>
            <div className="col-sm-8">
              <input
                type="number"
                onChange={handleChange}
                value={product.price}
                className="form-control"
                name="price"
              />
              {errors.price && <small className="text-danger">{errors.price}</small>}
            </div>
          </div>

          <div className="row mb-3">
            <label className="col-sm-4 col-form-label">Description</label>
            <div className="col-sm-8">
              <textarea
                className="form-control"
                onChange={handleChange}
                value={product.description}
                name="description"
              ></textarea>
               {errors.price && <small className="text-danger">{errors.price}</small>}
            </div>
          </div>

          <div className="row">
            <div className="offset-sm-4 col-sm-4 d-grid">
              <button type="submit" className="btn btn-primary btn-sm me-3">
                Save
              </button>
            </div>
            <div className="col-sm-4 d-grid">
              <button
                onClick={() => props.showList()}
                type="button"
                className="btn btn-secondary me-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
