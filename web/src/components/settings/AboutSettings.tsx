import { ExternalLink, HandCoins, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import fdroidBadge from '@/assets/fdroid-badge.png';
import { SettingsEntry } from './SettingsEntry';
import { Button } from '../ui/button';

export const AboutSettings = () => {
  const { t } = useTranslation('settings');

  return (
    <div>
      <SettingsEntry title="FMD Server" description={t('about_text')}></SettingsEntry>

      <SettingsEntry title={t('links')}>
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
      </SettingsEntry>

      <SettingsEntry title={t('donate_title')} description={t('donate_description')}>
        <Button asChild>
          <a href="https://fmd-foss.org/donate" target="_blank" rel="noopener noreferrer">
            <HandCoins />
            {t('donate_title')}
          </a>
        </Button>
      </SettingsEntry>

      <SettingsEntry title="FMD Android" description={t('about_text_android')}>
        <a
          href="https://f-droid.org/packages/de.nulide.findmydevice/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <img src={fdroidBadge} alt="Get it on F-Droid" className="h-16 w-auto" />
        </a>
      </SettingsEntry>
    </div>
  );
};
