import ImageCard from "../ImageCard/ImageCard";
import css from './ImageGallery.module.css'

export default function ImageGallery({ images, openModal }) {
  return (
    <ul className={css.container}>
      {images.map((img) => (
        <li key={img.id}>
          <ImageCard data={img} onOpen={openModal} />
        </li>
      ))}
    </ul>
  );
}
