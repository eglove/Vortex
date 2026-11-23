import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import { Icon } from "@/ui/components/icon/Icon";
import { TypographyLink } from "@/ui/components/typography/TypographyLink";

/** What a YouTube video id looks like: 11 of letters, digits, `-` and `_`. */
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

/** `raw` if it's a YouTube video id, so it can't reach another page or add player options. */
export const youtubeVideoId = (raw: string | undefined): string | undefined => {
  const id = raw?.trim();
  return id && VIDEO_ID.test(id) ? id : undefined;
};

/** The video's page on YouTube. */
export const youtubeWatchUrl = (id: string) =>
  `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;

interface IYoutubeVideoProps {
  /** The video's id, which must pass `youtubeVideoId`. */
  videoId: string;
}

/**
 * A YouTube video in prose: its thumbnail with a play button, then the player once that's clicked,
 * so nothing but the thumbnail loads from YouTube until then. The thumbnail is the one image prose
 * loads from outside Nexus Mods. The player is sandboxed with no pop-ups or navigation, so its own
 * links do nothing, and the link under it opens the video on YouTube instead.
 */
export const YoutubeVideo = ({ videoId }: IYoutubeVideoProps) => {
  const { t } = useTranslation();
  const [isPlaying, setPlaying] = useState(false);
  const id = encodeURIComponent(videoId);

  return (
    <span className="nxm-prose-video block max-w-160" data-testid="youtube-video">
      <span className="relative block aspect-video overflow-hidden rounded-sm bg-surface-low">
        {isPlaying ? (
          <iframe
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            className="size-full border-0"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-presentation"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={t("YouTube video player")}
          />
        ) : (
          <button
            aria-label={t("Play video")}
            className="group block size-full cursor-pointer"
            data-testid="youtube-video-play"
            type="button"
            onClick={() => setPlaying(true)}
          >
            <img
              alt=""
              className="size-full object-cover"
              referrerPolicy="no-referrer"
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            />

            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex rounded-full bg-translucent-dark-700 p-3 text-neutral-strong transition-colors group-hover:bg-primary-strong">
                <Icon name="play_arrow" size="xl" />
              </span>
            </span>
          </button>
        )}
      </span>

      <span className="mt-1 flex justify-end">
        <TypographyLink
          appearance="moderate"
          data-testid="youtube-video-open"
          rightIcon="open_in_new"
          typographyType="body-sm"
          variant="primary"
          onClick={() => window.api.shell.openUrl(youtubeWatchUrl(videoId))}
        >
          {t("Open on YouTube")}
        </TypographyLink>
      </span>
    </span>
  );
};
