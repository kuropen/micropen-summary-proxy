/*!
 * MICROPEN summary proxy
 * Copyright (C) 2026 Kuropen. Licensed under the Boost Software License 1.0 (BSL-1.0)
 */

import { SummalyPlugin } from "@misskey-dev/summaly";
import { getOEmbedPlayer, OEmbedRichResponse } from "./oembed";

export default {
    test: (url: URL) => url.hostname === 'open.spotify.com',
    async summarize(url) {
        console.log('Custom Spotify plugin is used')
        const oEmbedUrl = new URL('https://open.spotify.com/oembed')
        oEmbedUrl.searchParams.set('url', url.toString())

        const oEmbedResponse = await fetch(oEmbedUrl, {
            method: 'GET',
        })

        if (!oEmbedResponse.ok) {
            throw new Error('fetch failed')
        }

        const responseJson: OEmbedRichResponse = await oEmbedResponse.json()
        const player = await getOEmbedPlayer(responseJson)

        return {
            title: responseJson.title?.trim() || null,
            icon: 'https://developer-assets.spotifycdn.com/images/favicon.ico',
            description: '',
            thumbnail: responseJson.thumbnail_url?.trim() || null,
            sitename: 'Spotify',
            thumbnailStyle: "summary_large_image",
            activityPub: null,
            fediverseCreator: null,
            sensitive: false,
            player,
        }
    },
} satisfies SummalyPlugin;
