import React, { createContext, useContext, useState } from 'react';

const DeviceContext = createContext();

export const DeviceProvider = ({ children }) => {
  const [deviceMode, setDeviceMode] = useState('desktop'); // 'desktop' | 'android' | 'ios'
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);

  return (
    <DeviceContext.Provider
      value={{
        deviceMode,
        setDeviceMode,
        isPwaModalOpen,
        setIsPwaModalOpen
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
};

export const useDevice = () => useContext(DeviceContext);
