import './style/nullstyle.css';
import './style/typography.css';
import './style/globals.css';
import Footer from '&/Footer/Footer';
import LoginModal from '&/Modals/LoginModal';
import SignUpModal from '&/Modals/SignUpModal';
import { Toaster } from 'react-hot-toast';
import NavbarWrapper from '&/Navbar/NavbarWrapper';

export const metadata = {
  title: 'Lenny Ecommerce',
};

export const revalidate = 1;

export default async function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Toaster />
        <LoginModal />
        <SignUpModal />
        <NavbarWrapper />
        {children}
        <Footer />
      </body>
    </html>
  );
}
