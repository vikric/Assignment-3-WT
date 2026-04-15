import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import {
  getLinkedProviderIds,
  linkGithubToCurrentUser,
  linkGoogleToCurrentUser,
  reloadCurrentUserProviders,
  unlinkGithubFromCurrentUser,
  unlinkGoogleFromCurrentUser,
} from "../services/oAuth";

type ProviderAction = "google-link" | "google-unlink" | "github-link" | "github-unlink" | null;

type UseProfileProvidersResult = {
  activeProviderAction: ProviderAction;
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
 * Handles provider-state & actions for profile page.
 *
 * Parameters:
 * - currentUser: Active user
 *
 * Return:
 * - state & handlers for providers
 */
export function useProfileProviders(currentUser: User | null): UseProfileProvidersResult {
  const [activeProviderAction, setActiveProviderAction] = useState<ProviderAction>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [linkedProviderIds, setLinkedProviderIds] = useState<string[]>([]);

  /**
   * Sync provider state on user changes.
   *
   */
  useEffect(() => {
    if (!currentUser) {
      setLinkedProviderIds([]);
      return;
    }

    setLinkedProviderIds(getLinkedProviderIds());
  }, [currentUser]);

  const hasGoogleLinked = linkedProviderIds.includes("google.com");
  const hasGithubLinked = linkedProviderIds.includes("github.com");

  /**
   * Resets feedback-messages.
   */
  function resetMessages(): void {
    setSuccessMessage("");
    setErrorMessage("");
  }

  /**
   *
   * Parameters:
   * - actionKey: unique key for active button
   * - action: async function to run
   * - successText: text on success
   * - errorText: text on error
   *
   */
  async function runProviderAction(
    actionKey: ProviderAction,
    action: () => Promise<void>,
    successText: string,
    errorText: string,
  ): Promise<void> {
    try {
      setActiveProviderAction(actionKey);
      resetMessages();

      await action();

      const updatedProviderIds = await reloadCurrentUserProviders();
      setLinkedProviderIds(updatedProviderIds);

      setSuccessMessage(successText);
    } catch (error) {
      console.error(errorText, error);
      setErrorMessage(errorText);
    } finally {
      setActiveProviderAction(null);
    }
  }

  async function handleLinkGoogle(): Promise<void> {
    await runProviderAction(
      "google-link",
      linkGoogleToCurrentUser,
      "Google is now linked to your account.",
      "Could not link Google.",
    );
  }

  async function handleUnlinkGoogle(): Promise<void> {
    await runProviderAction(
      "google-unlink",
      unlinkGoogleFromCurrentUser,
      "Google has now been unlinked from your account.",
      "Could not unlink Google.",
    );
  }

  async function handleLinkGithub(): Promise<void> {
    await runProviderAction(
      "github-link",
      linkGithubToCurrentUser,
      "GitHub is now linked to your account.",
      "Could not link GitHub.",
    );
  }

  async function handleUnlinkGithub(): Promise<void> {
    await runProviderAction(
      "github-unlink",
      unlinkGithubFromCurrentUser,
      "GitHub har tagits bort från ditt konto.",
      "Kunde inte ta bort GitHub.",
    );
  }

  return {
    activeProviderAction,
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
