import React, { createContext, useContext, useState } from 'react';

interface UIContextProps {
  isSearchOpen: boolean;
  isCartOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const UIContext = createContext<UIContextProps | undefined>(undefined);

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openSearch = () => {
    setIsSearchOpen(true);
    setIsCartOpen(false); // Close cart if open
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  const openCart = () => {
    setIsCartOpen(true);
    setIsSearchOpen(false); // Close search if open
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  return (
    <UIContext.Provider value={{
      isSearchOpen,
      isCartOpen,
      openSearch,
      closeSearch,
      openCart,
      closeCart
    }}>
      {children}
    </UIContext.Provider>
  );
};