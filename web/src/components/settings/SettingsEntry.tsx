import { ReactNode } from 'react';

interface SettingsEntryProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export const SettingsEntry = ({ title, description, children }: SettingsEntryProps) => {
  return (
    <div className="pb-16 transition-[padding] duration-300">
      <div className="pb-4">
        <h3 className="text-fmd-green font-semibold text-md">{title}</h3>
        {description && (
          <p className="pt-1 text-sm text-gray-600 dark:text-gray-400">{description}</p>
        )}
      </div>

      {children && children}
    </div>
  );
};
