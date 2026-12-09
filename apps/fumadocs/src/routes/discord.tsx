import { createFileRoute } from '@tanstack/react-router';
import { useEffect } from 'react';

const DISCORD_INVITE = 'https://discord.gg/MwChEHnAbh';

export const Route = createFileRoute('/discord')({
  component: DiscordRedirect,
  head: () => ({
    meta: [
      { title: 'SteelMC Discord' },
      { httpEquiv: 'refresh', content: `0; url=${DISCORD_INVITE}` },
    ],
  }),
});

function DiscordRedirect() {
  useEffect(() => {
    window.location.replace(DISCORD_INVITE);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center p-6 text-center">
      <p className="text-sm text-teal-700 dark:text-white/70">
        Redirecting to{' '}
        <a href={DISCORD_INVITE} className="underline text-emerald-600 dark:text-emerald-400">
          SteelMC Discord
        </a>
        ...
      </p>
    </main>
  );
}
