import { CircleUserRound } from "lucide-react";
import { useState } from "react";

// Falls back to the icon when there is no photo or it cannot be loaded.
export const AccountPhoto = ({ url }: { url: string | null }) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (!url || url === failedUrl) return <CircleUserRound className="h-6 w-6" aria-hidden="true" />;

  return (
    <img
      src={url}
      alt=""
      // Google refuses some photo requests that name the page they come from.
      referrerPolicy="no-referrer"
      onError={() => setFailedUrl(url)}
      className="h-8 w-8 rounded-full object-cover"
    />
  );
};
