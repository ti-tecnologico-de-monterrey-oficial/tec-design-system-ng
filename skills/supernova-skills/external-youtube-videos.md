---
name: applying-bamboo-external-youtube-videos
description: Applies the Bamboo pattern for external YouTube videos. Use it when designing, reviewing, or implementing an embedded video or a related video collection that people can watch without leaving the product.
---

# Applying the Bamboo Pattern for External YouTube Videos

## Source of truth

Consult the official pattern before making decisions:
https://bamboo.tec.mx/latest/patterns/uso-de-videos-externos-youtube/descripcion-general-JJnhWCrG

If this skill and the official page differ, follow the official page.

## Scope

Use this pattern to show YouTube tutorials, training, documentation, or supporting material inside a product screen, including related videos that people can switch between without leaving that screen.

Do not use it for:
- Videos hosted within the platform rather than an external service.
- Playback requiring custom controls or functionality unsupported by the YouTube iframe.
- Experiences whose only purpose is directing people to a YouTube channel rather than playing videos in the application.

## Procedure

1. Embed YouTube playback in an iframe so people can watch the content without leaving the application.
2. For multiple videos, represent each available video with a Container button and provide one shared player for the selected video.
3. Update the content of the same iframe when another video is selected. Keep a single player instance throughout navigation rather than creating a player for each list item.
4. On web, use two columns: the Container button list on the left and the player on the right. Preserve the screen structure when switching videos.
5. Keep a consistent aspect ratio across videos.
6. On mobile, place the video list above the player or use an equivalent arrangement that supports vertical navigation. Let the iframe occupy the available screen width while preserving its aspect ratio.
7. Update the existing player on mobile without creating new views.
8. Use Container button and iframe according to their current Bamboo documentation. Do not invent component properties or a numerical aspect ratio not provided by the pattern.

## Avoid

- Offering YouTube links as the only access when content should play inside the application.
- Opening a new tab for each video in the collection.
- Embedding a separate iframe beneath every list item.
- Mixing different video-navigation patterns within one screen.
- Changing screen structure or creating new views when selecting another video.

## Final checklist

Verify that:
- Videos play inside the application through an iframe.
- Collections use Container buttons and a single shared player.
- Selecting another video updates the existing iframe.
- Web places the list on the left and the player on the right.
- Mobile supports vertical navigation and preserves the player's aspect ratio at the available width.
- Video presentation and navigation remain consistent.

At the end of an implementation or review, briefly summarize how videos are selected and how the single player adapts between web and mobile.
