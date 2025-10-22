import { Outlet } from 'react-router-dom';
import UserNavbar from '@/components/NavbarUserPages/navbar';
import Footer from '@/components/Footer/footer';
import { Suspense } from 'react';
import Loader from '@/components/LazyLoader/LazyLoader';

// for auth pages
function UserIndex() {


  return (
    <div>
      <UserNavbar />
      <div className="row">
        <Outlet />
      </div>
      {location.pathname !== '/user/update-profile' &&
        <Suspense fallback={<Loader />}>
          <Footer />
        </Suspense>
      }
    </div>
  );
}

export default UserIndex;
