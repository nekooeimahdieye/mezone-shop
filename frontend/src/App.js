// import data from './data';
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import {LinkContainer} from 'react-router-bootstrap';
import CartScreen from './screens/CartScreen';
import SigninScreen from './screens/SigninScreen';
import SignupScreen from './screens/SignupScreen';


function App() {
  return (
    <BrowserRouter>
    <div className='d-flex flex-column site-container'>
      <header >
        <Navbar bg="dark" variant="dark">
          <Container>
            <LinkContainer to="/">
            <Navbar.Brand>MEZONE</Navbar.Brand>
            </LinkContainer>
          </Container>
        </Navbar>
      </header>
      <main>
        <Container className="mt-3">
        <Routes>
          <Route path='/product/:slug' element={<ProductScreen/>} />
          <Route path="/cart" element={<CartScreen />} />
         <Route path="/" element={<HomeScreen />} />
          <Route path="/signin" element={<SigninScreen />} />
          <Route path="/signup" element={<SignupScreen />} />

        </Routes>
        </Container>
        </main>
        <footer>
          <div className='text-center'>حقوق سایت محفوظ است</div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
