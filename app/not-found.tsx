import { assetPath } from "./lib/site";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center text-white">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <a className="underline underline-offset-4" href={assetPath("/")}>
        Back to home
      </a>
    </main>
  );
}
