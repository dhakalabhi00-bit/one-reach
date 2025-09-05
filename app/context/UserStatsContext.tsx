import { createContext, useContext, useState } from "react";

const UserStatsContext = createContext<any>(null);

export const UserStatsProvider = ({ children }: { children: React.ReactNode }) => {
  const [totalImpact, setTotalImpact] = useState(0);

  return (
    <UserStatsContext.Provider value={{ totalImpact, setTotalImpact }}>
      {children}
    </UserStatsContext.Provider>
  );
};

export const useUserStats = () => useContext(UserStatsContext);