import * as React from "react";

import {
  YoutubeVideo,
  youtubeVideoId,
  youtubeWatchUrl,
} from "@/ui/components/prose/youtube_video/YoutubeVideo";

import EmbedLinkTag from "./EmbedLinkTag";

/**
 * `[youtube]id[/youtube]`, or the site's `[video]`, as a video that plays on click. Anything but a
 * video id is a link or text, as `EmbedLinkTag` draws it. As HTML, which can't wait for a click, a
 * video is a link to it.
 */
class YoutubeTag extends EmbedLinkTag {
  public toHTML(): string[] {
    const id = youtubeVideoId(this.renderer.strip(this.getContent(true)));

    if (!id) {
      return [this.getContent()];
    }

    const href = youtubeWatchUrl(id);
    return [`<a href="${href}">${href}</a>`];
  }

  public toReact() {
    const id = youtubeVideoId(this.renderer.strip(this.getContent(true)));

    if (!id) {
      return super.toReact();
    }

    return <YoutubeVideo videoId={id} />;
  }
}

export default YoutubeTag;
