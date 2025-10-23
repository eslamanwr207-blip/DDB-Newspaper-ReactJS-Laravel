import PostsInLeft from "./PostsInLeft/PostsInLeft";

import './HomeSectionTow.css';
import MainPostInSectionTow from "./MainPostInSectionTow/MainPostInSectionTow";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { useEffect, useState } from "react";

export default function HomeSectionTow(){

    const [posts, setPosts] = useState([]);

    const main_post_in_section_tow = posts[0];
    const posts_in_left = posts.slice(1, 5);
    const posts_in_right = posts.slice(5, 9);

    useEffect(()=>{
        getPosts();
        console.log(posts);
        
    },[])

    const getPosts =()=>{
        const data = axios.get('http://127.0.0.1:8000/api/category/2')
        .then((response)=>{
            if(response.data.status === 200){
                setPosts(response.data.posts)
                console.log(1);
                
                console.log(response.data.posts);
                console.log(1);
                
                
            }else{
                console.log(response.data.message)
            }
        })
    }
    return(
        <div className="HomeSectionTow" >
            <PostsInLeft posts_in_left={posts_in_left} />
            <MainPostInSectionTow main_post_in_section_tow={main_post_in_section_tow}  />
            <PostsInLeft posts_in_left={posts_in_right} />

        </div>
    )
}