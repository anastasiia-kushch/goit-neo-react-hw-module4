import { Field, Form, Formik, ErrorMessage } from 'formik';
import { Toaster } from 'react-hot-toast';
import { warning } from '../ErrorMessage/ErrorMessage';
import css from '../SearchBar/SearchBar.module.css';

export default function SearchBar({ onSearch }) {
  const handleSubmit = (values, actions) => {
    if (values.query === '') {
      warning();
      return;
    }
    onSearch(values.query);
    actions.resetForm();
  };

  return (
    <header>
      <Formik onSubmit={handleSubmit} initialValues={{ query: '' }}>
        <Form className={css.form}>
          <div className={css.container}>
            <Field
              name="query"
              type="text"
              autoComplete="off"
              autoFocus
              placeholder="Search images and photos"
              className={css.input}
            />
            <button type="submit" className={css.button}>
              &#10024; Search &#10024;
            </button>
          </div>
          <ErrorMessage
            type="text"
            name="query"
            component="p"
            className={css.error}
          />
        </Form>
      </Formik>
      <Toaster
        toastOptions={{
          style: {
            padding: '16px',
            fontSize: '20px',
            marginTop: '100px',
          },
        }}
      />
    </header>
  );
}
