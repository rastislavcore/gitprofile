import React from 'react';
import { FALLBACK_IMAGE } from '../../constants';
import { Profile } from '../../interfaces/profile';
import { skeleton } from '../../utils';
import LazyImage from '../lazy-image';
import { FaCheckCircle } from 'react-icons/fa';
import { LuFileKey } from 'react-icons/lu';
import type { SanitizedDonation } from '../../interfaces/sanitized-config';

interface AvatarCardProps {
  profile: Profile | null;
  loading: boolean;
  avatarRing: boolean;
  resumeFileUrl?: string;
  publicKey?: string;
  booster?: SanitizedDonation['booster'];
}

const formatBio = (bio: string): React.ReactNode => {
  // CoreID regex (now with uppercase conversion)
  const coreIDRegex = /(cb[0-9]{2}[a-f0-9]{40})@coreid/i;
  const match = bio.match(coreIDRegex);

  if (match) {
    const fullCoreID = match[1];
    const formattedCoreID = `${fullCoreID.substring(0,4).toUpperCase()}…${fullCoreID.slice(-4).toUpperCase()}@coreid`;
    const parts = bio.split(match[0]);

    return (
      <>
        {formatBio(parts[0])}
        <a
          href={`https://coreid.link/${fullCoreID}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          <FaCheckCircle className="text-primary inline-block relative -top-[1px]" size={12} />
          {formattedCoreID}
        </a>
        {formatBio(parts[1])}
      </>
    );
  }

  // Handle @mentions, $stocks, and #hashtags
  return bio.split(/(\s+)/).map((word, index) => {
    if (word.startsWith('@')) {
      const username = word.slice(1);
      return (
        <a
          key={index}
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          {word}
        </a>
      );
    }

    if (word.startsWith('$')) {
      const stock = encodeURIComponent(word);
      return (
        <a
          key={index}
          href={`https://x.com/search?q=${stock}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          {word}
        </a>
      );
    }

    if (word.startsWith('#')) {
      const hashtag = encodeURIComponent(word.slice(1));
      return (
        <a
          key={index}
          href={`https://x.com/search?q=${hashtag}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          {word}
        </a>
      );
    }

    return word;
  });
};

/**
 * Renders an AvatarCard component.
 * @param profile - The profile object.
 * @param loading - A boolean indicating if the profile is loading.
 * @param avatarRing - A boolean indicating if the avatar should have a ring.
 * @param resumeFileUrl - The URL of the resume file.
 * @param publicKey - The URL of the public key file.
 * @returns JSX element representing the AvatarCard.
 */
const AvatarCard = ({
  profile,
  loading,
  avatarRing,
  resumeFileUrl,
  publicKey,
  booster,
}: AvatarCardProps) => {
  const boosterUrl = booster &&
    `https://coreport.net/link?${new URLSearchParams({
      currency: booster.currencies,
      id: booster.coreid,
      type: 'booster',
      amount: '2',
      settle: 'usdx',
      name: booster.name || profile?.name || 'Support',
      desc: booster.description || 'Donation',
      blo: '1',
    })}`;

  return (
    <div className="card shadow-lg bg-base-100">
      <div className="grid place-items-center py-8">
        {loading || !profile ? (
          <div className="avatar opacity-90">
            <div className="mb-8 rounded-full w-32 h-32">
              <>{skeleton({
                widthCls: 'w-full',
                heightCls: 'h-full',
                shape: '',
              })}</>
            </div>
          </div>
        ) : (
          <div className="avatar opacity-90">
            <div
              className="mb-8 w-32 h-32"
            >
              {
                <LazyImage
                  src={profile.avatar ? profile.avatar : FALLBACK_IMAGE}
                  alt={profile.name}
                  className={`rounded-full ${avatarRing ? 'ring-3 ring-primary ring-offset-base-100 ring-offset-2' : ''}`}
                  placeholder={<>{skeleton({
                    widthCls: 'w-full',
                    heightCls: 'h-full',
                    shape: '',
                  })}</>}
                />
              }
            </div>
          </div>
        )}
        <div className="text-center mx-auto px-8">
          <h5 className="font-bold text-2xl">
            {loading || !profile ? (
              <>{skeleton({ widthCls: 'w-48', heightCls: 'h-8' })}</>
            ) : (
              <span className="text-base-content opacity-70">
                {profile.name}
              </span>
            )}
          </h5>
          <div className="mt-3 text-base-content/60 font-mono whitespace-pre-wrap text-sm">
            {loading || !profile ? (
              <>{skeleton({ widthCls: 'w-48', heightCls: 'h-5' })}</>
            ) : (
              formatBio(profile.bio || '')
            )}
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2 items-center mt-6 px-4">
          {resumeFileUrl &&
            (loading ? (
              <div>
                <>{skeleton({ widthCls: 'w-40', heightCls: 'h-8' })}</>
              </div>
            ) : (
              <a
                href={resumeFileUrl}
                target="_blank"
                className="btn btn-outline btn-sm text-xs rounded-lg"
                download
                rel="noreferrer"
              >
                Download resume
              </a>
            ))}
          {publicKey &&
            (loading ? (
              <div>
                <>{skeleton({ widthCls: 'w-40', heightCls: 'h-8' })}</>
              </div>
            ) : (
              <a
                href={publicKey}
					type="application/pgp-keys"
                target="_blank"
                className="btn public-key-button"
                download
                rel="noreferrer"
              >
                <LuFileKey aria-hidden="true" size={20} className="shrink-0" />
                <span>Public key</span>
              </a>
            ))}
          {boosterUrl &&
            (loading ? (
              <div>{skeleton({ widthCls: 'w-40', heightCls: 'h-10' })}</div>
            ) : (
              <a
                href={boosterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full no-underline py-1.5 ps-1.5 pe-5 text-base font-semibold shadow-md transition-colors bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:text-white dark:hover:bg-blue-400 box-border"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 p-1 ring-1 ring-blue-200/80 dark:bg-sky-200 dark:ring-blue-300/60">
                  <img src="https://corecdn.info/mark/48/coreport.svg" alt="" width="20" height="20" className="block h-5 w-5" />
                </span>
                <span className="isolate text-start">Boost · US$2.00</span>
              </a>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AvatarCard;
