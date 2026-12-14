import React from "react";
import { Link } from "react-router-dom";

export default function Card({
  id,
  title,
  excerpt,
  category,
  author,
  image,
  date,
  readTime,
  view = "list",
}) {
  // ===== شكل Grid: =====
  if (view === "grid") {
    return (
      <Link to={`/blog/${id}`} className="text-decoration-none text-white d-block h-100">
        <div className="card h-100 bg-dark text-white border-secondary rounded-4 overflow-hidden">
          <div className="position-relative">
            <img
              src={image}
              alt={title}
              className="w-100 object-fit-cover"
              style={{ height: 220 }}
            />
            <span className="badge bg-dark position-absolute top-0 end-0 m-3">
              {category}
            </span>
          </div>
          <div className="card-body d-flex flex-column">
            <small className="text-white-50 mb-2">
              {readTime} • {date}
            </small>
            <h5 className="card-title">{title}</h5>
            <p className="card-text text-white-50">{excerpt}</p>
            <div className="d-flex align-items-center gap-2 mt-auto">
              <img
                src={author.avatar}
                alt={author.name}
                width="32"
                height="32"
                className="rounded-circle"
              />
              <small>{author.name}</small>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // ===== شكل List =====
  return (
    <Link to={`/blog/${id}`} className="text-decoration-none text-white d-block">
      <div className="card bg-dark text-white border-secondary rounded-4 overflow-hidden">
        <div className="row align-items-stretch g-0">
          <div className="col-md-6">
            <img
              src={image}
              className="object-fit-cover w-100 h-100"
              style={{ minHeight: 220 }}
              alt={title}
            />
          </div>
          <div className="card-body col-md-6 d-flex flex-column justify-content-between p-4">
            <div>
              <span className="badge bg-warning text-dark mb-2">{category}</span>
              <h4 className="card-title">{title}</h4>
              <p className="card-text text-white-50">{excerpt}</p>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <img
                  className="rounded-circle"
                  src={author.avatar}
                  alt={author.name}
                  width="35"
                  height="35"
                />
                <div>
                  <span>{author.name}</span>
                  <small className="text-white-50 ms-2">{author.role}</small>
                </div>
              </div>
              <span className="text-warning">اقرأ المقال</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}