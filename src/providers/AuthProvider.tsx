import React, { createContext, ReactNode, useEffect, useMemo, useReducer, useRef } from "react";
import Logger from "node-logger-web";
import { useErrorBoundary } from "react-error-boundary";
import { CredentialsFunction } from "@Types/common";
import { AuthEvent } from "@Types/auth";
import AppError from "@Class/Error";
import { Values } from "@Lib/constants";
import { ChatApi } from "@Lib/api";
import { getEnv } from "@Lib/utils";
import useUserStore from '@Store/user';
import useAuth from "@Hook/useAuth";

export interface AuthContextProps {
  state: UserState;
  signUp: CredentialsFunction;
  logIn: CredentialsFunction;
}

export interface UserState {
  isChecking: boolean;
  isAuth: boolean;
  currentState: AuthEvent | null;
  isNotAuth?: boolean;
  isPending: boolean;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);
const log = new Logger('Context<AuthProvider>', getEnv("LOGGING", import.meta.env.VITE_LOGGING) === 'true');

const eventStateMap: Record<string, AuthEvent[]> = {
  isChecking: ['CHECKING_EXISTENCE'],
  isAuth: ['USER_CREATION_SUCCESS', 'USER_LOGIN_SUCCESS', 'USER_FOUND'],
  isNotAuth: ['USER_NOT_FOUND', 'USER_UNAUTHORIZED', 'USER_TOKEN_EXPIRED', 'USER_LOGIN_FAILED', 'USER_CREATION_FAILED'],
  isPending: ['USER_CREATION_PENDING', 'USER_LOGIN_PENDING']
}

const userStateReducer = (state: UserState, type: AuthEvent): UserState => {
  if (eventStateMap.isChecking.includes(type)) {
    return { isChecking: true, currentState: type, isAuth: false, isPending: false };
  }

  if (eventStateMap.isAuth.includes(type)) {
    return { isChecking: false, currentState: type, isAuth: true, isPending: true }
  }

  if (eventStateMap.isPending.includes(type)) {
    return { isChecking: false, currentState: type, isAuth: false, isPending: true }
  }

  return { isChecking: false, currentState: type, isAuth: false, isPending: false };
};

const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const hasFired = useRef<boolean>(false);
  const store = useUserStore();
  const { showBoundary } = useErrorBoundary();
  const [state, dispatch] = useReducer(userStateReducer, { isChecking: true, currentState: null, isAuth: false, isPending: false });
  const chatApi = useMemo(() => new ChatApi(store.user), [store.user]);

  const { logIn, signUp } = useAuth(chatApi, {
    onTrigger: (event) => {
      dispatch(event === 'login' ? 'USER_LOGIN_PENDING' : 'USER_CREATION_PENDING');
    },
    onMutate: (event) => {
      dispatch(event === 'login' ? 'USER_LOGIN_PENDING' : 'USER_CREATION_PENDING');
    },
    onSuccess: (event, user) => {
      store.setUser(user);
      dispatch(event === 'login' ? 'USER_LOGIN_SUCCESS' : 'USER_CREATION_SUCCESS');
    },
    onError: (event, error) => {
      dispatch(event === 'login' ? 'USER_LOGIN_FAILED' : 'USER_CREATION_FAILED');

      if (!AppError.isError(error)) return;
      if (!error.options) return;

      switch (error.options.status) {
        case Values.HttpStatus.NOT_FOUND:
          dispatch('USER_NOT_FOUND');
          break;
        case Values.HttpStatus.EXPIRED_TOKEN:
          dispatch('USER_TOKEN_EXPIRED');
          break
        case Values.HttpStatus.UNAUTHORIZED:
          dispatch('USER_UNAUTHORIZED');
          break;
        default:
          showBoundary(error);
          break
      }
    }
  })

  useEffect(() => {
    if (!store.user && !state.isPending) {
      log.e("User not found!");
      dispatch('USER_NOT_FOUND');
      return;
    }
  }, [store.user, state.isPending]);

  useEffect(() => {
    if (
      !hasFired.current
      && store.user
      && !state.currentState
      && !state.isPending
    ) {
      hasFired.current = true;
      log.d("User found, logIn triggered automatically.", store.user)
      logIn(store.user);
    }
  }, [store.user, hasFired.current, state.currentState, state.isPending]);

  const value = useMemo(
    () => ({
      state,
      signUp,
      logIn
    }),
    [state, signUp]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthProvider, AuthContext, eventStateMap };
