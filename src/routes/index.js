import { Navigate, Route } from "react-router-dom"
import { routes } from "./routes"
import { Routes } from "react-router-dom"

const AllRoutes = () => {

    const isLoggedIn = true;

    return (
        <Routes>
            {routes.map((route) => {
                if (route?.isPrivate)
                    return (<Route
                               key={route?.path}
                               path={route?.path}
                               element={isLoggedIn ? <route.component /> : <Navigate to="/" />}
                         />)
                else
                    return (<Route
                               key={route?.path}
                               path={route?.path}
                               element={<route.component />}
                    />)
            })}

        </Routes>
    )
}

export { AllRoutes }