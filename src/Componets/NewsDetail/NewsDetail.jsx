import React from "react";
import { useParams, useLocation } from "react-router-dom";

function NewsDetail() {
  const { category, slug } = useParams();
  const location = useLocation();
  const article = location.state?.article;

  if (!article) {
    return <h1 className="text-center mt-5">No page Found</h1>;
  }

  return (
    <div className="container" style={{marginTop: "8rem"}}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm rounded-lg">
            <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            position: "absolute",
            right: -4,
            top: -2,
          }}
        >
          <span className="badge rounded-pill bg-danger">{article.source}</span>
        </div>
            <img
              src={article.imageUrl}
              alt="News"
              className="card-img-top"
              style={{ height: "200px", objectFit: "cover" }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://static.dw.com/image/73420894_6.jpg";
              }}
            />
            <div className="card-body">
              <h5 className="card-title">{article.title}</h5>
              <p className="card-text">{article.description}</p>

              <p className="card-text">
                <small className="text-muted">
                  by{" "}
                  <strong>{article.author ? article.author : "Unknown"}</strong>{" "}
                  on {new Date(article.date).toUTCString()}
                </small>
              </p>

              <a
                rel="noreferrer"
                href={article.newsUrl}
                target="_blank"
                className="btn btn-sm btn-dark"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsDetail;
