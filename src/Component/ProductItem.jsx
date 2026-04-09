import Loader from "./Loader";

function ProductItem({ product, loader }) {
  return (
    <>
      <div className="col-md-8 ">
        <div className="container mt-5  ">
          <div className="row">
            {loader ? (
              <div>
                <Loader />
              </div>
            ) : (
              product.map((productItem, i) => {
                return (
                  <div className="col-md-4 my-1" key={i}>
                    <img
                      src={productItem.thumbnail}
                      alt="product Image"
                      width="100%"
                      height="220px"
                    />
                    <div className="d-flex flex-column justify-content-between align-items-center gap-1 ">
                      <h5 className="w-100 text-center">{productItem.title}</h5>
                      <p className="w-100 fw-bold fs-5 text-center">
                        Price: {productItem.price}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductItem;
