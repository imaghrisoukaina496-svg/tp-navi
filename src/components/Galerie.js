import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';

function Galerie() {
  const images = [image1, image2, image3];

  return (
    <div className="gallery">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Illustration ${index + 1}`}
          className="gallery-image"
        />
      ))}
    </div>
  );
}

export default Galerie;