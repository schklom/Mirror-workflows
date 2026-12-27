import { apiService } from '@/lib/apiService';
import { useStore } from '@/lib/store';
import { useEffect } from 'react';

async function fetchPushUrl() {
  useStore.setState({ isPushUrlLoading: true });
  try {
    const url = await apiService().getPushUrl();
    useStore.setState({ pushUrl: url });
  } catch {
    useStore.setState({ pushUrl: null });
  } finally {
    useStore.setState({ isPushUrlLoading: false });
  }
}

export function usePushUrl() {
  const { userData, pushUrl, isPushUrlLoading } = useStore();

  useEffect(() => {
    if (!userData) return;

    // Check if already loaded
    const curr = useStore.getState();
    if (curr.pushUrl || curr.isPushUrlLoading) return;

    // If not, load the URL
    void fetchPushUrl();
  }, [userData]);

  return { pushUrl, isPushUrlLoading };
}
