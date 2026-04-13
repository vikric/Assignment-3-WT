import { useMemo, useState } from "react";
import type { User } from "firebase/auth";
import {
  isProviderLinked,
  linkGithubToCurrentUser,
  linkGoogleToCurrentUser,
  unlinkGithubFromCurrentUser,
  unlinkGoogleFromCurrentUser,
} from "../services/OAuth";

type UseProfileProvidersResult = {
  isSubmitting: boolean;
  successMessage: string;
  errorMessage: string;
  hasGoogleLinked: boolean;
  hasGithubLinked: boolean;
  handleLinkGoogle: () => Promise<void>;
  handleUnlinkGoogle: () => Promise<void>;
  handleLinkGithub: () => Promise<void>;
  handleUnlinkGithub: () => Promise<void>;
};

/**
 * Hanterar provider-state och actions för profilsidan.
 *
 * Parametrar:
 * - currentUser: aktuell användare
 *
 * Returvärde:
 * - state och handlers för providers
 */
export function useProfileProviders(
  currentUser: User | null
): UseProfileProvidersResult {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const hasGoogleLinked = useMemo(
    () => (currentUser ? isProviderLinked("google.com") : false),
    [currentUser]
  );

  const hasGithubLinked = useMemo(
    () => (currentUser ? isProviderLinked("github.com") : false),
    [currentUser]
  );

  /**
   * Återställer meddelanden.
   *
   * Returvärde:
   * - void
   */
  function resetMessages(): void {
    setSuccessMessage("");
    setErrorMessage("");
  }

  /**
   * Kör en provider-action med gemensam felhantering.
   *
   * Parametrar:
   * - action: async funktion att köra
   * - successText: text vid lyckat resultat
   * - errorText: text vid fel
   *
   * Returvärde:
   * - Promise<void>
   */
  async function runProviderAction(
    action: () => Promise<void>,
    successText: string,
    errorText: string
  ): Promise<void> {
    try {
      setIsSubmitting(true);
      resetMessages();

      await action();
      setSuccessMessage(successText);
    } catch (error) {
      console.error(errorText, error);
      setErrorMessage(errorText);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLinkGoogle(): Promise<void> {
    await runProviderAction(
      linkGoogleToCurrentUser,
      "Google is now linked to your account.",
      "Could not link Google."
    );
  }

  async function handleUnlinkGoogle(): Promise<void> {
    await runProviderAction(
      unlinkGoogleFromCurrentUser,
      "Google has been removed from your account.",
      "Could not unlink from Google."
    );
  }

  async function handleLinkGithub(): Promise<void> {
    await runProviderAction(
      linkGithubToCurrentUser,
      "GitHub has been linked to your account.",
      "Could not link GitHub."
    );
  }

  async function handleUnlinkGithub(): Promise<void> {
    await runProviderAction(
      unlinkGithubFromCurrentUser,
      "GitHub has been unlinked from your account.",
      "Could not unlink GitHub."
    );
  }

  return {
    isSubmitting,
    successMessage,
    errorMessage,
    hasGoogleLinked,
    hasGithubLinked,
    handleLinkGoogle,
    handleUnlinkGoogle,
    handleLinkGithub,
    handleUnlinkGithub,
  };
}