import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Download, ExternalLink, ImageMinus, MapPinMinus, Shield, Trash2 } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { toast } from 'sonner';
import { apiService } from '@/lib/apiService';
import { exportData } from '@/lib/exportData';
import { useStore, logout, type UnitSystem } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Button } from '@/components/ui/button';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import { LoadingModal } from '@/components/modals/LoadingModal';
import { LanguageNativeSelect } from '../LanguageNativeSelect';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const { userData, units } = useStore();
  const { t } = useTranslation(['settings', 'login', 'common', 'errors']);

  const [showDeleteLocationsConfirm, setShowDeleteLocationsConfirm] = useState(false);
  const [showDeletePicturesConfirm, setShowDeletePicturesConfirm] = useState(false);
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);

  const [showExportLoading, setShowExportLoading] = useState(false);

  const handleExport = async () => {
    void exportData(userData, setShowExportLoading);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('common:settings')}</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="settings" className="w-full">
          <TabsList className="mb-6 w-full">
            <TabsTrigger value="settings" className="flex-1">
              {t('general')}
            </TabsTrigger>

            <TabsTrigger value="about" className="flex-1">
              {t('about')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="settings" className="space-y-6">
            <div>
              <h3 className="text-fmd-green mb-3 font-semibold">{t('theme')}</h3>
              <ThemeToggle />
            </div>

            <div>
              <h3 className="text-fmd-green mb-3 font-semibold">{t('units')}</h3>
              <ToggleGroup
                type="single"
                value={units}
                onValueChange={(value) =>
                  value && useStore.setState({ units: value as UnitSystem })
                }
              >
                <ToggleGroupItem value="metric">{t('units_metric')}</ToggleGroupItem>
                <ToggleGroupItem value="imperial">{t('units_imperial')}</ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div>
              <h3 className="text-fmd-green mb-3 font-semibold">{t('language.title')}</h3>
              <LanguageNativeSelect />
            </div>

            <div>
              <h3 className="text-fmd-green mb-3 font-semibold">{t('account')}</h3>
              <div className="flex flex-wrap gap-3 mb-3">
                <Button variant="secondary" onClick={() => void handleExport()}>
                  <Download className="h-4 w-4" />
                  {t('export_data')}
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="destructive" onClick={() => setShowDeleteLocationsConfirm(true)}>
                  <MapPinMinus className="h-4 w-4" />
                  {t('delete_locations.button')}
                </Button>

                <Button variant="destructive" onClick={() => setShowDeletePicturesConfirm(true)}>
                  <ImageMinus className="h-4 w-4" />
                  {t('delete_pictures.button')}
                </Button>

                <Button variant="destructive" onClick={() => setShowDeleteAccountConfirm(true)}>
                  <Trash2 className="h-4 w-4" />
                  {t('delete_account')}
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent
            value="about"
            className="max-h-96 space-y-4 overflow-y-auto text-gray-900 dark:text-white"
          >
            <div>
              <h3 className="text-fmd-green font-semibold">FMD Server</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('about_text')}</p>
            </div>

            <div>
              <h3 className="text-fmd-green font-semibold">Links</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a
                    href="https://gitlab.com/fmd-foss/fmd-server"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-fmd-green dark:hover:text-fmd-green flex items-center gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t('login:source_code')}
                  </a>
                </li>
                <li>
                  <a
                    href="https://fmd-foss.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-fmd-green dark:hover:text-fmd-green flex items-center gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t('login:project_website')}
                  </a>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="hover:text-fmd-green dark:hover:text-fmd-green flex items-center gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <Shield className="h-4 w-4" />
                    {t('login:privacy_notice')}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-fmd-green font-semibold">FMD Android</h3>
              <a
                href="https://f-droid.org/packages/de.nulide.findmydevice/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block"
              >
                <img src="./fdroid-badge.png" alt="Get it on F-Droid" className="h-16 w-auto" />
              </a>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>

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
              onClose();
            } catch (error) {
              toast.error(error instanceof Error ? error.message : t('errors:delete_failed'));
            }
          })();
        }}
        title={t('delete_account_title')}
        message={t('delete_account_description')}
        confirmText={t('delete_account')}
      />
    </Dialog>
  );
};
