import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ADMIN_ROUTE, AUTH_ROUTE, USER_ROUTE } from './constant/RouteConstant'
import Home from './Pages/User/Home'
import Login from './Usercomponets/Login'
import Addpainter from './Pages/Admin/painter/Addpainter'
import PrivateRouter from './routers/Privateroute'
import PublicRouter from './routers/Publicroute'
import Carpenter from './Pages/Admin/carpenter/Carpenter'
import Addplumber from './Pages/Admin/plumber/Addplumber'
import UserElectrien from './Pages/User/UserElectrien'
import UserPainter from './Pages/User/UserPainter'
import UserCarpenter from './Pages/User/UserCarpenter'
import UserPlumber from './Pages/User/UserPlumber'
import Electrician from './Pages/Admin/electrician/Electrician'
import Userprofile from './Pages/User/Userprofile'
import WorkAddbyuser from './Pages/Admin/usersideworker/WorkAddbyuser'
import Adminprofile from './Pages/Admin/Adminprofile'
import UserDeals from './Pages/User/UserDeals'
import Deals from './Pages/Admin/dealsandoffer/Deals'
import Support from './Pages/User/Support'
import Singleworker from './Pages/User/Singleworker'


export default function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path={USER_ROUTE.HOME} element={<Home />} />
        <Route element={<PublicRouter />}>
          <Route path={AUTH_ROUTE.LOGIN} element={<Login />} />
          <Route path={USER_ROUTE.CARPENTER} element={<UserCarpenter />} />
          <Route path={USER_ROUTE.ELECTRICIAN} element={<UserElectrien />} />
          <Route path={USER_ROUTE.PAINTER} element={<UserPainter />} />
          <Route path={USER_ROUTE.PLUMBER} element={<UserPlumber />} />
          <Route path={USER_ROUTE.PROFILE} element={<Userprofile />} />
          <Route path={USER_ROUTE.SUPPORT} element={<Support />} />
          <Route path={USER_ROUTE.DEALS} element={<UserDeals />} />
          <Route path={`${USER_ROUTE.SINGLEWORKER}/:type/:id`} element={<Singleworker />} />
        </Route>

        <Route element={<PrivateRouter />}>
          <Route path={ADMIN_ROUTE.PAINTER} element={<Addpainter />} />
          <Route path={ADMIN_ROUTE.ELECTRICIAN} element={<Electrician />} />
          <Route path={ADMIN_ROUTE.CARPENTER} element={<Carpenter />} />
          <Route path={ADMIN_ROUTE.PLUMBER} element={<Addplumber />} />
          <Route path={ADMIN_ROUTE.WORKER} element={< WorkAddbyuser/>} />
          <Route path={ADMIN_ROUTE.PROFILE} element={< Adminprofile/>} />
          <Route path={ADMIN_ROUTE.DEALS} element={<Deals/>} />

        </Route>

      </Routes>
    </>
  )
}