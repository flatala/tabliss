import React from "react";

type UiState = {
  arranging: boolean;
  errors: boolean;
  pending: number;
  settings: boolean;
};

type UiContext = UiState & {
  pushLoader: () => void;
  popLoader: () => void;
  setArranging: (arranging: boolean) => void;
  toggleArranging: () => void;
  toggleErrors: () => void;
  toggleSettings: () => void;
};

export const UiContext = React.createContext({} as unknown as UiContext);

const UiProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [state, setState] = React.useState<UiState>({
    arranging: false,
    errors: false,
    pending: 0,
    settings: false,
  });

  const methods = React.useMemo(
    () => ({
      pushLoader: () =>
        setState((state) => ({ ...state, pending: state.pending + 1 })),
      popLoader: () =>
        setState((state) => ({ ...state, pending: state.pending - 1 })),
      setArranging: (arranging: boolean) =>
        setState((state) => ({
          ...state,
          arranging,
          settings: arranging ? false : state.settings,
        })),
      toggleArranging: () =>
        setState((state) => ({
          ...state,
          arranging: !state.arranging,
          settings: !state.arranging ? false : state.settings,
        })),
      toggleErrors: () =>
        setState((state) => ({ ...state, errors: !state.errors })),
      toggleSettings: () =>
        setState((state) => ({
          ...state,
          settings: !state.settings,
          arranging: !state.settings ? false : state.arranging,
        })),
    }),
    [],
  );

  return (
    <UiContext.Provider value={{ ...state, ...methods }}>
      {children}
    </UiContext.Provider>
  );
};

export default UiProvider;
