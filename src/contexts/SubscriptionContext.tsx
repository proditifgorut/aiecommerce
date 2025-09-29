import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SubscriptionContextType {
  subscribedProductIds: Set<string>;
  subscribe: (productId: string) => void;
  isSubscribed: (productId: string) => boolean;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [subscribedProductIds, setSubscribedProductIds] = useState<Set<string>>(new Set(['product-5', 'product-12', 'product-25']));

  const subscribe = (productId: string) => {
    setSubscribedProductIds(prev => new Set(prev).add(productId));
  };

  const isSubscribed = (productId: string) => {
    return subscribedProductIds.has(productId);
  };

  return (
    <SubscriptionContext.Provider value={{ subscribedProductIds, subscribe, isSubscribed }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
