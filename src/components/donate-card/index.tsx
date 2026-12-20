import { useEffect, useMemo } from 'react';
import { skeleton } from '../../utils';

const misskeyEmbedScriptsLoaded = new Set<string>();

const misskeyIframeColorScheme = (
  mode: 'auto' | 'light' | 'dark',
): React.CSSProperties['colorScheme'] => {
  switch (mode) {
    case 'light':
      return 'only light';
    case 'dark':
      return 'only dark';
    default:
      return 'light dark';
  }
};

const DonateCard = ({
  embed,
  username,
  fediverseHost,
  misskeyUserId,
  embedColorScheme,
  loading,
}: {
  embed: 'github' | 'fediverse';
  username: string;
  fediverseHost?: string;
  misskeyUserId?: string;
  embedColorScheme: 'auto' | 'light' | 'dark';
  loading: boolean;
}) => {
  const misskeyEmbedId = useMemo(
    () => `v1_${crypto.randomUUID().replace(/-/g, '')}`,
    [],
  );

  useEffect(() => {
    if (embed !== 'fediverse' || !fediverseHost) return;
    const src = `https://${fediverseHost}/embed.js`;
    if (misskeyEmbedScriptsLoaded.has(src)) return;
    misskeyEmbedScriptsLoaded.add(src);
    const script = document.createElement('script');
    script.defer = true;
    script.src = src;
    document.body.appendChild(script);
  }, [embed, fediverseHost]);

  return (
    <div className="card compact bg-base-100 shadow-sm">
      <div className="p-4 bg-base-100 text-base-content">
        {embed === 'fediverse' && (
          <h5 className="card-title mb-4 text-base-content opacity-70">Fediverse</h5>
        )}
        {loading ? (
          skeleton({ widthCls: 'w-full', heightCls: 'h-40' })
        ) : (
          <>
            {embed === 'github' && (
              <iframe
                src={`https://github.com/sponsors/${username}/card`}
                title={`Sponsor ${username}`}
                className="w-full md:h-40 lg:h-48 rounded-lg"
                style={{
                  border: 0,
                  backgroundColor: 'inherit',
                  color: 'inherit',
                }}
                // @ts-ignore GitHub Sponsors card embed attribute
                allowtransparency="true"
              />
            )}
            {embed === 'fediverse' &&
              fediverseHost &&
              misskeyUserId && (
                <iframe
                  src={`https://${fediverseHost}/embed/user-timeline/${misskeyUserId}`}
                  data-misskey-embed-id={misskeyEmbedId}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Fediverse timeline"
                  className="rounded-lg mx-auto block"
                  style={{
                    border: 'none',
                    width: '100%',
                    maxWidth: '500px',
                    height: '300px',
                    colorScheme: misskeyIframeColorScheme(embedColorScheme),
                  }}
                />
              )}
          </>
        )}
      </div>
    </div>
  );
};

export default DonateCard;
