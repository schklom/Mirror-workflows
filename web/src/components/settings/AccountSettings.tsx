import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, ImageMinus, MapPinMinus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import { LoadingModal } from '@/components/modals/LoadingModal';
import { usePushUrl } from '@/hooks/usePushUrl';
import { apiService } from '@/lib/apiService';
import { exportData } from '@/lib/exportData';
import { useStore, logout } from '@/lib/store';

import { SettingsEntry } from './SettingsEntry';
import { SettingsAccountCard } from './SettingsAccountCard';

export const AccountSettings = () => {
  const { userData } = useStore();
  const { pushUrl } = usePushUrl();
  const { t } = useTranslation(['settings', 'account_info', 'errors']);

  const [showDeleteLocationsConfirm, setShowDeleteLocationsConfirm] = useState(false);
  const [showDeletePicturesConfirm, setShowDeletePicturesConfirm] = useState(false);
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);
  const [showExportLoading, setShowExportLoading] = useState(false);

  const handleExport = async () => {
    void exportData(userData, setShowExportLoading);
  };

  return (
    <div>
      <SettingsEntry title={t('account_info:title')} description={t('account_info:description')}>
        <div className="grid w-full max-w-5xl grid-cols-1 sm:grid-cols-2 gap-4">
          <SettingsAccountCard
            title={t('account_info:username')}
            description={t('account_info:username_description')}
          >
            <div className="text-sm break-all">{userData?.fmdId}</div>
          </SettingsAccountCard>

          <SettingsAccountCard
            title={t('account_info:password')}
            description={t('account_info:password_description')}
          ></SettingsAccountCard>

          <SettingsAccountCard
            title={t('account_info:push_url')}
            description={t('account_info:push_url_description')}
          >
            <div className="text-sm break-all">{pushUrl}</div>
          </SettingsAccountCard>

          <SettingsAccountCard
            title={t('account_info:key_fingerprint')}
            description={t('account_info:key_fingerprint_description')}
          >
            <div className="text-sm break-all">{userData?.fingerprint ?? '??'}</div>
          </SettingsAccountCard>
        </div>
      </SettingsEntry>

      <SettingsEntry
        title={t('data_management_title')}
        description={t('data_management_description')}
      >
        <div className="flex flex-wrap gap-4">
          <Button variant="secondary" onClick={() => void handleExport()}>
            <Download className="h-4 w-4" />
            {t('export_data')}
          </Button>

          <Button variant="destructive" onClick={() => setShowDeleteLocationsConfirm(true)}>
            <MapPinMinus className="h-4 w-4" />
            {t('delete_locations.button')}
          </Button>

          <Button variant="destructive" onClick={() => setShowDeletePicturesConfirm(true)}>
            <ImageMinus className="h-4 w-4" />
            {t('delete_pictures.button')}
          </Button>
        </div>
      </SettingsEntry>

      <SettingsEntry title={t('delete_account')} description={t('delete_account_description')}>
        <Button variant="destructive" onClick={() => setShowDeleteAccountConfirm(true)}>
          <Trash2 className="h-4 w-4" />
          {t('delete_account')}
        </Button>
      </SettingsEntry>

      <LoadingModal isOpen={showExportLoading} message={t('export_data_loading_message')} />

      <ConfirmModal
        isOpen={showDeleteLocationsConfirm}
        onCancel={() => setShowDeleteLocationsConfirm(false)}
        onConfirm={() => {
          void (async () => {
            if (!userData) return;

            try {
              await apiService().deleteAllLocations();
              useStore.setState({ locations: [], currentLocationIndex: 0 });

              setShowDeleteLocationsConfirm(false);
              toast.info(t('delete_locations.success'));
            } catch (error) {
              toast.error(error instanceof Error ? error.message : t('errors:delete_failed'));
            }
          })();
        }}
        title={t('delete_locations.title')}
        message={t('delete_locations.description')}
        confirmText={t('delete_locations.button')}
      />

      <ConfirmModal
        isOpen={showDeletePicturesConfirm}
        onCancel={() => setShowDeletePicturesConfirm(false)}
        onConfirm={() => {
          void (async () => {
            if (!userData) return;

            try {
              await apiService().deleteAllPictures();
              useStore.setState({ pictures: [] });

              setShowDeletePicturesConfirm(false);
              toast.info(t('delete_pictures.success'));
            } catch (error) {
              toast.error(error instanceof Error ? error.message : t('errors:delete_failed'));
            }
          })();
        }}
        title={t('delete_pictures.title')}
        message={t('delete_pictures.description')}
        confirmText={t('delete_pictures.button')}
      />

      <ConfirmModal
        isOpen={showDeleteAccountConfirm}
        onCancel={() => setShowDeleteAccountConfirm(false)}
        onConfirm={() => {
          void (async () => {
            if (!userData) return;

            try {
              await apiService().deleteAccount();
              await logout();
              setShowDeleteAccountConfirm(false);
            } catch (error) {
              toast.error(error instanceof Error ? error.message : t('errors:delete_failed'));
            }
          })();
        }}
        title={t('delete_account_title')}
        message={t('delete_account_description')}
        confirmText={t('delete_account')}
      />
    </div>
  );
};
