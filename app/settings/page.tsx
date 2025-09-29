import NotesHeader from '@/components/NotesHeader'
import SettingsSidebar from '../../components/SettingsSidebar'
import ColorTheme from '../../components/ColorTheme'
import FontTheme from '../../components/FontTheme'

interface SettingsPageProps {
  searchParams: {
    section?: string
  }
}

export default async function SettingsPage({ searchParams }: SettingsPageProps) {
  const section = searchParams.section || 'color-theme'

  const renderMainContent = () => {
    switch (section) {
      case 'color-theme':
        return <ColorTheme />
      case 'font-theme':
        return <FontTheme />
      default:
        return <ColorTheme />
    }
  }

  return (
    <div className="flex flex-col h-full">
      <NotesHeader title="Settings" />
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex">
          <SettingsSidebar activeSection={section} />
          <div className="flex-1 p-8 bg-white dark:bg-neutral-950">
            {renderMainContent()}
          </div>
        </div>
      </div>
    </div>
  )
}
