import { Link } from 'react-router-dom';
import './PostsSectionThree.css';

export default function PostsSectionThree({post, translation}){
    return(
        <Link to={`/PostDetails/${post.id}`}  className="PostsSectionThree" >
            <img src={`http://127.0.0.1:8000/${post.image}`} />
            <h2>{translation.title}</h2>
            <p>{translation.description}</p>
        </Link>
    )
}