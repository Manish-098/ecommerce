import axios from "axios";
import "./App.css";
import Categary from "./Component/Categary";
import ProductItem from "./Component/ProductItem";
import { useEffect, useState } from "react";

function App() {
  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState([]);
  const [cateName, setcateName] = useState("");
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    if (cateName != "") {
      setLoader(true);
      axios
        .get(`https://dummyjson.com/products/category/${cateName}`)
        .then((res) => res.data)
        .then((finalres) => {
          setProduct(finalres.products);
          setLoader(false);
        })
        .catch((err) => console.log(err.message));
    }
  }, [cateName]);

  function getCategary() {
    setLoader(true);
    axios
      .get("https://dummyjson.com/products/categories")
      .then((res) => res.data)
      .then((finalres) => {
        setCategories(finalres);
        setLoader(false);
      })
      .catch((err) => console.log(err.message));
  }

  function getProduct() {
    setLoader(true);
    axios
      .get("https://dummyjson.com/products")
      .then((res) => res.data)
      .then((finalres) => {
        setProduct(finalres.products);
        setLoader(false);
      })
      .catch((err) => console.log(err.message));
  }

  useEffect(() => {
    getCategary();
    getProduct();
  }, []);

  return (
    <>
      <div className="container my-5">
        <h1 className="text-center fs-2">Our Products</h1>
        <div className="row ">
          <Categary
            categories={categories}
            loader={loader}
            setcateName={setcateName}
          />

          <ProductItem product={product} loader={loader} />
        </div>
      </div>
    </>
  );
}

export default App;
