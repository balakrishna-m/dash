import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Dashboard from '../pages/dashboard';
import Employees from '../pages/employees';
import Login from '../pages/login';
import ProtectedRoute from './ProtectedRoute';

const AppRouter = () => {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/employees" element={<Employees />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
export default AppRouter;
