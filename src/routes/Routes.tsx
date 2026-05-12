import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/RootLayout";
import NotFound from "../shared/NotFound";


const router =  createBrowserRouter(
    [
        {
            path:'/',
            element:<RootLayout/>,
            errorElement:<NotFound/>
        }
    ]
    
)

export default router;