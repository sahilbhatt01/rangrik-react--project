
import Main from './main.js'
import MainLayout from './layout/mainLayout';
import ContactForm from './pages/contactForm'
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import ShopLayout from './layout/shopLayout.js'






const App = () => {
  return (
    <div className="App">
      <div>

        <BrowserRouter>
          <Routes >
            <Route path='/' element={<MainLayout />}>
              <Route index element={<Main />} />
              <Route path="/contact" element={<ContactForm />} />
            </Route>
            <Route path='/shop' element={<ShopLayout />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
