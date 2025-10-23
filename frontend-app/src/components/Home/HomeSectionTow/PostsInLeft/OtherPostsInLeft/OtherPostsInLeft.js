import { Link } from 'react-router-dom';
import './OtherPostsInLeft.css';

export default function OtherPostsInLeft({key, post, translation}){
    return(
        <Link to={`/PostDetails/${post.id}`} key={key} className="OtherPostsInLeft" >
            <img className=".OtherPostsInLeft_img" src={`http://127.0.0.1:8000/${post.image}`} />
            <h2>{translation.title}</h2>
        </Link>
    )
}