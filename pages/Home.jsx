import Layout from "../components/Layout";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Layout>
      <div className="home-hero">
        <h1>You got the travel plans, we got the travel vans.</h1>
        <p>
          Add adventure to your life by joining the #vanlife movement. Rent the
          perfect van to make your perfect road trip.
        </p>
        <Link className="btn btn-orange" to="/vans">
          Find your van
        </Link>
      </div>
    </Layout>
  );
}

export default Home;
