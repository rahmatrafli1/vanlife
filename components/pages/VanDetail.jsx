import React from "react";
import Layout from "../Layout";
import { useParams } from "react-router-dom";

function VanDetail() {
  const params = useParams();
  console.log(params);

  return (
    <Layout>
      <h1>Van detail page goes here</h1>;
    </Layout>
  );
}

export default VanDetail;
