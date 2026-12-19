import React, { useEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Aos from 'aos';

import Header from 'components/Layouts/Header/Header';
import Footer from 'components/Layouts/Footer/Footer';

import GeminiAssistant from 'components/features/GeminiAssistant/GeminiAssistant';

import LoadingCircle from 'components/features/LoadingCircle/LoadingCircle';

function App() {
   const { pathname } = useLocation();
   const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
   const isAuthPage = normalizedPath === '/login' || normalizedPath === '/signup';

   useEffect( () => { Aos.init() }, [] );
   
   return (
      <div className = "wrapper">
         <Header />
         <Suspense fallback = { <LoadingCircle /> }>
            <Outlet />
         </Suspense>
         <Footer />
         { !isAuthPage && <GeminiAssistant /> }
      </div>
   )
}

export default App;

