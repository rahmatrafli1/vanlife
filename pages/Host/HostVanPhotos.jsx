import { useOutletContext } from "react-router-dom";

function HostVanPhotos() {
  const { van } = useOutletContext();

  return (
    <img
      src={van.imageUrl}
      alt={`Photo of ${van.name}`}
      className="host-van-detail-image"
    />
  );
}

export default HostVanPhotos;
