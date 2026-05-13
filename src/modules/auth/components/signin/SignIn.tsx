"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { SubmitHandler, useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { SignInFormValues, SignInSchema } from "../../schemas/signin.schema";
import InputField from "@/components/shared/form/InputField";
import PasswordField from "@/components/shared/form/PasswordField";
import { Link, useRouter } from "@/i18n/navigation";
import SubmitButton from "@/components/shared/form/SubmitButton";
import { useLogin } from "../../hooks/useLogin";
import { getDecodedToken } from "../../utils/jwt.utils";
import { IDecodedToken } from "../../types/auth.types";

export default function SignIn() {
  const t = useTranslations("Auth");
  const router = useRouter();

  //* Initialize useLogin hook
  const { mutate: login, isPending } = useLogin((token) => {
    //* SUCCESS CALLBACK: Redirect based on user role
    const decoded = getDecodedToken<IDecodedToken>(token);
    
    if (decoded?.role === "ADMIN") {
      router.push("/dashboard/admin-dashboard");
    } else {
      router.push("/my-account");
    }
  });

  const { trigger, control, handleSubmit } = useForm<SignInFormValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<SignInFormValues> = (data) => {
    console.log(data);
    login(data);
  };

  return (
    <div className="w-full `max-w-[480px]` mx-auto space-y-8">
      {/* Header Section */}
      <header className="text-start space-y-2">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-textPrimary">
          {t("signInTitle")}
          {/* Sign In */}
        </h1>
        <p className="text-muted-foreground">
          {t("signInSubtitle")}
          {/* Enter Your email and password to access your account */}
        </p>
      </header>

      {/* Form Section */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <InputField
          labelName={t("email")}
          name="email"
          placeholderText={t("emailPlaceholder")}
          inputType="email"
          control={control}
          trigger={trigger}
          isRequired
        />
        <PasswordField
          labelName={t("password")}
          name="password"
          placeholderText={t("passwordPlaceholder")}
          control={control}
          trigger={trigger}
          isRequired
        />
        <div className="flex items-center justify-end">
          <Link
            href="/forgot-password"
            // onClick={handleForgotPassword}
            className="text-primary-700 hover:text-greenPrimary-600 font-medium text-sm cursor-pointer"
          >
            {t("forgotPassword")}
            {/* Forgot Password? */}
          </Link>
        </div>

        <SubmitButton isPending={isPending} submitTitle={t("signInButton")} />
      </form>

      {/* Divider */}
      <div className="relative flex items-center justify-center">
        <div className="grow border-t border-neutral-200"></div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-backgroundPrimary px-2 text-muted-foreground">
            {t("orContinueWith")}
          </span>
        </div>
        <div className="grow border-t border-neutral-200"></div>
      </div>

      {/* Social Button */}
      <button
        type="button"
        // disabled={isSocialSyncing}
        // onClick={handleGoogleSignup}
        className="w-full flex items-center justify-center gap-3 py-2.5 border rounded-lg hover:bg-accent transition-colors disabled:opacity-50 cursor-pointer"
      >
        <FcGoogle className="text-xl" />
        <span>{t("signInGoogle")}</span>
        {/* <span>{isSocialSyncing ? t("syncing") : t("signUpGoogle")}</span> */}
      </button>

      {/* Footer Link */}
      <footer className="text-center text-sm">
        <span className="text-muted-foreground">
          {/* Don&apos;t have an account? */}
          {t("noAccount")}
        </span>
        <Link href="/signup" className="ml-1 font-semibold text-primary-700">
          {t("signUpLink")}
        </Link>
      </footer>
    </div>
  );
}
