import { ReactElement } from 'react';

export interface CustomError {
  status: number;
  title: string;
  subTitle: string | ReactElement;
}

export const INVALID_CONFIG_ERROR: CustomError = {
  status: 500,
  title: 'Invalid configuration',
  subTitle: (
    <p>
      Please provide a valid configuration in <code>gitprofile.config.ts</code>.
    </p>
  ),
};

export const setTooManyRequestError = (resetTime: string): CustomError => {
  return {
    status: 429,
    title: 'Too many requests',
    subTitle: (
      <p>
        The GitHub API{' '}
        <a
          href="https://developer.github.com/v3/rate_limit/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          rate limit
        </a>
        {' '}has been reached. Please try again {resetTime || 'later'}.
      </p>
    ),
  };
};

export const INVALID_GITHUB_USERNAME_ERROR: CustomError = {
  status: 404,
  title: 'Invalid GitHub username',
  subTitle: (
    <p>
      Please provide a valid GitHub username in{' '}
      <code>gitprofile.config.ts</code>.
    </p>
  ),
};

export const GENERIC_ERROR: CustomError = {
  status: 500,
  title: 'Oops!',
  subTitle: 'Something went wrong.',
};
