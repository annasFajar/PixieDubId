import { ADS_WARNING_STORAGE_KEY, SpacingClasses } from "@/utils/constants";
import { siteConfig } from "@/config/site";
import useBreakpoints from "@/hooks/useBreakpoints";
import { cn } from "@/utils/helpers";
import { mutateMovieTitle } from "@/utils/movies";
import { getMoviePlayers } from "@/utils/players";
import { Button, Card, Skeleton, Spinner } from "@heroui/react";
import { useDisclosure, useDocumentTitle, useIdle, useLocalStorage } from "@mantine/hooks";
import dynamic from "next/dynamic";
import { parseAsInteger, useQueryState } from "nuqs";
import { useEffect, useMemo, useState } from "react";
import { MovieDetails } from "tmdb-ts/dist/types/movies";
import { usePlayerEvents } from "@/hooks/usePlayerEvents";
import { Youtube } from "@/utils/icons";
import useEmbedCheck from "@/hooks/useEmbedCheck";
const AdsWarning = dynamic(() => import("@/components/ui/overlay/AdsWarning"));
const MoviePlayerHeader = dynamic(() => import("./Header"));
const MoviePlayerSourceSelection = dynamic(() => import("./SourceSelection"));

interface MoviePlayerProps {
  movie: MovieDetails;
  startAt?: number;
}

const MoviePlayer: React.FC<MoviePlayerProps> = ({ movie, startAt }) => {
  const [seen] = useLocalStorage<boolean>({
    key: ADS_WARNING_STORAGE_KEY,
    getInitialValueInEffect: false,
  });

  const players = getMoviePlayers(movie.id, startAt);
  const title = mutateMovieTitle(movie);
  const idle = useIdle(3000);
  const { mobile } = useBreakpoints();
  const [opened, handlers] = useDisclosure(false);
  const [selectedSource, setSelectedSource] = useQueryState<number>(
    "src",
    parseAsInteger.withDefault(0),
  );

  usePlayerEvents({ saveHistory: true });
  useDocumentTitle(`Play ${title} | ${siteConfig.name}`);

  const PLAYER = useMemo(() => players[selectedSource] || players[0], [players, selectedSource]);

  const { embedAllowed, isPending: isCheckingEmbed } = useEmbedCheck(movie.mainSource);
  // const embedAllowed = useEmbedCheck(movie.mainSource);
  return (
    <>
      <AdsWarning />

      <div className={cn("relative", SpacingClasses.reset)}>
        <MoviePlayerHeader
          id={movie.id}
          movieName={title}
          onOpenSource={handlers.open}
          hidden={idle && !mobile}
        />
        <Card shadow="md" radius="none" className="relative h-screen">
          <Skeleton className="absolute h-full w-full" />
            {seen && (
              isCheckingEmbed ? (
                // Loading — cek dulu
                <div className="z-10 flex h-full items-center justify-center">
                  <Spinner size="lg" />
                </div>
              ) : embedAllowed ? (
                <iframe
                  allowFullScreen
                  key={movie.id}
                  src={`https://www.youtube.com/embed/${movie.mainSource}`}
                  className={cn("z-10 h-full w-full", { "pointer-events-none": idle && !mobile })}
                />
              ) : (
                <div className="z-10 flex h-full flex-col items-center justify-center gap-4">
                  <p className="text-foreground-500 text-sm">Video tidak tersedia untuk ditonton di sini.</p>
                  <Button
                    as="a"
                    href={`https://www.youtube.com/watch?v=${movie.mainSource}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="danger"
                    variant="shadow"
                    startContent={<Youtube size={20} />}
                  >
                    Tonton di YouTube
                  </Button>
                </div>
              )
            )}
        </Card>
      </div>

      {/* <MoviePlayerSourceSelection
        opened={opened}
        onClose={handlers.close}
        players={players}
        selectedSource={selectedSource}
        setSelectedSource={setSelectedSource}
        
      /> */}
    </>
  );
};

MoviePlayer.displayName = "MoviePlayer";

export default MoviePlayer;
