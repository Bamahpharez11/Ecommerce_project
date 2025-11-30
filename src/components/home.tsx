import { useAuth } from '@/contexts/AuthContext';
import LandingPage from './LandingPage';
import FarmerDashboard from './farmer/FarmerDashboard';
import BuyerDashboard from './buyer/BuyerDashboard';

function Home() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LandingPage />;
  }

  if (user?.role === 'farmer') {
    return <FarmerDashboard />;
  }

  if (user?.role === 'buyer') {
    return <BuyerDashboard />;
  }

  return <LandingPage />;
}

export default Home;
