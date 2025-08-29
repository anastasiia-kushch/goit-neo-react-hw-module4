import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import ErrorMessage, { tryAgain } from './components/ErrorMessage/ErrorMessage';
import ImageGallery from './components/ImageGallery/ImageGallery';
import Loader from './components/Loader/Loader';
import LoadMoreBtn from './components/LoadMoreBtn/LoadMoreBtn';
import { fetchGallery } from './api/gallery-api';
import ImageModal from './components/ImageModal/ImageModal';
import css from './App.module.css';

function App() {
  const [query, setQuery] = useState('');
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (query === '') {
      return;
    }
    async function getData() {
      try {
        setError(false);
        setLoading(true);
        const fetchedPhotos = await fetchGallery(query, page);
        if (fetchedPhotos.results.length === 0) {
          tryAgain();
          return;
        }
        setImages((prevData) => {
          return [...prevData, ...fetchedPhotos.results];
        });
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getData();
  }, [page, query]);

  const handleSearch = (newQuery) => {
    setError(false);
    setLoading(false);
    setPage(1);
    setImages([]);
    setQuery(newQuery);
  };

  const handleLoadMore = () => {
    setPage(page + 1);
  };

  const openModal = (image) => {
    setSelectedImage(image);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div className={css.container}>
      <SearchBar onSearch={handleSearch} />
      {error && <ErrorMessage />}
      {loading && <Loader />}
      {images.length > 0 && (
        <ImageGallery images={images} openModal={openModal} />
      )}
      {images.length > 0 && !loading && (
        <LoadMoreBtn loadMore={handleLoadMore} />
      )}
      <ImageModal
        isOpen={modalOpen}
        image={selectedImage}
        onCloseClick={closeModal}
      />
    </div>
  );
}

export default App;
