import { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

interface SettingsAccountCardProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export const SettingsAccountCard = ({ title, description, children }: SettingsAccountCardProps) => {
  return (
    <Card className="gap-0 py-4">
      <CardHeader className="px-4 pb-4">
        <CardTitle>{title}</CardTitle>
        {description && (
          <CardDescription className="dark:text-gray-400">{description}</CardDescription>
        )}
      </CardHeader>

      {children && <CardContent className="px-4">{children}</CardContent>}
    </Card>
  );
};
