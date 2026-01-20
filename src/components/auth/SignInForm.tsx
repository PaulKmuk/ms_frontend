"use client";
import { LoginRequest, LoginResponse } from "@/api/types/auth";
import { ApiResponse } from "@/api/types/common";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Loader from "../common/Loader";
import { sleep } from "@/utils/sleep";
import { useAuth } from "@/context/AuthContext";

export default function SignInForm() {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const [loginValue, setLoginValue] = useState<string>("");
  const [passwordValue, setPasswordValue] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleLoginBtn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsLoading(true);

    const payload: LoginRequest = {
      login: loginValue,
      password: passwordValue,
    }

    try {
      await sleep(600);
      const response: ApiResponse<LoginResponse> = await login(payload.login, payload.password); 

      if (response.status === "OK" && response.data) {
        setErrorMsg(null);
        router.push("/");
        console.log(response);
        return;
      } else if (response.status === "ERROR" && response.error && response.error.code === "USER_NOT_FOUND") {
        setErrorMsg("Podany login lub hasło jest nieprawidłowe");
        console.log(response);
      } else if (response.status === "ERROR" && response.error) {
        setErrorMsg(response.error.message);
        console.log(response);
      }
    } catch (err) {
      setErrorMsg("Błąd połączenia z serwerem.")
      console.log(err);
    } finally {
      setIsLoading(false);
      console.log(errorMsg);
    }
  }

  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Zaloguj się
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Podaj login i hasło użytkownika!
            </p>
          </div>
          <div>
            <div className="relative py-2 sm:py-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="p-2 text-gray-400 bg-white dark:bg-gray-900 sm:px-5 sm:py-2">
                  Login
                </span>
              </div>
            </div>
            <form onSubmit={handleLoginBtn}>
              <div className="space-y-6">
                <div>
                  <Label>
                    Login <span className="text-error-500">*</span>{" "}
                  </Label>
                  <Input 
                    placeholder="Podaj login" 
                    value={loginValue}
                    onChange={(e) => setLoginValue(e.target.value)}
                    type="text" 
                    error={errorMsg ? true : false}
                    hint={errorMsg ?? ""}
                  />
                </div>
                <div>
                  <Label>
                    Hasło <span className="text-error-500">*</span>{" "}
                  </Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={passwordValue}
                      onChange={(e) => setPasswordValue(e.target.value)}
                      placeholder="Podaj hasło"
                      error={errorMsg ? true : false}
                      hint={errorMsg ?? ""}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
                      )}
                    </span>
                  </div>
                </div>
                <div>
                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="sm"
                    disabled={isLoading}
                  > 
                    {isLoading 
                      ? (<Loader message="Logowanie..."/>)
                      : ("Zaloguj")}
                  </Button>                  
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
