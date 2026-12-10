
export default function AccessibilityBar() {
  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-xs">
        <div className="flex items-center gap-4">
          <a href="#main-content" className="hover:underline">
            ♿ Skip to Main Content
          </a>
          <span className="text-background/30">|</span>
          <span className="hidden sm:inline">
            Screen Reader Access
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button aria-label="Decrease text size">A-</button>
          <button aria-label="Default text size">A</button>
          <button aria-label="Increase text size">A+</button>
          <span className="text-background/30">|</span>
          <button>◎ English⌄</button>
          <a href="#footer">Help</a>
        </div>
      </div>
    </div>
  );
}
