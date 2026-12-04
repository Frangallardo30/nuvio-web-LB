import { Check, Lock, LogOut, Users } from "lucide-react";
import { useState } from "react";
import type { Profile } from "../types";
import { ProfileAvatar } from "./ProfileAvatar";

export function ProfileSwitcher({
  profiles,
  active,
  onSelect,
  onSwitchProfiles,
  onSignOut,
}: {
  profiles: Profile[];
  active: Profile | null;
  onSelect(profile: Profile): void;
  /** Returns to the full picker, which is the only way back once inside. */
  onSwitchProfiles?(): void;
  onSignOut(): void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="profile-menu-wrap">
      <button
        className="profile-trigger"
        aria-label="Profiles"
        title={active?.name || "Profiles"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <ProfileAvatar className="profile-avatar" profile={active ?? undefined} />
      </button>
      {open && (
        <>
          <button
            className="profile-menu-dismiss"
            aria-label="Close profiles"
            onClick={() => setOpen(false)}
          />
          <section className="profile-popover">
            <header>
              <span className="eyebrow">WHO'S WATCHING?</span>
              <strong>{active?.name}</strong>
            </header>
            <div className="profile-icon-grid">
              {profiles.map((profile) => (
                <button
                  key={profile.profileIndex}
                  className={
                    profile.profileIndex === active?.profileIndex
                      ? "active"
                      : ""
                  }
                  onClick={() => {
                    onSelect(profile);
                    setOpen(false);
                  }}
                >
                  <span className="profile-avatar-wrap">
                    <ProfileAvatar className="profile-avatar" profile={profile} />
                    {/* Same badge the picker uses, so a locked profile looks
                        locked wherever it is listed. */}
                    {profile.pinEnabled && (
                      <i className="profile-lock" aria-label="Locked">
                        <Lock />
                      </i>
                    )}
                  </span>
                  <span>{profile.name}</span>
                  {profile.profileIndex === active?.profileIndex && (
                    <Check className="profile-selected" />
                  )}
                </button>
              ))}
            </div>
            {onSwitchProfiles && (
              <button className="profile-signout" onClick={onSwitchProfiles}>
                <Users />
                <span>Switch profiles</span>
              </button>
            )}
            <button className="profile-signout" onClick={onSignOut}>
              <LogOut />
              <span>Sign out</span>
            </button>
          </section>
        </>
      )}
    </div>
  );
}
