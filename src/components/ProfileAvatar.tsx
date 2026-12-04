import { useState, type ReactNode } from "react";
import { safeHttpUrl } from "../lib/security";
import type { Profile } from "../types";

export function ProfileAvatar({
  profile,
  className,
  children,
}: {
  profile?: Profile;
  className: string;
  children?: ReactNode;
}) {
  const custom = safeHttpUrl(profile?.avatarUrl);
  const catalog = safeHttpUrl(profile?.avatarCatalogUrl);
  const initial = Array.from(profile?.name.trim() ?? "")[0]?.toUpperCase() || "N";

  return (
    <span
      className={className}
      style={{ background: profile?.avatarColorHex || "#58616b" }}
    >
      <AvatarImage
        key={JSON.stringify([custom, catalog])}
        primary={custom ?? catalog}
        fallback={custom !== catalog && custom ? catalog : null}
        initial={initial}
      />
      {children}
    </span>
  );
}

function AvatarImage({
  primary,
  fallback,
  initial,
}: {
  primary: string | null;
  fallback: string | null;
  initial: string;
}) {
  const [attempt, setAttempt] = useState(0);
  const url = attempt === 0 ? primary : attempt === 1 ? fallback : null;

  return url ? (
    <img key={url} src={url} alt="" onError={() => setAttempt(attempt + 1)} />
  ) : (
    <b aria-hidden="true">{initial}</b>
  );
}
