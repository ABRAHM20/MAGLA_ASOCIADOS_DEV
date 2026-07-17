import React, { useState } from 'react';
import { TabType } from '../types';
import { Shield, Menu, X, Lock } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Screen 1 (la-firma) uses a white header. Other screens (inicio, servicios, sedes, etc.) use a dark header.
  const isLightHeader = activeTab === 'la-firma';

  const menuItems: { id: TabType; label: string }[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'la-firma', label: 'La firma' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'sedes', label: 'Sedes' },
    { id: 'talento', label: 'Talento' },
    { id: 'blog', label: 'Blog' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isLightHeader
          ? 'bg-white border-gray-100 text-brand-primary shadow-sm'
          : 'bg-brand-primary border-brand-primary-light text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => {
              setActiveTab('inicio');
              setIsOpen(false);
            }}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <Shield
              className={`w-8 h-8 transition-transform duration-300 group-hover:scale-110 ${
                isLightHeader ? 'text-brand-primary' : 'text-brand-accent'
              }`}
            />
            <div>
              <span
                className={`block font-display text-lg sm:text-xl font-bold tracking-widest leading-none ${
                  isLightHeader ? 'text-brand-primary' : 'text-brand-accent'
                }`}
              >
                MAGLA &
              </span>
              <span
                className={`block font-display text-lg sm:text-xl font-bold tracking-widest leading-none ${
                  isLightHeader ? 'text-gray-800' : 'text-white'
                }`}
              >
                ASOCIADOS
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-200 py-2 cursor-pointer focus:outline-none ${
                    isActive
                      ? isLightHeader
                        ? 'text-brand-primary border-b-2 border-brand-accent font-bold'
                        : 'text-brand-accent border-b-2 border-brand-accent font-bold'
                      : isLightHeader
                      ? 'text-gray-600 hover:text-brand-primary'
                      : 'text-gray-300 hover:text-brand-accent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => setActiveTab('contacto')}
              className={`flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest px-6 py-3 border transition-all duration-300 cursor-pointer ${
                isLightHeader
                  ? 'bg-[#e5c276] hover:bg-[#d6b469] border-[#e5c276] text-brand-primary shadow-sm'
                  : 'bg-transparent hover:bg-brand-accent hover:text-brand-primary border-brand-accent text-brand-accent'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Contáctanos</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded focus:outline-none cursor-pointer ${
                isLightHeader ? 'text-brand-primary hover:bg-gray-100' : 'text-white hover:bg-brand-primary-light'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          className={`md:hidden border-t animate-in fade-in slide-in-from-top-4 duration-200 ${
            isLightHeader ? 'bg-white border-gray-100' : 'bg-brand-primary border-brand-primary-light'
          }`}
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? isLightHeader
                        ? 'bg-gray-100 text-brand-primary font-bold border-l-4 border-brand-accent'
                        : 'bg-brand-primary-light text-brand-accent font-bold border-l-4 border-brand-accent'
                      : isLightHeader
                      ? 'text-gray-600 hover:bg-gray-50 hover:text-brand-primary'
                      : 'text-gray-300 hover:bg-brand-primary-light hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 px-4">
              <button
                onClick={() => {
                  setActiveTab('contacto');
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-widest py-3 border text-center cursor-pointer ${
                  isLightHeader
                    ? 'bg-[#e5c276] hover:bg-[#d6b469] border-[#e5c276] text-brand-primary'
                    : 'bg-brand-accent hover:bg-brand-accent-hover text-brand-primary border-brand-accent'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>Contáctanos</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
