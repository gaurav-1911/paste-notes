import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Calendar, ArrowLeft } from "lucide-react";

import { FormatDate } from "../utile/formatDate";

import "./PasteView.css";

const PasteView = () => {
  const { id } = useParams();
  const pastes = useSelector((state) => state.paste.pastes);
  const paste = pastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <section className="paste-view-container">
        <div className="paste-view-wrapper fade-in">
          <p className="error-message">❌ Paste not found.</p>
          <Link to="/" className="back-button">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    );
  }

  const { title, content, createdAt } = paste;

  return (
    <section className="paste-view-container">
      <div className="paste-view-wrapper fade-in">
        <header className="paste-view-header">
          <h1 className="paste-title">{title || "Untitled"}</h1>
          <div className="paste-date">
            <Calendar size={18} />
            <span>{createdAt ? FormatDate(createdAt) : "Unknown date"}</span>
          </div>
        </header>

        <main className="paste-content">
          <pre>{content || "No content available."}</pre>
        </main>

        <footer className="paste-view-footer">
          <Link to="/" className="back-button">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
        </footer>
      </div>
    </section>
  );
};

export default PasteView;