"use client"

import Link from 'next/link'
import { signOut } from '@/auth/actions'
import rightArrow from '../app/assets/images/icon-chevron-right.svg'
import Image from 'next/image'

interface SettingsSidebarProps {
  activeSection: string
}

export default function SettingsSidebar({ activeSection }: SettingsSidebarProps) {
  const handleLogout = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const menuItems = [
    {
      id: 'color-theme',
      label: 'Color Theme',
      href: '/settings?section=color-theme'
    },
    {
      id: 'font-theme',
      label: 'Font Theme',
      href: '/settings?section=font-theme'
    }
  ]

  return (
    <div className="w-64 bg-white dark:bg-neutral-950 border-r border-neutral-200 dark:border-neutral-700 p-6">
      <div className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`
              flex gap-2 items-center p-2 text-preset-4 text-neutral-700 dark:text-neutral-200 rounded-[.5rem] hover:text-neutral-950 hover:bg-neutral-100 dark:hover:bg-neutral-800 dark:hover:text-white focus:outline-neutral-950 dark:focus:outline-neutral-300 group transition-colors
              ${activeSection === item.id
                ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-950 dark:text-white'
                : ''
              }
            `}
          >

            {item.id === 'color-theme' ? (
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" className='stroke-current group-hover:stroke-blue-500 transition-colors'>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12.055 3v1.372m0 15.256V21m9-9h-1.372M4.427 12H3.055m15.364-6.364-.97.97M6.66 17.394l-.97.97m12.728 0-.97-.97M6.66 6.606l-.97-.97"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12.055 7.805a4.195 4.195 0 1 1 0 8.39 4.195 4.195 0 0 1 0-8.39Z" clipRule="evenodd"/>
           </svg>
            ) : (
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" className='fill-current group-hover:fill-blue-500 transition-colors'>
              <path fillRule="evenodd" d="M20.999 10.979H14.63a1 1 0 0 0-1 1v1.13a1 1 0 1 0 2 0v-.13h1.154v4.409h-.39a1 1 0 1 0 0 2h2.84a1 1 0 1 0 0-2h-.45v-4.41h1.214v.13a1 1 0 1 0 2 0v-1.13a1 1 0 0 0-1-1Z" clipRule="evenodd"/>
              <path fillRule="evenodd" d="M12.185 17.388H10.29V6.61h4.415v1.25a1 1 0 0 0 2 0V5.61a1 1 0 0 0-1-1H2.999a1 1 0 0 0-1 1v2.25a1 1 0 0 0 2 0V6.61H8.29v10.78H6.517a1 1 0 1 0 0 2h5.668a1 1 0 1 0 0-2Z" clipRule="evenodd"/>
           </svg>
            )}

            <span className='flex-1'>{item.label}</span>
            
            <Image src={rightArrow} alt='right arrow icon' className={`${activeSection === item.id ? 'block' : 'hidden'} group-hover:block dark:invert`}/>
          </Link>
        ))}
        
        {/* Logout Button */}
        <div className=''>
        
          <button
            onClick={handleLogout}
            className="border-t border-neutral-200 dark:border-neutral-600 flex gap-2 items-center w-full px-2 py-4 text-preset-4 text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white cursor-pointer focus:outline-neutral-950 dark:focus:outline-neutral-300 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" className='stroke-current group-hover:stroke-blue-500 transition-colors'>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 11.998H8.945m12.055 0-2.932-2.934M21 11.998l-2.932 2.936M14.556 8.266V7.251c0-1.56-1.121-2.891-2.651-3.15L6.702 3.046C4.765 2.718 3 4.219 3 6.195v11.61c0 1.976 1.765 3.477 3.702 3.15l5.203-1.057a3.188 3.188 0 0 0 2.65-3.149v-1.014"/>
            </svg>
            Logout
          </button>
        </div>
        
      </div>
    </div>
  )
}
