// Global event bus — equivalent of the original `$globalClass` Nuxt plugin.
// Events used across the app:
//   header-scrolled(boolean), header-dark(boolean), toggle-form(what the enquiry is about?), form-send, form-try-send,
//   hash-target(id: a link to a section of the page already open was followed),
//   show-success-modal(boolean), scroll-stop, scroll-run, page-change, page-change-call
type Handler = (...args: any[]) => void;

class Bus {
  private handlers: Record<string, Handler[]> = {};

  on(event: string, fn: Handler) {
    (this.handlers[event] ||= []).push(fn);
    return () => this.off(event, fn);
  }

  off(event: string, fn: Handler) {
    if (this.handlers[event]) this.handlers[event] = this.handlers[event].filter((h) => h !== fn);
  }

  emit(event: string, ...args: any[]) {
    this.handlers[event]?.slice().forEach((h) => h(...args));
  }
}

export const bus = new Bus();
