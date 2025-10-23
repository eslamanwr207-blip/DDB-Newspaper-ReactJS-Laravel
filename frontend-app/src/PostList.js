import React, { useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

const PostList = () => {
  const { i18n } = useTranslation();
  const [posts, setPosts] = useState([]);
  const currentLanguage = i18n.language;

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/posts")
      .then((response) => {
        if (response.data.status === 200) {
          setPosts(response.data.posts);
        }
      })
      .catch((error) => console.error("Error fetching posts:", error));
  }, []);

  return (
    <div>
      <h2>Posts</h2>
      <select onChange={(e) => i18n.changeLanguage(e.target.value)} value={currentLanguage}>
        <option value="en">English</option>
        <option value="ar">العربية</option>
        <option value="fr">Français</option>
      </select>

      {posts.map((post) => {
        const translation = post.translations.find(t => t.locale === currentLanguage) || post;
        
        return (
          <div key={post.id} className="post">
            <h3>{translation.title}</h3>
            <p>{translation.smalDesc}</p>
            <img src={`https://your-api-url.com/${post.image}`} alt={translation.title} />
          </div>
        );
      })}
    </div>
  );
};

export default PostList;
