import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { CitiesProvider } from "./contexts/CitiesContext";
import { AuthProvider } from "./contexts/FakeAuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";

import CityList from "./components/CityList";
import CountryList from "./components/CountryList";
import City from "./components/City";
import Form from "./components/Form";
import SpinnerFullPage from "./components/SpinnerFullPage";

/*
import Homepage from "./pages/Homepage";
import Product from "./pages/Product";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import AppLayout from "./pages/AppLayout";
import PageNotFound from "./pages/PageNotFound";
*/

// Lazy Loading to optimize app
const Homepage = lazy(() => import("./pages/Homepage"));
const Product = lazy(() => import("./pages/Product"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Login = lazy(() => import("./pages/Login"));
const AppLayout = lazy(() => import("./pages/AppLayout"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));

function App() {
  return (
    <AuthProvider>
      <CitiesProvider>
        <BrowserRouter>
          <Suspense fallback={<SpinnerFullPage />}>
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
          </Suspense>
        </BrowserRouter>
      </CitiesProvider>
    </AuthProvider>
  );
}

export default App;

// <Suspense fallback={<SpinnerFullPage />}> Suspense API is loaded inbetween renders for each lazy(). The fallback is the page that will load. This lazy() will split out bundle to multiple chunks as we will load each when needed. This will improve performance.

// On the terminal activate the build feature .i.e. "vite build" you will see how many chunks your app has been divided to, You can still apply lazy loading to any of the chunks you feel are still too big. It doesn't only apply to the <Routes>.

// path="cities/:id" , the id is the name we give the data that shows up there when we console.log in that component we will get {"id": "87654321"}, we named it city then {"city": "87654321"}. Check city for the id, where you use useParams() to get the id from the url

// path="cities/:id" specifies the params and element={<City /> the element that should be rendered when the url matches path="cities/:id". Then create a route so we can move to <City /> and we did it by passing the id to the link in <CityItem />. Finally we grabbed that id with useParams() hook.

// This one way of storing data in the url. You really need path="cities/:id" and <Link className={styles.cityItem} to={`${id}`}> in the <CityItem /> to transfer it to the URL when clicked. Then in the <City /> when rendered you can retrieve the id data from the URL with useParams().

//
