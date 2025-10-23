import axios from "axios";
import { useEffect, useState } from "react";
import { Nav } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import './Categories.css';



export default function Categories(){

    const [categories, setCategories] = useState([]);

    
        const { i18n } = useTranslation();
    
        const currentLanguage = i18n.language;



    useEffect(()=>{
        getCategories();
    },[]);

    const getCategories = ()=>{
        const data = axios.get('http://127.0.0.1:8000/api/categories')
        .then((response)=>{
            if(response.data.status === 200){
                setCategories(response.data.categories);
                console.log(999999999991);
                console.log(response.data);
                
                console.log(155555555555555555);
                
                
            }else{
                console.log(response.data.message)
            }
        })
    }
    return(
        <div className="Categories">
            {categories.map((category)=>{
                const translation = category.translations.find(t => t.locale === currentLanguage) || category;

                return(
                    <div key={category.id} className="Category" >
                        <Link className="Link" to={'/category/'+ category.id}>{translation.title}</Link>
                    </div>
                )
            })}

            


        </div>
    )
}