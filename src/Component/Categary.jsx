import Loader from "./Loader";

function Categary({ categories, loader, setcateName }) {
  return (
    <>
      <div className="col-md-4">
        <div className="fs-4 mb-3 fw-semibold">Product Categary </div>
        <div>
          {loader ? (
            <div>
              <Loader />
            </div>
          ) : (
            categories.map((categary, i) => {
              return (
                <div
                  key={i}
                  onClick={() => setcateName(categary.name)}
                  className="bg-secondary text-white p-2 fs-5 mb-2"
                  style={{ cursor: "pointer" }}
                >
                  {categary.name}
                </div>
              );
            })
          )}

          {/* <div className="bg-secondary text-white p-2 fs-5 mb-2">Bracelet</div>
          <div className="bg-secondary text-white p-2 fs-5 mb-2">Bracelet</div>
          <div className="bg-secondary text-white p-2 fs-5 mb-2">Bracelet</div>
          <div className="bg-secondary text-white p-2 fs-5 mb-2">Bracelet</div>
          <div className="bg-secondary text-white p-2 fs-5 mb-2">Bracelet</div> */}
        </div>
      </div>
    </>
  );
}

export default Categary;
