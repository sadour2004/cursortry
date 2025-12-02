'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Settings,
  FileText,
  BarChart3,
  DollarSign,
  Menu,
  X,
  Factory,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMberaTex } from '@/context/MberaTexContext';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Configuration', href: '/configuration', icon: Settings },
  { name: 'Gamme', href: '/gamme', icon: FileText },
  { name: 'Line Balancing', href: '/balancing', icon: BarChart3 },
  { name: 'Costing', href: '/costing', icon: DollarSign },
];

export function Sidebar() {
  const pathname = usePathname();
  const { state, dispatch } = useMberaTex();
  const { sidebarCollapsed } = state;
  
  const toggleSidebar = () => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  };
  
  return (
    <>
      {/* Mobile overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-screen bg-sidebar-bg text-sidebar-foreground z-50 transition-all duration-300 flex flex-col',
          sidebarCollapsed ? 'w-0 lg:w-20' : 'w-64'
        )}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-accent">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <Factory className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">MberaTex</h1>
                <p className="text-xs text-sidebar-foreground/70">MES System</p>
              </div>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className={cn(
              'p-2 rounded-lg hover:bg-sidebar-accent transition-colors',
              sidebarCollapsed && 'mx-auto'
            )}
            aria-label="Toggle sidebar"
          >
            {sidebarCollapsed ? (
              <Menu className="w-5 h-5" />
            ) : (
              <X className="w-5 h-5 lg:hidden" />
            )}
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'hover:bg-sidebar-accent text-sidebar-foreground',
                      sidebarCollapsed && 'justify-center'
                    )}
                    title={sidebarCollapsed ? item.name : undefined}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!sidebarCollapsed && (
                      <span className="font-medium">{item.name}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        
        {/* Footer */}
        {!sidebarCollapsed && (
          <div className="p-4 border-t border-sidebar-accent">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                AD
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Admin User</p>
                <p className="text-xs text-sidebar-foreground/70 truncate">admin@mberatex.com</p>
              </div>
            </div>
          </div>
        )}
      </aside>
      
      {/* Toggle button for desktop (when collapsed) */}
      {sidebarCollapsed && (
        <button
          onClick={toggleSidebar}
          className="hidden lg:block fixed top-4 left-4 z-50 p-2 bg-sidebar-bg text-sidebar-foreground rounded-lg hover:bg-sidebar-accent transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}
    </>
  );
}

