import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { LoadingScreen } from '../src/components/LoadingScreen';
import { useAuth } from '../src/contexts/AuthContext';

export default function IndexPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.replace('/(app)' as any);
      } else {
        router.replace('/(auth)/login' as any);
      }
    }
  }, [user, isLoading]);

  return <LoadingScreen message="Loading..." />;
} 