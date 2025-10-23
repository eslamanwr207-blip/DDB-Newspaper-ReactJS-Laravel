import { useTranslation } from 'react-i18next';
import './MainPostInSectionTow.css';
import { Link } from 'react-router-dom';

export default function MainPostInSectionTow({main_post_in_section_tow}){
    const { i18n} = useTranslation();
    const currentLanguage = i18n.language;

    if(!main_post_in_section_tow){
        return null;
    }

    const translation = main_post_in_section_tow.translations?.find(t => t.locale === currentLanguage) || main_post_in_section_tow;


    return(
        <Link to={`/PostDetails/${main_post_in_section_tow.id}`} className="MainPostInSectionTow" >
            <img src={`http://127.0.0.1:8000/${main_post_in_section_tow.image}`} />
            <h2>{translation.title}</h2>
            <p>{translation.description}</p>
            <hr/>
        </Link>
    )
}