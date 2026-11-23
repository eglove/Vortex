import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { YoutubeVideo, youtubeVideoId } from "./YoutubeVideo";

const openUrl = vi.fn();

describe("youtubeVideoId", () => {
  it("takes an 11 character id, trimmed", () => {
    expect(youtubeVideoId(" dQw4w9WgXcQ ")).toBe("dQw4w9WgXcQ");
    expect(youtubeVideoId("a-b_c-d_e-f")).toBe("a-b_c-d_e-f");
  });

  it.each([
    undefined,
    "",
    "abc123",
    "dQw4w9WgXcQ?autoplay=1",
    "dQw4w9WgXcQ&list=x",
    "../../watch",
    'dQw4w9WgXc"',
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  ])("refuses %s", (raw) => {
    expect(youtubeVideoId(raw)).toBeUndefined();
  });
});

describe("YoutubeVideo", () => {
  beforeEach(() => {
    openUrl.mockReset();
    vi.stubGlobal("api", { ...window.api, shell: { openUrl } });
  });

  it("shows only the thumbnail until it's played", () => {
    const { container } = render(<YoutubeVideo videoId="dQw4w9WgXcQ" />);

    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    );
    expect(container.querySelector("img")).toHaveAttribute("referrerpolicy", "no-referrer");
  });

  it("loads the player, sandboxed without pop-ups or navigation, once it's played", async () => {
    const { container } = render(<YoutubeVideo videoId="dQw4w9WgXcQ" />);

    await userEvent.click(screen.getByTestId("youtube-video-play"));

    const player = container.querySelector("iframe");
    expect(container.querySelector("img")).toBeNull();
    expect(player).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    );
    expect(player).toHaveAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation");
  });

  it("opens the video on YouTube", async () => {
    render(<YoutubeVideo videoId="dQw4w9WgXcQ" />);

    await userEvent.click(screen.getByTestId("youtube-video-open"));

    expect(openUrl).toHaveBeenCalledWith("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  });
});
