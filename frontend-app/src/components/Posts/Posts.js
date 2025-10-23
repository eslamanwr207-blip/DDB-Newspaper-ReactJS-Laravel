import Post from './Post/Post';
import { Container } from 'react-bootstrap';
import './Posts.css';
import { use, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function Posts(){

    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;
    const {id} = useParams();

    const [posts, setPosts] = useState([]);

    useEffect(()=>{
        getPosts();
    },[id])



    const getPosts = async ()=>{
        const data = await axios.get('http://127.0.0.1:8000/api/category/'+id)
        .then((response)=>{
            setPosts(response.data.posts)

        }).catch((error)=>{
            console.log(error)
        })
    }
    
    return(
        <div className='Posts' >
            {posts.map((post)=>{
                if(!post || !post.translations){
                    return null;
                }
                const translation = post.translations?.find(t => t.locale === currentLanguage) || post;
                return(
                    <Post  post={post} translation={translation} />
                )
            })}
            
           
            
        </div>
    )
}