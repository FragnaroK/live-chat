import { FC, useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons"
import { CredentialsFunction } from "@Types/common"
import { AuthEvent } from "@Types/auth"
import { Strings } from "@Lib/constants";
import { ChatSkeleton, Button, Loader } from "@Component/common"
import LogInDialog from "./LogInDialog"
import SignInDialog from "./SignInDialog"

type AuthType = 'signup' | 'login' | boolean;
type AuthComponent = FC<{
    signUp: CredentialsFunction,
    logIn: CredentialsFunction,
    isPending: boolean,
    state: AuthEvent
}>


const Auth: AuthComponent = ({ signUp, logIn, isPending, state }) => {

    const [authType, setAuthType] = useState<AuthType>(false);

    return (
        <div className="relative overflow-hidden w-full">
            <ChatSkeleton />
            <div className="z-20 absolute size-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <dialog id="authModal" className="modal" open>
                    <div className="modal-box">
                        <h2>Welcome!</h2>
                        {
                            (!authType && !isPending) && (
                                <>
                                    <p className="pb-5">
                                        If you already have an account, click on 'Log In'. 
                                        If not, create a new account by clicking on 'Sign Up'.
                                    </p>
                                    <section className="w-full flex flex-col gap-2.5">
                                        <Button onClick={() => setAuthType('login')}>
                                            Log In
                                        </Button>
                                        <Button onClick={() => setAuthType('signup')}>
                                            Sign Up
                                        </Button>
                                    </section>
                                </>
                            )
                        }
                        {
                            authType && (
                                authType === 'login' ? (
                                    <LogInDialog logIn={logIn} isPending={isPending} state={state} />
                                ) : (
                                    <SignInDialog signIn={signUp} isPending={isPending} state={state} />
                                )
                            )
                        }
                        {
                            (authType && !isPending) && (
                                <Button className="btn-circle btn-ghost" tooltip="Go back" onClick={() => setAuthType(false)}>
                                    <FontAwesomeIcon icon={faArrowLeft} />
                                </Button>
                            )
                        }
                        {
                            (!authType && isPending) && (
                                <section className="flex justify-center align-middle items-center">
                                    <Loader
                                        absolute={false}
                                        className="flex flex-col gap-5 justify-center align-middle items-center"
                                        label="Existing user found, trying to log in"
                                        warning={Strings.Warnings.SERVER_DELAY}
                                    />
                                </section>
                            )
                        }
                    </div>
                </dialog>
            </div>
        </div>
    )

}

export default Auth;