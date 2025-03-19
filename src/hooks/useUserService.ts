import { UserService } from "@Lib/api/services";
import AppError from "@Class/Error";
import { ChatUserCredentials, ChatUser } from "@Types/common";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Logger from "node-logger-web";
import toast from "react-hot-toast";
import { Strings, Values } from "@Lib/constants";
import { useErrorBoundary } from "react-error-boundary";
import { useMemo } from "react";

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

function httpErrorToast(status?: number) {
	switch (status) {
		case Values.HttpStatus.UNAUTHORIZED:
			toast.error("Unauthorized access. Please check your credentials.");
			break;
		case Values.HttpStatus.FORBIDDEN:
			toast.error("Forbidden access. You do not have permission.");
			break;
		case Values.HttpStatus.NOT_FOUND:
			toast.error("User not found. Please create an account.", { duration: 5000 });
			break;
		case Values.HttpStatus.EXPIRED_TOKEN:
			toast.error("Session expired. Please login again.");
			break;
		default:
			toast.error("An unexpected error occurred. Please try again later.");
			break;
	}
}

const useUserService: UserServiceHook = (event) => {
	const userService = useMemo(() => new UserService(), []);
	const { showBoundary } = useErrorBoundary();
	const queryClient = useQueryClient();

	const handleSuccess = (user: ChatUser, isLogin: boolean) => {
		const e = isLogin ? "login" : "signup";
		logger.d(`${e} success`, user);
		queryClient.setQueryData(["user", user.userId], user);

		const successMessage = isLogin ? "Logged In!" : "Signed Up!";
		toast.success(successMessage);

		event.onSuccess?.(e, user);
	};

	const handleError = (error: any, isLogin: boolean) => {
		logger.e("Auth failed", error);
		event.onError?.(isLogin ? "login" : "signup", error);

		if (!AppError.isError(error)) return;

		if (error.options?.type === "CORS" || error.options?.status === Values.HttpStatus.INTERNAL_ERROR) {
			showBoundary(error);
			return;
		}

		httpErrorToast(error.options?.status);

		throw error;
	};

	const login = useMutation({
		retry: 3,
		retryDelay: 2000,
		mutationFn: (credentials: ChatUserCredentials) => {
			event.onTrigger?.("login");
			return userService.login(credentials);
		},
		onMutate: () => event.onMutate?.("login"),
		onSuccess: (user: ChatUser) => handleSuccess(user, true),
		onError: (error) => handleError(error, true),
	});

	const signup = useMutation({
		retry: 3,
		retryDelay: 2000,
		mutationFn: (credentials: ChatUserCredentials) => {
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
