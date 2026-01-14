import React, { use } from 'react'
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Loading from '../pages/Loading';

export default function PrivateRoute({children}) {
    const {user, loading} = use(AuthContext); // c-5 for rtlp
    //console.log(user);
    const  location = useLocation();
    //console.log(location);
    //if -> user exist, return children;

     if(loading){ //c-8 for rtlp;
        return <Loading></Loading>
     }
    if(user && user?.email){
        return children;
    }
  return <Navigate state={location.pathname} to="/auth/login"></Navigate>;
  //navigate --> login
}
