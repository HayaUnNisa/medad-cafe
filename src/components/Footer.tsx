export default function Footer() {
  return (
    <footer className="bg-espresso-950 py-10 text-sand-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <p className="font-display text-xl text-sand-50">
          MEDAD <span className="text-sm font-body font-light">مداد</span>
        </p>
        <p className="text-xs uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} MEDAD Café. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
