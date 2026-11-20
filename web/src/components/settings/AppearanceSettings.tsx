import { useTranslation } from 'react-i18next';

import { useStore, type UnitSystem } from '@/lib/store';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { LanguageNativeSelect } from '@/components/LanguageNativeSelect';
import { SettingsEntry } from './SettingsEntry';

export const AppearanceSettings = () => {
  const { units } = useStore();
  const { t } = useTranslation('settings');

  return (
    <div>
      <SettingsEntry title={t('theme')}>
        <ThemeToggle />
      </SettingsEntry>

      <SettingsEntry title={t('units')}>
        <ToggleGroup
          type="single"
          value={units}
          onValueChange={(value) => value && useStore.setState({ units: value as UnitSystem })}
        >
          <ToggleGroupItem value="metric">{t('units_metric')}</ToggleGroupItem>
          <ToggleGroupItem value="imperial">{t('units_imperial')}</ToggleGroupItem>
        </ToggleGroup>
      </SettingsEntry>

      <SettingsEntry title={t('language.title')}>
        <LanguageNativeSelect />
      </SettingsEntry>
    </div>
  );
};
