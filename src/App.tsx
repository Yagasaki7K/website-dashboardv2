import { Routes, Route, BrowserRouter, Navigate } from "react-router-dom";

import DashPage from './pages/dash-page';
import LoginPage from './pages/login-page';
import CampaignDetailsPage from "./pages/campaign-details-page";

const MainRoute = ({ redirectTo }: { redirectTo: string }) => {
    return <Navigate to={redirectTo} />;
};

const PrivateRoute = ({ children, redirectTo }: { children: JSX.Element, redirectTo: string }) => {
    const isAuthenticated = localStorage.getItem('token') !== null;

    return isAuthenticated ? children : <Navigate to={redirectTo} />;
};

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route index element={<PrivateRoute redirectTo="/login"><DashPage></DashPage></PrivateRoute>} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/campaign/:id" element={<CampaignDetailsPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
