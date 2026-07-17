/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TabType } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import LaFirmaView from './components/LaFirmaView';
import ServiciosView from './components/ServiciosView';
import SedesView from './components/SedesView';
import TalentoView from './components/TalentoView';
import BlogView from './components/BlogView';
import ContactoView from './components/ContactoView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('inicio');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  // Scroll to top of the page whenever the tab changes to give a real multi-page feel
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [activeTab]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'inicio':
        return (
          <HomeView 
            setActiveTab={setActiveTab} 
            setSelectedServiceId={setSelectedServiceId} 
          />
        );
      case 'la-firma':
        return <LaFirmaView setActiveTab={setActiveTab} />;
      case 'servicios':
        return (
          <ServiciosView 
            setActiveTab={setActiveTab} 
            selectedServiceId={selectedServiceId}
            setSelectedServiceId={setSelectedServiceId}
          />
        );
      case 'sedes':
        return <SedesView setActiveTab={setActiveTab} />;
      case 'talento':
        return <TalentoView />;
      case 'blog':
        return <BlogView />;
      case 'contacto':
        return <ContactoView setActiveTab={setActiveTab} />;
      default:
        return (
          <HomeView 
            setActiveTab={setActiveTab} 
            setSelectedServiceId={setSelectedServiceId} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg select-none antialiased">
      {/* Premium responsive navigation header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main interactive stage with smooth motion transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate detailed footer containing emergency channels and booking triggers */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
