"use client";

import { useQuery } from "@tanstack/react-query";

const useEmbedCheck = (youtubeKey?: string) => {
    const { data: embedAllowed, isPending } = useQuery({
        queryFn: () =>
        fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${youtubeKey}&format=json`)
            .then(res => res.ok)
            .catch(() => false),
        queryKey: ["embed-check", youtubeKey],
        enabled: !!youtubeKey,
        staleTime: 1000 * 60 * 60 * 24,
        retry: false,
    });

    if (!youtubeKey) return { embedAllowed: false, isPending: false };
    return { embedAllowed: embedAllowed ?? false, isPending };
};

export default useEmbedCheck;