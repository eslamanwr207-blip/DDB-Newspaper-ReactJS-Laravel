import Carousel from 'react-bootstrap/Carousel';
import Image from '../../Screenshot (69).png';

import './Slider.css';

export default function Slider() {
    return(
        <div className='slider' >
        <Carousel>
            <Carousel.Item interval={1000}>
            <img src={Image} text="First slide" />
            <Carousel.Caption>
                <h3>First slide label</h3>
                <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
            </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item interval={500}>
            <img src={Image} text="Second slide" />
            <Carousel.Caption>
                <h3>Second slide label</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
            <img src={Image} text="Third slide" />
            <Carousel.Caption>
                <h3>Third slide label</h3>
                <p>
                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                </p>
            </Carousel.Caption>
            </Carousel.Item>
      </Carousel>
        </div>
    
    )
}



