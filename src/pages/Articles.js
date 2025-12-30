import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Articles() {
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  axios
    .get("http://localhost:3001/articles")
    .then((res) => {
      console.log("ARTICLES API RESPONSE:", res.data);
      setArticles(res.data);
    })
    .catch((err) => {
      console.error("ARTICLES API ERROR:", err);
    });
}, []);

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto" }}>
      <h2>Articles</h2>

      {articles.length === 0 && <p>No articles found</p>}

      {articles.map((a) => (
        <div key={a.id} style={{ marginBottom: "20px" }}>
          <h3>{a.title}</h3>
          <p>{a.content.substring(0, 120)}...</p>

          <button onClick={() => navigate(`/article/${a.id}`)}>
            Read More
          </button>
        </div>
      ))}
    </div>
  );
}

export default Articles;
