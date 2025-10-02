import { BrowserRouter } from 'react-router-dom';
import AppRouter from './components/AppRouter';
import NavBar from './components/NavBar';
import { observer } from 'mobx-react-lite';
import { useState } from 'react';
import { Context } from '.';
import { useContext } from 'react';
import { useEffect } from 'react';
import { check } from './http/userAPI';
import { Spinner } from 'react-bootstrap';

function App() {
  const { user } = useContext(Context);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    check().then((data) => {
      user.setUser(data);
      user.setIsAuth(true);
    }).finally(() => setLoading(false));
  }, [user]);

  if (loading) {
    return (
      <div className='d-flex align-items-center justify-content-center vh-100'>
        <Spinner animation="grow" />
      </div>

    )
  }

  return (
    <BrowserRouter>
      <NavBar />
      <AppRouter />
    </BrowserRouter>
  );
}

export default observer(App);
