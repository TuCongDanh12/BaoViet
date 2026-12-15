import { MessageCircle, MessagesSquare, Phone } from "lucide-react";
import { normalizeExternalHref, normalizePhoneHref } from "@/lib/sanitize";
import type { SiteSettings } from "@/types/cms";

interface FloatingActionsProps {
  settings: SiteSettings;
}

export function FloatingActions({ settings }: FloatingActionsProps) {
  const phoneHref = normalizePhoneHref(settings.phone_number);
  const zaloHref = normalizeExternalHref(settings.zalo_link);
  const messengerHref = normalizeExternalHref(settings.messenger_link);

  if (!phoneHref && !zaloHref && !messengerHref) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5">
      {zaloHref && (
        <a
          href={zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Zalo"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#005BAA] text-white shadow-lg ring-2 ring-white transition hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      )}
      {messengerHref && (
        <a
          href={messengerHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Messenger"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0084FF] text-white shadow-lg ring-2 ring-white transition hover:scale-105"
        >
          <MessagesSquare className="h-5 w-5" />
        </a>
      )}
      {phoneHref && (
        <a
          href={phoneHref}
          aria-label="Gọi điện thoại"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDB913] text-[#003366] shadow-lg ring-2 ring-white transition hover:scale-105"
        >
          <Phone className="h-5 w-5" />
        </a>
      )}
    </div>
  );
}
