import { useTranslation } from 'react-i18next';
import './MainPost.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function MainPost({ mainPost }) {
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;



    if (!mainPost) {
        return null;
    }

    const translation = mainPost.translations?.find(t => t.locale === currentLanguage) || mainPost;

    return (
        <Link to={`/PostDetails/${mainPost.id}`} className="main-post">
            <h2>{translation.title}</h2>
            <img src={`http://127.0.0.1:8000/${mainPost.image}`} alt="صورة المقال" />
            <p>{translation.description}</p>
        </Link>
    );
}
