import { useEffect, useState } from "react";
import { Link, Outlet, useParams } from "react-router-dom";

function HostVanDetail() {
  const { id } = useParams();
  const [van, setVan] = useState(null);

  useEffect(() => {
    fetch(`/api/host/vans/${id}`)
      .then((res) => res.json())
      .then((data) => setVan(data.vans[0] ?? null));
  }, [id]);

  return (
    <section className="host-van-detail-container">
      <Link to="/host/vans" className="back-button">
        <span aria-hidden="true">&larr;</span>
        <span className="back-button-text">Back to all vans</span>
      </Link>

      {van ? (
        <div className="host-van-detail-layout-container">
          <div className="host-van-detail">
            <img src={van.imageUrl} alt={`Photo of ${van.name}`} />
            <div className="host-van-detail-info-text">
              <i className={`van-type ${van.type}`}>{van.type}</i>
              <h3>{van.name}</h3>
              <h4>${van.price}/day</h4>
            </div>
          </div>
          <Outlet />
        </div>
      ) : (
        <h2>Loading...</h2>
      )}
    </section>
  );
}

export default HostVanDetail;
