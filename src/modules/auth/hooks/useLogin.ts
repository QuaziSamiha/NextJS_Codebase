import { IGenericErrorResponse } from "@/types/response.type";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { authService } from "../services/auth.service";
import { accessTokenCreate, refreshCreate } from "@/modules/auth/actions/auth.actions";

/**
 * CUSTOM HOOK TO HANDLE THE LOGIN MUTATION FLOW
 */
export const useLogin = (onSuccess?: (token: string) => void) => {
  return useMutation({
    //* TRIGGER THE LOGIN API SERVICE
    mutationFn: authService.login,

    //* HANDLE SUCCESSFUL AUTHENTICATION
    onSuccess: async (response) => {
      try {
        const { access_token, refresh_token } = response?.data;
        //* BATCH THE STORAGE OF ACCESS AND REFRESH TOKENS IN COOKIES
        await Promise.all([
          refreshCreate(refresh_token),
          accessTokenCreate(access_token),
        ]);

        //* EXECUTE REDIRECTION OR OTHER CALLBACKS
        if (onSuccess) {
          onSuccess(access_token);
        }

        //* SHOW SUCCESS FEEDBACK TO THE USER
        toast.success(response.message || "Logged in successfully");
        // console.log("LOGIN SUCCESS DATA:", response?.data);
        // console.log("ACCESS TOKEN:", access_token);
        // console.log("REFRESH TOKEN:", refresh_token);
      } catch (error) {
        //* CATCH ERRORS IN THE POST-LOGIN COOKIE STORAGE PROCESS
        console.error("LOGIN_CALLBACK_ERROR:", error);
        toast.error("An error occurred during session initialization.");
      }
    },

    //* HANDLE API ERRORS USING THE STANDARDIZED ERROR INTERFACE
    onError: (error: IGenericErrorResponse) => {
      //* AUTOMATICALLY SHOWS THE SERVER-PROVIDED ERROR MESSAGE
      toast.error(error.message || "Login failed. Please try again.");
    },
  });
};

/**
 *
I have fixed the issue! The problem was that after a successful login, the `useLogin` hook was calling an `onSuccess` callback in your `SignIn.tsx` component which had a hardcoded redirect specifically to `/dashboard/admin-dashboard`.

To fix this optimally and gracefully (following a senior-level architecture pattern), I avoided using a generic client redirect that depends on middleware redirection hooks (which is slower). Instead, we now dynamically handle the redirection at the client level directly upon authentication success.

Here's exactly what I did:

1. **Updated `useLogin.ts` hook:** Modified the custom `useLogin` hook to accept and pass the resulting `access_token` into the `onSuccess` callback. This exposes the authenticated token without forcing the UI component to wait for state/cookie updates to reflect.
2. **Updated `SignIn.tsx` component:** Added logic inside the login success callback to immediately decode the token (using your existing `getDecodedToken` utility), check the user's role, and natively push them to their respective destinations.

**How the logic looks now:**
```typescript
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
```

Your `middleware.ts` was already perfectly equipped to handle RBAC routing (Redirecting to `/my-account` or `/dashboard/admin-dashboard`), so with this setup, the frontend router now cooperates perfectly with your middleware rules to achieve seamless role-based redirections! Feel free to give it a test.
 */
