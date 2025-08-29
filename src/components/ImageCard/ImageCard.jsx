import css from '../ImageCard/ImageCard.module.css';

export default function ImageCard({ data, onOpen }) {
  return (
    <>
      <img
        className={css.img}
        src={data.urls.small}
        alt={data.description}
        onClick={() => onOpen(data)}
      />
    </>
  );
}
