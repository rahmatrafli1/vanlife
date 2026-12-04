import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { Link, useParams } from "react-router-dom";

function VanDetail() {
  const params = useParams();
  const [van, setVan] = useState(null);

  useEffect(() => {
    fetch(`/api/vans/${params.id}`)
      .then((res) => res.json())
      .then((data) => setVan(data.vans));
  }, [params.id]);

  return (
    <Layout>
      <div className="van-detail-container">
        <Link to="/vans" className="back-button">
          <span aria-hidden="true">&larr;</span>
          <span className="back-button-text">Back to all vans</span>
        </Link>

        {van ? (
          <div className="van-detail">
            <img src={van.imageUrl} alt={`Image of ${van.name}`} />
            <i className={`van-type ${van.type} selected`}>{van.type}</i>
            <h2>{van.name}</h2>
            <p className="van-price">
              <span>${van.price}</span>/day
            </p>
            <p>{van.description}</p>
            <button className="btn btn-orange link-button">
              Rent this van
            </button>
          </div>
        ) : (
          <h2>Loading...</h2>
        )}
      </div>
    </Layout>
  );
}

export default VanDetail;
