import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Mags } from "@/components/brand/Mags";
import { site } from "@/config";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="content" className="bg-swoop">
      <div className="container-page grid min-h-svh grid-rows-[auto_1fr] py-6">
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="flex min-h-11 w-fit items-center rounded-xl"
        >
          <Logo className="h-9 w-auto" />
        </Link>
        <div className="grid items-center gap-x-10 gap-y-6 py-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="max-md:order-2">
            <p className="text-lead font-semibold">Page not found (404)</p>
            <h1 className="mt-3 text-mega">This page is away today.</h1>
            <Link href="/" className="btn mt-9" data-tone="white">
              <span className="btn-face">Back to class</span>
            </Link>
          </div>
          <Mags
            mood="confused"
            label="Mags the magpie, looking confused"
            className="max-w-56 md:max-w-none"
          />
        </div>
      </div>
    </main>
  );
}
