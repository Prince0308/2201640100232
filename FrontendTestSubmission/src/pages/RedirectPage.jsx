import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addClick } from "../features/links/linksSlice";

function RedirectPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const links = useSelector((state) => state.links);

  useEffect(() => {
    const link = links.find((l) => l.shortcode === code);
    if (link) {
      const now = new Date();
      if (new Date(link.expiresAt) > now) {
        dispatch(addClick({ shortcode: code, source: document.referrer || "direct", location: "unknown" }));
        window.location.href = link.originalUrl;
      } else {
        alert("This link has expired.");
        navigate("/");
      }
    } else {
      alert("Invalid shortcode.");
      navigate("/");
    }
  }, [code, dispatch, links, navigate]);

  return <div>Redirecting...</div>;
}

export default RedirectPage;
