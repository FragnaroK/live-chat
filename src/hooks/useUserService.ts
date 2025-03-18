import { UserService } from "@Lib/api/services";
import AppError from "@Class/Error";
import { ChatUserCredentials, ChatUser } from "@Types/common";
import { useMutation, QueryClient, useQueryClient } from "@tanstack/react-query";
import Logger from "node-logger-web";
import toast from "react-hot-toast";
import { Strings } from "@Lib/constants";
import { useErrorBoundary } from "react-error-boundary";
import { useMemo } from "react";
import { wait } from "@App/lib/utils";

type QueryType = "login" | "signup";

type QueryEventCallbacks = {
	onTrigger?: (event: QueryType) => void;
	onMutate?: (event: QueryType) => void;
	onSuccess?: (event: QueryType, user: ChatUser) => void;
	onError?: (event: QueryType, error: any) => void;
};

type UserServiceHook = (events: QueryEventCallbacks) => {
	logIn: (user: ChatUserCredentials) => void;
	signUp: (user: ChatUserCredentials) => void;
};

const logger = new Logger("Hook<useUserService>", import.meta.env.VITE_LOGGING === "true");

const useUserService: UserServiceHook = (event) => {
	const userService = useMemo(() => new UserService(), []);
	const { showBoundary } = useErrorBoundary();
	const queryClient = useQueryClient();

	const handleSuccess = (user: ChatUser, isLogin: boolean) => {
		const e = isLogin ? "login" : "signup";
		logger.d(`${e} success`, user);
		queryClient.setQueryData(["user", user.userId], user);

		const successMessage = isLogin ? Strings.LoginModal.ON_SUCCESS_TOAST : Strings.SignupModal.ON_SUCCESS_TOAST;
		toast.success(successMessage);

		event.onSuccess?.(e, user);
	};

	const handleError = (error: any, isLogin: boolean) => {
		logger.e("Auth failed", error);
		event.onError?.(isLogin ? "login" : "signup", error);

		if (!AppError.isError(error)) return;

		if (error.options?.type === "CORS") {
			showBoundary(new AppError("NOT_AUTHORIZED", Strings.Errors.CORS, { data: error, logger }));
		}

		throw new AppError("API_ERROR", error.message, { data: error, logger });
	};

	const login = useMutation({
		retry: 3,
		retryDelay: 2000,
		mutationFn: async (credentials: ChatUserCredentials) => {
			if (!credentials.username) {
				toast.error(Strings.LoginModal.ON_MISSING_VALUE_TOAST);
				return Promise.reject("Missing username");
			}

			if (!credentials.password && !credentials.token) {
				toast.error(Strings.LoginModal.ON_MISSING_VALUE_TOAST);
				return Promise.reject("Missing password");
			}

			event.onTrigger?.("login");

			return userService.login(credentials);
		},
		onMutate: () => event.onMutate?.("login"),
		onSuccess: (user: ChatUser) => handleSuccess(user, true),
		onError: (error) => handleError(error, true),
	});

	const signup = useMutation({
		retry: 3,
		retryDelay: 1000,
		mutationFn: (credentials: ChatUserCredentials) => {
			if (!credentials.password || !credentials.username) {
				toast.error(Strings.SignupModal.ON_MISSING_VALUE_TOAST);
				return Promise.reject("Missing username or password");
			}

			event.onTrigger?.("signup");
			return userService.createUser(credentials);
		},
		onMutate: () => event.onMutate?.("signup"),
		onSuccess: (user: ChatUser) => handleSuccess(user, false),
		onError: (error) => handleError(error, false),
	});

	return {
		logIn: login.mutate,
		signUp: signup.mutate,
	};
};

export default useUserService;
