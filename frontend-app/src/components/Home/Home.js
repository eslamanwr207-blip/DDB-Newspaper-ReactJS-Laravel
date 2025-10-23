import MinCategories from "./MinCategories/MinCategories";
import Slider from "./Slider/Slider";
import './Home.css';
import SecondMainPost from "./HomeSectionOne/SecondMainPost/SecondMainPost";
import ThirdMainPost from "./HomeSectionOne/ThirdMainPost/ThirdMainPost";
import HomeSectionTow from "./HomeSectionTow/HomeSectionTow";
import HomeSectionOne from "./HomeSectionOne/HomeSectionOne";
import HomeSectionThree from "./HomeSectionThree/HomeSectionThree";

export default function Home(){
    return(
        <div className="home" >
            <HomeSectionOne/>
            <br/>
            <br/>
            <br/>
            <hr/>
            <HomeSectionTow/>

            <br/>
            <br/>
            <HomeSectionThree/>


        </div>
    )
}