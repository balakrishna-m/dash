import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Concepts from '../pages/concepts';
import Dashboard from '../pages/dashboard';
import Employees from '../pages/employees';
import Login from '../pages/login';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';

const AppRouter = () => {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>
                        <Route path="/concepts" element={<Concepts />} />
                        <Route path="/employees" element={<Employees />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
export default AppRouter;
