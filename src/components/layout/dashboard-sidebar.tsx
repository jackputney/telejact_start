'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { GlassCard } from '@/components/ui/card'
import { 
  LayoutDashboard, 
  Calculator, 
  TrendingUp, 
  Dumbbell, 
  Brain,
  Target,
  BarChart3
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Calculators',
    href: '/dashboard/calculators',
    icon: Calculator,
    children: [
      { name: '1RM Calculator', href: '/dashboard/calculators/one-rep-max', icon: Target },
      { name: 'Macro Calculator', href: '/dashboard/calculators/calories', icon: Target },
    ]
  },
  {
    name: 'Workout Logger',
    href: '/dashboard/workouts',
    icon: Dumbbell,
  },
  {
    name: 'Progress',
    href: '/dashboard/progress',
    icon: TrendingUp,
  },
  {
    name: 'AI Coach',
    href: '/dashboard/ai-coach',
    icon: Brain,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:pt-20">
      <div className="flex flex-col flex-grow pt-5 overflow-y-auto">
        <div className="flex flex-col flex-grow px-4">
          <nav className="flex-1 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              
              return (
                <div key={item.name}>
                  <Link href={item.href}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        'group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200',
                        isActive 
                          ? 'bg-blue-600/20 text-blue-400 border border-blue-400/30' 
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'mr-3 h-5 w-5 transition-colors',
                          isActive ? 'text-blue-400' : 'text-gray-400 group-hover:text-gray-300'
                        )}
                      />
                      {item.name}
                    </motion.div>
                  </Link>
                  
                  {item.children && (
                    <div className="mt-2 ml-8 space-y-1">
                      {item.children.map((child) => {
                        const isChildActive = pathname === child.href
                        
                        return (
                          <Link key={child.name} href={child.href}>
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className={cn(
                                'group flex items-center px-3 py-2 text-sm rounded-md transition-all duration-200',
                                isChildActive 
                                  ? 'text-blue-400 bg-blue-600/10' 
                                  : 'text-gray-400 hover:text-gray-300 hover:bg-white/5'
                              )}
                            >
                              <child.icon className="mr-2 h-4 w-4" />
                              {child.name}
                            </motion.div>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}
