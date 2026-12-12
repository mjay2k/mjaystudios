import { notFound } from 'next/navigation';

/* Anything under the site that is not a real page lands here and gets the
   Kentucky Dom 404 instead of the portfolio's. */
export default function Missing() {
  notFound();
}
