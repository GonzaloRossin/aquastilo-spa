import { Outlet } from 'react-router-dom';
import AppBar from '../components/appbar';
import Footer from '../components/footer';

export default function RootLayout() {
  return (
    <div>
        <AppBar />
        <Outlet /> 
        <Footer />
    </div>
  );
}