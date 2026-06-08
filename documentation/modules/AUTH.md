<details>
<summary>Folder Structure</summary>

<details>

<details>
<summary>auth.actions.ts ( prev file cookiesAction.ts)</summary>

- **Eliminated Hardcoded Strings:** Replaced raw text strings (like `"accessToken"`) with centralized constants (`ACCESS_TOKEN_KEY`), eliminating the risk of typos and breaking changes across the codebase.
- **Mitigated XSS Security Risks:** Enforced `httpOnly: true` specifically on the refresh token. This blocks browser JavaScript from reading the token, meaning malicious scripts cannot steal session credentials during a **Cross-Site Scripting (XSS)** attack.
- **Secured Production Data:** Added the `secure: IS_PRODUCTION` flag to guarantee that tokens are only sent over encrypted HTTPS connections in production environments, preventing network interception.
- **Controlled Cookie Sharing:** Applied `sameSite: "lax"` to prevent the browser from sending authentication cookies during untrusted, third-party cross-site requests, minimizing exposure to forgery attacks.
- **Balanced Client Accessibility:** Kept `httpOnly: false` strictly for the access token, allowing client-side HTTP clients (like Axios interceptors) to read it legitimately while keeping the more sensitive refresh token locked down on the server.

- This file can be kept 'src/actions/auth.actions.ts'
- [Previous Code](https://github.com/QuaziSamiha/natura-care-client/blob/main/src/actions/cookiesAction.ts)
</details>

<details>
<summary>auth.config.ts (prev file authOptions)</summary>

| Feature / Metric          | Before (Legacy)                                                                            | After (Refactored)                                                                         | Key Benefit                                                                                  |
| :------------------------ | :----------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- |
| **Type Safety**           | No `declare module` augmentation. Custom session fields were silently typed as `any`.      | Proper **Session and JWT module augmentation** implemented. Custom fields are fully typed. | Prevents silent bugs and brings back code editor autocomplete for custom user data.          |
| **Null Safety**           | `session.provider = token.provider as string` <br> Unsafely forced a type override.        | `session.provider = token.provider ?? ""` <br> Safe **nullish coalescing**.                | Prevents runtime crashes if the provider is unexpectedly missing or null.                    |
| **Data Leak Prevention**  | `session.token = token` <br> Exposed the **entire** JWT structure to the frontend browser. | **Removed.** Only specific, safe properties (like `provider` and `sub`) are forwarded.     | Heavy security upgrade. Sensitive backend token data is no longer leaked to the client side. |
| **Bundle Optimization**   | `import { NextAuthOptions }` <br> Standard runtime import of a type.                       | `import type { NextAuthOptions }` <br> **Compile-time only** import.                       | The import is completely stripped from the final JavaScript bundle, shrinking its size.      |
| **File Naming & Exports** | Exported as `authOptions` inside a file named `auth.config.ts` (mismatched naming).        | Exported as `authConfig`. Matches the `auth.config.ts` filename perfectly.                 | Improves code maintainability and follows clean architectural naming standards.              |

- [Prev Code](https://github.com/QuaziSamiha/natura-care-client/blob/main/src/helpers/authOptions.ts)
</details>

<details>
<summary>next-auth.d.ts and auth.types.ts</summary>

| File                      | Correct Extension | Reason                                                      |
| :------------------------ | :---------------: | :---------------------------------------------------------- |
| `auth.types.ts`           |    `.types.ts`    | You own these types, they are exported and imported         |
| `next-auth.d.ts`          |      `.d.ts`      | Augments a third-party library's types, must be ambient     |
| Your own types as `.d.ts` |     ❌ Wrong      | Your types would become non-importable ambient declarations |

- [prev code](https://github.com/QuaziSamiha/natura-care-client/blob/main/src/types/next-auth.d.ts)
</details>

<details>
<summary>auth.service.ts</summary>

- [Prev Code](https://github.com/QuaziSamiha/natura-care-client/blob/main/src/services/auth.service.ts)

---

### Issue 1 — CRITICAL: `logout()` Could Not Delete the `httpOnly` Refresh Token

`cookieHelper.remove()` is browser JavaScript (`js-cookie`). Cookies set with `httpOnly: true` are invisible to browser JS — the browser silently ignores any attempt to delete them. The refresh token was therefore never actually cleared on logout, leaving a valid credential in the browser after the user signed out.

|                            | Before                                                                           | After                                                                        |
| :------------------------- | :------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| **How tokens are deleted** | `cookieHelper.remove(ACCESS_TOKEN_KEY)` `cookieHelper.remove(REFRESH_TOKEN_KEY)` | `await accessTokenDelete()` `await refreshDelete()` (Next.js server actions) |
| **Refresh token cleared?** | ❌ No — `httpOnly` blocks browser JS                                             | ✅ Yes — server action runs on the server where `httpOnly` is not a barrier  |
| **`logout` signature**     | `logout: () => void`                                                             | `logout: async (onLogout?: () => void): Promise<void>`                       |

`axiosInstance.ts` was also updated from `authService.logout()` to `await authService.logout()` to match the now-async signature.

---

### Issue 2 — MAJOR: Inline Parameter Types Scattered Across the Service

`login` and `socialLogin` had their parameter shapes written inline as anonymous object literals. These shapes are part of the auth domain contract and must be named, exported, and reusable.

Three interfaces were added to `auth.types.ts`:

| Interface               | Used By                                      |
| :---------------------- | :------------------------------------------- |
| `ILoginCredentials`     | `authService.login` parameter                |
| `ISocialLoginPayload`   | `authService.socialLogin` parameter          |
| `IAuthTokens`           | Return `data` field of both login endpoints  |
| `IRefreshTokenResponse` | Return shape of the `/auth/refresh` endpoint |

---

### Issue 3 — MAJOR: Missing Return Type Annotations on API Methods

Without explicit return types, TypeScript infers `Promise<any>` from the Axios response. Any consumer of these methods loses type safety and IDE autocomplete on the response.

| Method              | Before                                        | After                                                                            |
| :------------------ | :-------------------------------------------- | :------------------------------------------------------------------------------- |
| `login`             | `async (credentials: {...})` — no return type | `async (credentials: ILoginCredentials): Promise<IGenericResponse<IAuthTokens>>` |
| `socialLogin`       | `async (data: {...})` — no return type        | `async (data: ISocialLoginPayload): Promise<IGenericResponse<IAuthTokens>>`      |
| `getNewAccessToken` | No generic on `axios.post`                    | `axios.post<IRefreshTokenResponse>(...)` — `response.data` is now typed          |

---

### Issue 4 — MAJOR: `getUserInfo` Was Misclassified Under API Methods

`getUserInfo` makes no HTTP call. It reads and decodes the access token from cookies synchronously. Placing it under the `API METHODS` comment block incorrectly implied a network call.

**Fix:** Moved `getUserInfo` to the `HELPER METHODS` section alongside `isLoggedIn` and `logout`, which are all pure client-side utilities.

---

### Issue 5 — MINOR: Hard `window.location.href` Navigation Bypassed Next.js Router

`window.location.href = "/"` triggers a full browser page reload. It discards the React tree, resets in-memory state, and prevents smooth SPA transitions. Callers (React components) that already hold a router reference had no way to opt into a softer navigation.

|                       | Before                                             | After                                                                                                     |
| :-------------------- | :------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| **Navigation**        | `window.location.href = "/"` (hard reload, always) | `onLogout?.()` if provided, otherwise falls back to `window.location.href = "/"`                          |
| **Component usage**   | `authService.logout()`                             | `authService.logout(router.push.bind(router, "/"))`                                                       |
| **Interceptor usage** | `authService.logout()`                             | `await authService.logout()` — no callback, falls back to hard reload (acceptable in a non-React context) |

---

### Issue 6 — MINOR: Decorative `---` Comment Separators Were Not Conventional

The section dividers used the format `//* --- API METHODS (USING AXIOS) ---`. The `---` decoration adds visual noise without communicating anything extra. Plain `//* API METHODS` is shorter and consistent with the codebase comment convention.

**Fix:** Removed all `---` decorations from both section dividers.

</details>

<details>
<summary>auth.utils.ts (prev file auth.service.ts)</summary>

- [prev code](https://github.com/QuaziSamiha/natura-care-client/blob/main/src/services/auth.service.ts)
</details>

<details>
<summary>auth.constants.ts (prev file storageKey)</summary>

- [prev code](https://github.com/QuaziSamiha/natura-care-client/blob/main/src/constants/auth/storageKey.ts)
</details>

<details>
<summary>Prompt</summary>
@src/app/[locale]/(auth)/forgot-password/page.tsx @src/app/[locale]/(auth)/otp-verification/page.tsx @src/app/[locale]/(auth)/signin/page.tsx @src/app/[locale]/(auth)/signup/page.tsx @src/app/[locale]/(auth)/layout.tsx @src/modules/auth/  all files check the overall everything, maintain senior enineer code review, industry standard, module based (which module can be used totally separately in a different project)  
</details>

<details>
<summary></summary>
</details>
