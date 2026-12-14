// SPDX-FileCopyrightText: 2026 The Officina SDV Authors
// SPDX-License-Identifier: Apache-2.0
// The examples album: one entry per example, newest first, and the vehicle domains they belong to.
// A new example is a page under src/content/docs/examples/<domain>/ plus one entry here.
import type { ImageMetadata } from 'astro';
import cruiseThumb from '../assets/examples/cruise-control-qnx/report-pass.png';

export interface Domain {
  slug: string;
  name: string;
  blurb: string;
}
export interface Example {
  href: string;
  domain: string;
  title: string;
  summary: string;
  kind: string;
  date: string;
  tags: string[];
  verdicts: ('pass' | 'fail' | 'invalid')[];
  thumb: ImageMetadata;
  thumbAlt: string;
}

export const domains: Domain[] = [
  { slug: 'driver-assistance', name: 'Driver assistance', blurb: 'Functions that help the driver control speed, distance and lane.' },
];

export const examples: Example[] = [
  {
    href: '/examples/driver-assistance/cruise-control-qnx-replay/',
    domain: 'driver-assistance',
    title: 'Cruise control on QNX 8.0, checked by replay',
    summary: 'A cruise-control component built from one source commit for Linux and QNX 8.0. Recorded drives are replayed into both builds, in QEMU and on a Raspberry Pi 5, and a comparator gives the verdict.',
    kind: 'Technical report',
    date: 'December 2026',
    tags: ['QNX 8.0', 'Eclipse S-CORE', 'QEMU', 'Raspberry Pi 5'],
    verdicts: ['pass', 'fail', 'invalid'],
    thumb: cruiseThumb,
    thumbAlt: 'The report of a run that passed: Run: PASS.',
  },
];

export const PAGE_SIZE = 6;
export const domainOf = (slug: string) => domains.find((d) => d.slug === slug)!;
export const pageCount = (list: Example[]) => Math.max(1, Math.ceil(list.length / PAGE_SIZE));
export const pageOf = (list: Example[], n: number) => list.slice((n - 1) * PAGE_SIZE, n * PAGE_SIZE);
