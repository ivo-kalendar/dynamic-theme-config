import { Routes, Route } from "react-router";

import MainLayout from "~/outlets/MainLayout";
import DevelopmentRoute from "~/routes/development";
import DashboardRoute from "~/routes/dashboard";
import UserSelectRoute from "~/routes/userSelect";
import ThemesRoute from "~/routes/themes";
import NotFoundRoute from "~/routes/404";

export default function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/development" element={<DevelopmentRoute />} />
                
                <Route index element={<DashboardRoute />} />
                <Route path="/user-select" element={<UserSelectRoute />} />
                <Route path="/theme-config" element={<ThemesRoute />} />

                <Route path="*" element={<NotFoundRoute />} />
            </Route>
        </Routes>
    );
}