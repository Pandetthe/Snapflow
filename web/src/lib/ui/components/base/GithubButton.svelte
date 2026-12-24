<script lang="ts">
  import { Button } from '#lib/ui/components/index.ts';
  import githubBlack from '#lib/assets/github-black.svg';
  import githubWhite from '#lib/assets/github-white.svg';
  import { cn } from '#lib/ui/utils.ts';

  interface Props {
    href?: string;
    class?: string;
  }

  let { href = 'https://github.com/pandetthe/Snapflow', class: className = '' }: Props = $props();
</script>

<Button
  {href}
  variant="outline"
  target="_blank"
  rel="noopener noreferrer"
  class={cn(
    'flex h-11 w-11 items-center justify-center rounded-full p-0 text-gray-700 dark:text-gray-400',
    className
  )}
  aria-label="GitHub Repository"
>
  <img src={githubBlack} alt="GitHub" class="h-6 w-6 dark:hidden" />
  <img src={githubWhite} alt="GitHub" class="hidden h-6 w-6 dark:block" />
</Button>
