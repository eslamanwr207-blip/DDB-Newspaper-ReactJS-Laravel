import MainPost from "./MainPost/MainPost";
import SecondMainPost from "./SecondMainPost/SecondMainPost";
import ThirdMainPost from "./ThirdMainPost/ThirdMainPost";

import './HomeSectionOne.css';
import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function HomeSectionOne(){

    const [posts, setPosts] = useState([]);

    const mainPost = posts[0];
    const second_main_post  = [posts[1], posts[2]];
    const third_main_post = [posts[3], posts[4], posts[5], posts[6], posts[7], posts[8], posts[9], posts[10]];



    useEffect(()=>{
        getPosts();
        console.log(posts[0]);
        
    },[]);

    const getPosts = ()=>{
        const data = axios.get('http://127.0.0.1:8000/api/category/1')
        .then((response)=>{
            if(response.data.status === 200){
                setPosts(response.data.posts)
                             
                
            }
            else{
                console.log(response.data.message)
            }
        })
    }
    return(
        <div className="HomeSectionOne" >
            <MainPost mainPost={mainPost}/>
            <SecondMainPost second_main_post={second_main_post} />
            <ThirdMainPost third_main_post={third_main_post} />

        </div>
    )
}








