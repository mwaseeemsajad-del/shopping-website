import Form from "next/form";
import { Search } from "lucide-react";

/** Submits to /search?keyword=… (client navigation via next/form, works without JS too). */
export function SearchBar({ placeholder = "Sign up and get 100% off on your first order" }: { placeholder?: string }) {
  return (
    <Form
      action="/search"
      role="search"
      className="flex h-10 w-full items-center rounded-xs bg-white p-[3px] shadow-card has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-white"
    >
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      <input
        id="site-search"
        name="keyword"
        type="search"
        placeholder={placeholder}
        autoComplete="off"
        className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-base text-ink placeholder:text-ink-3 focus-visible:outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="grid h-full w-12 shrink-0 place-items-center rounded-xs bg-brand-strong text-white transition-colors duration-100 hover:bg-brand-deep focus-visible:outline-none sm:w-16"
      >
        <Search className="size-4" aria-hidden="true" />
      </button>
    </Form>
  );
}
