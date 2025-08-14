// components/paste/Paste.jsx

import { Calendar, Copy, Eye, PencilLine, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { removeFromPaste } from "../../redux/pasteSlice.js";
import { FormatDate } from "../../utile/formatDate.js";
import "./Paste.css";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id) => {
    dispatch(removeFromPaste(id));
    toast.success("Deleted successfully");
  };

  const handleCopy = (text) => {
    if (!text) {
      toast.error("Nothing to copy");
      return;
    }

    navigator.clipboard
      .writeText(text)
      .then(() => toast.success("Copied successfully"))
      .catch(() => toast.error("Failed to copy"));
  };

  const handleEdit = () => {
    toast.success("Editing paste...");
  };

  const handleView = () => {
    toast.success("Viewing paste...");
  };

  const filteredPastes = pastes.filter((paste) => {
    const title = paste?.title || "";
    return title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="paste-container">
      <div className="paste-wrapper">
        {/* Search */}
        <div className="paste-search">
          <input
            type="search"
            placeholder="Search paste here..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Paste List */}
        <div className="paste-list">
          <h2>All Pastes</h2>
          <div className="paste-items">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div key={paste?._id} className="paste-card">
                  {/* Paste Content */}
                  <div className="paste-content">
                    <p className="paste-title">{paste?.title || "Untitled"}</p>
                    <p className="paste-text">
                      {paste?.content || "No content"}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="paste-actions">
                    <div className="paste-buttons">
                      {/* Edit */}
                      <Link
                        to={`/?pasteId=${paste?._id}`}
                        className="btn blue"
                        onClick={handleEdit}
                      >
                        <PencilLine size={20} />
                      </Link>

                      {/* Delete */}
                      <button
                        className="btn pink"
                        onClick={() => handleDelete(paste?._id)}
                      >
                        <Trash2 size={20} />
                      </button>

                      {/* View */}
                      <Link
                        to={`/pastes/${paste?._id}`}
                        className="btn orange"
                        onClick={handleView}
                      >
                        <Eye size={20} />
                      </Link>

                      {/* Copy */}
                      <button
                        className="btn green"
                        onClick={() => handleCopy(paste?.content)}
                      >
                        <Copy size={20} />
                      </button>
                    </div>

                    {/* Date */}
                    <div className="paste-date">
                      <Calendar size={20} />
                      <span>
                        {paste?.createdAt
                          ? FormatDate(paste.createdAt)
                          : "No date"}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-data">No Data Found</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;