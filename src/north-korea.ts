/*!
 * MICROPEN summary proxy
 * Copyright (C) 2026 Kuropen. Licensed under the Boost Software License 1.0 (BSL-1.0)
 */

import { defineSummalyPlugin } from "@misskey-dev/summaly/plugin";

// This plugin is to deny summarization of pages under North Korean TLD
export default defineSummalyPlugin({
    name: 'micropen-block-north-korea',
    test: (url: URL) => url.hostname.endsWith('.kp'),
    async summarize() {
        throw new Error('North Korean TLD is blocked')
    },
});
