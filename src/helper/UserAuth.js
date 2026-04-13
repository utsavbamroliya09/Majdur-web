// import { collection, getDoc } from "firebase/firestore"
// import { db } from "../firebase"
// import { USER_ROLE } from "../constant/RouteConstant"
// import { Outlet, useNavigate } from "react-router-dom"
// import { AddProduct } from "../redux/slices/Productslice"
// import Home from "../Pages/User/Home"

import { doc, getDoc } from "firebase/firestore"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { db } from "../firebase"
import { AUTH_ROUTE, USER_ROLE, USER_ROUTE } from "../constant/RouteConstant"

// export const isLogin =  async ()=>{
//     navigate = useNavigate()
//     try{
//         const getUserdata = await getDoc(collection(db,"loginuser"))

//         getUserdata.forEach((user)=>{
//             if(user.role === USER_ROLE.ADMIN) {
//                     navigate(<AddProduct/>)
//             }
//             else{
//                 navigate(<Home/>)
//             }
//             <Outlet/>
//         })

//     }catch(error){
//         console.log(error);

//     }
// }

const CheckUser = ({ userId }) => {
    const navigate = useNavigate()

    useEffect(() => {
        const getuser = async () => {
            const userRef = doc(db, "loginuser", userId)
            const userSnap = await getDoc(userRef)

            if (!userSnap.exists()) {
                navigate(AUTH_ROUTE.LOGIN)
                const user = userSnap.data()

                if (user.role === USER_ROLE.ADMIN) {
                    navigate(USER_ROUTE.PRODUCT)
                } else {
                    navigate(USER_ROUTE.HOME)
                }
            }
        }
        getuser()
    }, [userId, navigate])

    return null;


}

export default CheckUser;