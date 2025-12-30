import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ArticleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/articles/${id}`)
      .then((res) => {
        setArticle(res.data);
      })
      .catch((err) => {
        console.error("API ERROR:", err);
      });
  }, [id]);

  if (!article) {
    return <h3 style={{ textAlign: "center" }}>Loading...</h3>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto" }}>
      <button onClick={() => navigate("/")}>← Back</button>

      <h2>{article.title}</h2>
      <p style={{ whiteSpace: "pre-line" }}>{article.content}</p>
    </div>
  );
}

export default ArticleDetails;
