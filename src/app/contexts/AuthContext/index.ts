import { createContext } from "react";

import { AuthService } from "@app/services/AuthService";

interface IAuthContextValue {
  signedIn: boolean;
  // signedUp: boolean;
  signIn: (payload: AuthService.SignInPayload) => Promise<void>;
  signUp: (payload: AuthService.SignUpPayload) => Promise<void>;
  // signOut: () => Promise<void>;
}

export const AuthContext = createContext({} as IAuthContextValue);
