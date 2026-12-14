import { Link } from 'react-router-dom';
import VerseOfTheDay from '@/components/VerseOfTheDay';
import { Image } from '@/components/ui/image';
import ThemeToggle from '@/components/ThemeToggle';

const LOGO = '/media/57f3a7272_generated_image.png';

// Public home page for visitors who are not logged in. Shows the verse of the day and links to log in or sign up.
export default function Welcome() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border/70 bg-background/85">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <Image src={LOGO} alt="ScripturePath" fittingType="fit" className="h-8 w-8 object-contain" />
            <span className="font-heading text-[19px] tracking-tight">ScripturePath</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/login"
              className="rounded-full px-4 py-2 text-[14px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-primary px-4 py-2 text-[14px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Create account
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1180px] flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <VerseOfTheDay randomEachVisit />
        <p className="mt-8 text-center text-[15px] text-muted-foreground">
          Log in or create an account to start a study, keep a journal, and join a group.
        </p>
      </main>
    </div>
  );
}
