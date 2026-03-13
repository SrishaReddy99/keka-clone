import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";

const routes = [
    {
        path : '//',
        component :  Login,
        isPrivate : false
    },
    {
        path : '/home',
        component : Dashboard,
        isPrivate : true
    }
]

export { routes }