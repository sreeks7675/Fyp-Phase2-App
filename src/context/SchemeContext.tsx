import { createContext, useContext, useState } from "react";

const SchemeContext = createContext<any>(null);

export const SchemeProvider = ({ children }: any) => {
  const [agentState, setAgentState] = useState({
    name: "",
    age: "",
    address: "",
    earning: "",
    community: "",
    situation: "",
  });

  const [recommendedSchemes, setRecommendedSchemes] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [schemeAnswers, setSchemeAnswers] = useState({});

  return (
    <SchemeContext.Provider
      value={{
        agentState,
        setAgentState,
        recommendedSchemes,
        setRecommendedSchemes,
        selectedScheme,
        setSelectedScheme,
        schemeAnswers,
        setSchemeAnswers,
      }}
    >
      {children}
    </SchemeContext.Provider>
  );
};

export const useScheme = () => useContext(SchemeContext);
