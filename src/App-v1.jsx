import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { CitiesProvider } from "./contexts/CitiesContext";
import { AuthProvider } from "./contexts/FakeAuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";

import Product from "./pages/Product";
import Homepage from "./pages/Homepage";
import Pricing from "./pages/Pricing";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./pages/AppLayout";
import Login from "./pages/Login";

import CityList from "./components/CityList";
import CountryList from "./components/CountryList";
import City from "./components/City";
import Form from "./components/Form";

function App() {
  return (
    <AuthProvider>
      <CitiesProvider>
        <BrowserRouter>
          <Routes>
            <Route index element={<Homepage />} />
            <Route path="product" element={<Product />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="login" element={<Login />} />
            <Route
              path="app"
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate replace to="cities" />} />
              <Route path="cities" element={<CityList />} />
              <Route path="cities/:id" element={<City />} />
              <Route path="countries" element={<CountryList />} />
              <Route path="form" element={<Form />} />
            </Route>{" "}
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
      </CitiesProvider>
    </AuthProvider>
  );
}

export default App;

// path="cities/:id" , the id is the name we give the data that shows up there when we console.log in that component we will get {"id": "87654321"}, we named it city then {"city": "87654321"}. Check city for the id, where you use useParams() to get the id from the url

// path="cities/:id" specifies the params and element={<City /> the element that should be rendered when the url matches path="cities/:id". Then create a route so we can move to <City /> and we did it by passing the id to the link in <CityItem />. Finally we grabbed that id with useParams() hook.

// This one way of storing data in the url. You really need path="cities/:id" and <Link className={styles.cityItem} to={`${id}`}> in the <CityItem /> to transfer it to the URL when clicked. Then in the <City /> when rendered you can retrieve the id data from the URL with useParams().

//
