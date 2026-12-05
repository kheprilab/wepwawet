export interface PullRequestCommit {
  sha: string;
  message: string;
  authorName: string;
  authorEmail: string;
}

export interface PullRequestInput {
  author: string;
  body: string | null | undefined;
  commits: PullRequestCommit[];
  headRef?: string;
}

export function findAttribution(text: string | null | undefined): string[];
export function checkCommitMessage(message: string): string[];
export function hasSignoff(message: string, name: string, email: string): boolean;
export function checkPullRequest(input: PullRequestInput): string[];
