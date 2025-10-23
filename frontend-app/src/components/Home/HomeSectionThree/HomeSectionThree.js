import { useTranslation } from 'react-i18next';
import './HomeSectionThree.css';
import PostsSectionThree from './PostsSectionThree/PostsSectionThree';
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function HomeSectionThree(){
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [posts, setPosts] = useState([]);

    useEffect(()=>{
        getPosts();
    },[])

    const getPosts =()=>{
        const data = axios.get('http://127.0.0.1:8000/api/category/3')
        .then((respoese)=>{
            if(respoese.data.status === 200){
                setPosts(respoese.data.posts.slice(0, 3))
            }else{
                console.log(respoese.data.message)
            }
        })
    }

    return(
        <div className="HomeSectionThree" >
            {posts.map((post)=>{
                if(!post || !post.translations){
                    return null;
                }
                const translation = post.translations?.find(t => t.locale === currentLanguage) || post;

                return(
                    <PostsSectionThree post={post} translation={translation} />
                )
            })}

            

        </div>
    )
}