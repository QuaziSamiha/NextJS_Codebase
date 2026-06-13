import { IStorageAdapter } from "./storage.interface";

export class LocalStorageAdapter<T> implements IStorageAdapter<T> {
  //* key   — THE localStorage KEY (e.g. "thp:cart"). PREFIX "thp:" NAMESPACES IT TO THIS
  //*         CODEBASE AND PREVENTS COLLISIONS WITH THIRD-PARTY SCRIPTS OR BROWSER EXTENSIONS.
  //* changeEvent — THE CustomEvent NAME DISPATCHED AFTER A SUCCESSFUL WRITE (e.g. "thp:cart:change").
  //*              SAME-TAB LISTENERS SUBSCRIBE TO THIS EVENT TO REACT TO WRITES IN THE CURRENT TAB.
  constructor(
    private readonly key: string,
    private readonly changeEvent: string,
  ) {}

  read(): T[] {
    //* NEXT.JS EXECUTES COMPONENTS ON THE SERVER WHERE window DOES NOT EXIST.
    //* WITHOUT THIS GUARD, localStorage.getItem THROWS ReferenceError DURING SSR.
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(this.key);
      //* null  — KEY HAS NEVER BEEN WRITTEN.
      //* ""    — KEY EXISTS BUT IS EMPTY (EDGE CASE FROM EXTERNAL WRITES OR MANUAL DEVTOOLS EDIT).
      //* BOTH ARE TREATED AS AN EMPTY COLLECTION.
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      //* JSON.parse CAN RETURN ANY SHAPE: OBJECT, NUMBER, NULL, STRING.
      //* CASTING A NON-ARRAY DIRECTLY TO T[] WOULD PRODUCE SILENT RUNTIME ERRORS IN CONSUMERS.
      //* Array.isArray IS THE ONLY SAFE SHAPE GUARD BEFORE THE CAST.
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      //* JSON.parse THROWS IF THE STORED STRING IS MALFORMED (TRUNCATED WRITE, MANUAL DEVTOOLS EDIT,
      //* STORAGE MIGRATION THAT LEFT BEHIND AN INCOMPATIBLE VALUE).
      //* RETURNING [] RECOVERS GRACEFULLY INSTEAD OF CRASHING THE COMPONENT TREE.
      return [];
    }
  }

  write(items: T[]): void {
    //* SAME SSR GUARD AS read() — WRITE CALLED DURING SSR (E.G. FROM A SERVER ACTION) MUST NOT CRASH.
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(this.key, JSON.stringify(items));
      //* EVENT IS DISPATCHED INSIDE THE try BLOCK, AFTER setItem SUCCEEDS.
      //* IF setItem THROWS (QUOTA EXCEEDED), THIS LINE IS NEVER REACHED — LISTENERS ARE NOT
      //* NOTIFIED OF A STATE THAT WAS NEVER ACTUALLY PERSISTED. SEE THE catch BLOCK BELOW.
      window.dispatchEvent(new CustomEvent(this.changeEvent));
    } catch (error) {
      //* QUOTA EXCEEDED — STORAGE IS FULL. EVENT IS NOT DISPATCHED SO LISTENERS
      //* DO NOT RECEIVE A STALE STATE UPDATE AS IF THE WRITE SUCCEEDED.
      if (
        error instanceof DOMException &&
        //* BROWSERS USE DIFFERENT NAMES FOR THE SAME QUOTA ERROR:
        //* "QuotaExceededError"       — CHROME, SAFARI, MODERN EDGE.
        //* "NS_ERROR_DOM_QUOTA_REACHED" — FIREFOX (LEGACY NAME, STILL PRESENT IN SOME VERSIONS).
        //* BOTH MUST BE CHECKED TO HANDLE THE ERROR CONSISTENTLY ACROSS ALL BROWSERS.
        (error.name === "QuotaExceededError" ||
          error.name === "NS_ERROR_DOM_QUOTA_REACHED")
      ) {
        console.warn(
          `[LocalStorageAdapter] Storage quota exceeded for key "${this.key}". Write skipped.`,
        );
        return;
      }
      //* ANY NON-QUOTA DOMException OR UNEXPECTED ERROR IS RE-THROWN.
      //* QUOTA EXHAUSTION IS AN EXPECTED OPERATIONAL CONDITION; ALL OTHER ERRORS ARE NOT.
      throw error;
    }
  }

  //* EXPOSES changeEvent AS A READ-ONLY PROPERTY TO SATISFY IStorageAdapter<T>
  //* WITHOUT LEAKING THE PRIVATE FIELD DIRECTLY.
  //* THE BASE HOOK USES THIS TO SUBSCRIBE AND UNSUBSCRIBE FROM THE CORRECT EVENT.
  get eventName(): string {
    return this.changeEvent;
  }
}
