// context/SignupContext.tsx
import React, { createContext, useContext, useState } from 'react';

type SignupData = {
  name?: string;
  age?: number;
  height?: number;
  gender?: string;
  interests?: string[];
};

type SignupContextType = {
  signupData: SignupData;
  updateSignupData: (data: Partial<SignupData>) => void;
};

const SignupContext = createContext<SignupContextType | undefined>(undefined);

export function SignupProvider({ children }: { children: React.ReactNode }) {
  const [signupData, setSignupData] = useState<SignupData>({});

  const updateSignupData = (data: Partial<SignupData>) => {
    setSignupData(prev => ({ ...prev, ...data }));
  };

  return (
    <SignupContext.Provider value={{ signupData, updateSignupData }}>
      {children}
    </SignupContext.Provider>
  );
}

export function useSignup() {
  const context = useContext(SignupContext);
  if (!context) {
    throw new Error('useSignup must be used inside SignupProvider');
  }
  return context;
}
