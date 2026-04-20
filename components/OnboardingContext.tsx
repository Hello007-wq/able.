import React, { createContext, useContext, useMemo, useState } from "react";

export type Role = "Learner" | "Caregiver" | "Teacher";

export type OnboardingData = {
  accountName: string;
  password: string;
  age: string;
  nickname: string;
  email: string;
  role: Role | null;
  accessibilityNeeds: string[];
  supportPreferences: string[];
};

type OnboardingContextType = {
  data: OnboardingData;
  setData: React.Dispatch<React.SetStateAction<OnboardingData>>;
};

const defaultData: OnboardingData = {
  accountName: "",
  password: "",
  age: "",
  nickname: "",
  email: "",
  role: null,
  accessibilityNeeds: [],
  supportPreferences: [],
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<OnboardingData>(defaultData);
  const value = useMemo(() => ({ data, setData }), [data]);

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used inside OnboardingProvider");
  }
  return ctx;
}
