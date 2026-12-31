import { Info, LucideIcon, Palette, User, X } from 'lucide-react';
import { Link, Navigate, Outlet, useHref, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ReactNode } from 'react';

import { cn } from '@/utils/cn';
import { useStore } from '@/lib/store';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '../ui/sidebar';

import { AboutSettings } from './AboutSettings';
import { AccountSettings } from './AccountSettings';
import { AppearanceSettings } from './AppearanceSettings';
import { Button } from '../ui/button';

export type SettingsSection = {
  path: string;
  title_string_key: string; // separate, to avoid accidentally breaking the string reference
  icon: LucideIcon;
  element: ReactNode;
};

export const settingsSections: SettingsSection[] = [
  { path: 'account', title_string_key: 'account', icon: User, element: <AccountSettings /> },
  {
    path: 'appearance',
    title_string_key: 'appearance',
    icon: Palette,
    element: <AppearanceSettings />,
  },
  { path: 'about', title_string_key: 'about', icon: Info, element: <AboutSettings /> },
];

// Helper to find out which settings section to show, based on the current URL path suffix
const useCurrentSection = (): SettingsSection | undefined => {
  const { pathname } = useLocation();
  const lastSegment = pathname.split('/').filter(Boolean).at(-1);
  return settingsSections.find((it) => it.path === lastSegment);
};

const FmdSidebarItem = ({ section }: { section: SettingsSection }) => {
  const { t } = useTranslation('settings');
  const { isMobile, setOpenMobile } = useSidebar();
  const isActive = useCurrentSection()?.path === section.path;

  return (
    <SidebarMenuItem className={cn(isMobile && 'px-2')}>
      <SidebarMenuButton
        asChild
        size="lg"
        isActive={isActive}
        // Auto-close the navigation drawer
        onClick={() => isMobile && setOpenMobile(false)}
        className="px-2 md:px-4"
      >
        <Link to={section.path}>
          <section.icon /> <span>{t(section.title_string_key)}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};

const FmdSidebar = () => {
  const { t } = useTranslation('common');
  const { isMobile } = useSidebar();
  const iconUrl = useHref('/icon.svg');

  return (
    <Sidebar>
      <SidebarContent className="px-2 md:px-4 py-4">
        <SidebarHeader className={cn('flex-row pb-8', !isMobile ? 'px-0' : 'px-2 md:px-4 pt-4')}>
          {isMobile && <SidebarTrigger />}

          <Link to="/" className="ms-2 flex gap-4">
            <img src={iconUrl} alt="FMD" width="24" height="24" />
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">{t('settings')}</h1>
          </Link>
        </SidebarHeader>

        <SidebarMenu className="gap-1">
          {settingsSections.map((it) => (
            <FmdSidebarItem key={it.path} section={it} />
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
};

const SettingsContent = () => {
  const { t } = useTranslation('settings');
  const { isLoggedIn } = useStore();
  const currentSection = useCurrentSection();

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <SidebarProvider>
      <FmdSidebar />

      <SidebarInset>
        <header className="flex items-center gap-4 px-8 py-6 border-b">
          {/* The "md" breakpoint is the same as shadcn's "isMobile". */}
          <SidebarTrigger className="md:hidden" />

          {currentSection && (
            <h2 className="flex items-center gap-4 text-lg">
              <currentSection.icon />
              <span>{t(currentSection.title_string_key)} </span>
            </h2>
          )}

          <Button asChild variant="ghost" size="icon-lg" className="ms-auto rounded-lg">
            <Link to="/">
              <X />
            </Link>
          </Button>
        </header>

        <main className="px-6 py-6 sm:px-12 sm:py-10 lg:px-18 lg:py-12 transition-[padding] duration-300">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default SettingsContent;
