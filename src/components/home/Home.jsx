import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToPaste, updateToPaste } from '../../redux/pasteSlice';
import { Copy } from 'lucide-react';
import toast from "react-hot-toast";
import './Home.css';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const pastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const foundPaste = pastes.find(p => p._id === pasteId);
      if (foundPaste) {
        setTitle(foundPaste.title);
        setValue(foundPaste.content);
      }
    }
  }, [pasteId, pastes]);

  const createPaste = () => {
    if (!title.trim() || !value.trim()) {
      toast.error("Title and content are required!");
      return;
    }

    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toString(),
    };

    if (pasteId) {
      dispatch(updateToPaste(paste));
      toast.success("Paste updated!");
    } else {
      dispatch(addToPaste(paste));
      toast.success("Paste created!");
    }

    setTitle('');
    setValue('');
    setSearchParams({});
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="main-container">
      <div className="top-bar">
        <input
          className="title-input"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="paste-btn" onClick={createPaste}>
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>

      <div className="editor-container">
        <div className="editor-header">
          <div className="editor-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <button className="copy-btn" onClick={handleCopy} title="Copy Content">
            <Copy size={18} />
          </button>
        </div>

        <div className="editor-separator" />

        <textarea
          className="editor-box"
          placeholder="Write Your Content Here...."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={11}
        ></textarea>
      </div>
    </div>
  );
};

export default Home;