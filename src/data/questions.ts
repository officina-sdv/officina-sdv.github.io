// SPDX-FileCopyrightText: 2026 The Officina SDV Authors
// SPDX-License-Identifier: Apache-2.0
// The questions on the home page: what teams at vehicle makers and suppliers ask first, each with
// a short answer. An answer says "planned" for whatever is not built yet. The same text is given to
// search engines as structured data, so answers are plain text; `more` is the page to read next.
export interface Question {
  q: string;
  a: string;
  more?: { label: string; href: string };
}

export const questions: Question[] = [
  {
    q: 'How do we find integration bugs before the software reaches the test bench?',
    a: 'By integrating on every pull request instead of at the end. The target pipeline builds each change, starts virtual ECUs and runs a scenario in simulation before any bench is used. That pipeline is planned; what exists today is the lab platform it runs on.',
    more: { label: 'Workflows and the test ladder', href: '/how-it-works/workflows/' },
  },
  {
    q: 'Can hardware-in-the-loop tests run on every pull request?',
    a: 'That is the design. A job leases a bench, flashes the ECU, runs the scenario and frees the bench, so a few rigs serve many teams without a booking sheet. A passing virtual result never counts as a hardware result. Bench leasing is planned.',
    more: { label: 'Hardware in the loop', href: '/how-it-works/hardware-in-the-loop/' },
  },
  {
    q: 'How do we stop collecting safety and cybersecurity evidence by hand?',
    a: 'Every run links requirement, test, result and artefacts and writes them to write-once storage, so the evidence is a by-product of daily work. Today each lab installation already leaves such a record; evidence for pipeline runs is planned. The safety argument stays with you.',
    more: { label: 'Evidence', href: '/how-it-works/evidence/' },
  },
  {
    q: 'We are adopting Eclipse S-CORE. What do we still have to build around it?',
    a: 'The factory: builds for every target, integration tests, virtual ECUs, traceability gates and signed releases. Officina SDV is made to be that factory, shared instead of rebuilt by each company. Build and integration of S-CORE is planned; two small S-CORE samples already build and test in the open.',
    more: { label: 'Build and integration', href: '/how-it-works/build/' },
  },
  {
    q: 'How would we validate an ADAS function such as cruise control?',
    a: 'The first example shows one way. A recorded drive is replayed into the Linux build and the QNX 8.0 build of a cruise-control component, in an emulator and on a Raspberry Pi 5, and a comparator gives pass, fail or invalid. Scenarios in closed-loop simulation are planned.',
    more: { label: 'Cruise control on QNX 8.0, checked by replay', href: '/examples/driver-assistance/cruise-control-qnx-replay/' },
  },
  {
    q: 'Can we test QNX, Linux and Android together without the target board?',
    a: 'The platform is designed to start virtual targets for a job: QNX in an emulator, Android Automotive as virtual machines, virtual ECUs for S-CORE, and to force a guest to fail so the reaction can be checked. Virtual targets are planned; QNX 8.0 in an emulator runs in the first example.',
    more: { label: 'Simulation', href: '/how-it-works/simulation/' },
  },
  {
    q: 'Can the whole pipeline run on our own premises?',
    a: 'Yes. Officina SDV installs on your own servers, next to your test lab, and uses only open interfaces: Kubernetes, S3, OIDC and OCI. Code and review stay on GitHub; the heavy work runs inside your network and reports back as a check. The GitHub connection is planned.',
    more: { label: 'GitHub integration', href: '/how-it-works/github/' },
  },
  {
    q: 'How do a vehicle maker and its suppliers work on one platform without exposing their code?',
    a: 'Each company runs its own installation. The design separates tenants, accepts only signed deliveries and exchanges evidence between installations, so a supplier proves what was tested without handing over source code. This part is planned.',
    more: { label: 'Core and security', href: '/how-it-works/core/' },
  },
  {
    q: 'Do we have to buy commercial tools to use it?',
    a: 'No. Every component Officina SDV ships is open source, and none is mandatory to buy. Tools you already own, such as a QNX licence, plug in as your own. Officina SDV does not include QNX software or licences.',
    more: { label: 'Reference stack', href: '/how-it-works/reference-stack/' },
  },
  {
    q: 'What works today, and how do we start?',
    a: 'One deployer container installs a three-server lab from bare operating systems: Kubernetes, registry, secret store, single sign-on and workflow engine, ending with 16 smoke checks and a write-once record. It is being validated on a test lab before its first release. Start with the deployment guide, or talk to us about a pilot.',
    more: { label: 'Deployment guide', href: '/docs/deployment_guide/' },
  },
];
