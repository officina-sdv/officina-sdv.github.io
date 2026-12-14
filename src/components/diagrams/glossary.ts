// SPDX-FileCopyrightText: 2026 The Officina SDV Authors
// SPDX-License-Identifier: Apache-2.0
// One short description and one "read more" page for every block the diagrams draw, so the same
// block says the same thing in every diagram. Looked up by label, or by "label|subtitle" when one
// label means different things. Every text here restates the site's own pages; add nothing new.
export interface Entry {
  desc: string;
  href: string;
}

const HIW = '/how-it-works';
const ARCH = `${HIW}/architecture`;
const COCKPIT = `${ARCH}/reference-cockpit/`;
const PROFILES = `${ARCH}/deployment-profiles/`;
const DOCS_COMPONENTS = '/docs/reference/components/';

const g: Record<string, Entry> = {
  // Officina SDV components.
  'officina-relay': { desc: 'The GitHub adapter inside your network: pull-request events in, checks and merge-queue results out. Outbound only.', href: `${HIW}/github/` },
  'officina-switchboard': { desc: 'The API every job goes through: catalog, submit, logs, artefacts, and a role check on every request.', href: `${HIW}/core/` },
  'officina-patchbay': { desc: 'Enables and disables mods, resolves their dependencies and pins their revisions.', href: `${HIW}/core/` },
  'officina-ledger': { desc: 'The evidence index and write-once store: requirement, test, result and artefacts, with an attestation per step.', href: `${HIW}/evidence/` },
  'officina-forge': { desc: 'Build, integration, tests, gates and releases for Eclipse S-CORE.', href: `${HIW}/build/` },
  'officina-shells': { desc: 'Virtual ECUs: S-CORE images, QNX in QEMU, the QNX Hypervisor and Cuttlefish.', href: `${HIW}/simulation/` },
  'officina-jack-in': { desc: 'Plugs virtual and physical ECUs into a simulated scenario, with Zenoh and SIL Kit.', href: `${HIW}/simulation/` },
  'officina-bench': { desc: 'Hardware-in-the-loop benches: inventory, leasing, flashing, time sync, bus gateways and fault injection.', href: `${HIW}/hardware-in-the-loop/` },
  'officina-mirror': { desc: 'Git, registry, package, AOSP and toolchain mirrors, so offline and air-gapped sites build the same way.', href: `${HIW}/build/` },
  'officina-stash': { desc: 'Bazel remote cache and remote execution.', href: `${HIW}/build/` },
  'officina-showroom': { desc: 'The reference cockpit: a sample mod that the factory builds and tests like any customer software.', href: COCKPIT },
  'Officina SDV': { desc: 'The factory: it takes a pull request, builds, starts virtual targets or leases a bench, runs scenarios, gives a verdict and stores the evidence.', href: `${HIW}/` },
  'Argo Workflows': { desc: 'The only workflow engine: every job runs here. GitHub Actions never becomes a second CI.', href: `${HIW}/workflows/` },
  'On-premises Kubernetes': { desc: 'Officina SDV runs on Kubernetes in your own data centre, next to your lab, using only open APIs.', href: `${HIW}/reference-stack/` },

  // GitHub.
  GitHub: { desc: 'Code, review and merge stay on GitHub. It receives only the check, a summary and links.', href: `${HIW}/github/` },
  'github.com': { desc: 'GitHub, or GitHub Enterprise Server inside your network for code that must stay in-house. The flow is the same.', href: `${HIW}/github/` },

  // Authorisation flow.
  Request: { desc: 'Every request enters through one door: a GitHub pull request, the officina command line or the portal.', href: `${HIW}/core/` },
  'Signed-in identity': { desc: 'Every user signs in once, through the identity provider. Short-lived tokens; nothing long-lived on disk.', href: `${HIW}/core/#security-controls` },
  'Allowed?': { desc: 'Every command and every job checks the caller\'s role before any work starts.', href: `${HIW}/core/#security-controls` },
  Workflow: { desc: 'The workflow comes from the template of a mod and runs in Argo Workflows.', href: `${HIW}/workflows/` },
  Refused: { desc: 'A request without the role is refused, and the refusal is recorded as an audit event.', href: `${HIW}/core/#security-controls` },

  // Admission.
  'Job submitted': { desc: 'A workflow asks to run a job.', href: `${HIW}/workflows/#admission` },
  'Quota left?': { desc: 'Kueue sets quotas, so teams share the capacity.', href: `${HIW}/workflows/#admission` },
  'Licences free?': { desc: 'Kueue admits a job only when the licences it needs are available.', href: `${HIW}/workflows/#admission` },
  Admitted: { desc: 'The job is admitted and runs on a node pool.', href: `${HIW}/workflows/#admission` },
  'Waits in the queue': { desc: 'Until capacity or licences are free, the job waits; it is not lost.', href: `${HIW}/workflows/#admission` },

  // Test ladder.
  'Build and unit': { desc: 'R0. Build pods run S-CORE, QNX and Android unit tests, on every push.', href: `${HIW}/workflows/#the-test-ladder` },
  'One virtual ECU': { desc: 'R1. QNX in QEMU, or one Android VM fed by recorded signals, on every pull request.', href: `${HIW}/workflows/#the-test-ladder` },
  'Software in loop': { desc: 'R2. X-Verse with virtual ECUs and Cuttlefish, for changes on safety paths.', href: `${HIW}/workflows/#the-test-ladder` },
  'Mixed criticality': { desc: 'R3. Multi-VM targets with hypervisor guests forced to fail, for safety changes and nightly.', href: `${HIW}/workflows/#the-test-ladder` },
  'Hardware in loop': { desc: 'R4. A bench board plus virtual targets on the bench network, for merge candidates and releases.', href: `${HIW}/hardware-in-the-loop/` },

  // Build pipeline.
  Commit: { desc: 'The commit of a pull request, cloned with a short-lived GitHub App token.', href: `${HIW}/github/` },
  'Bazel build': { desc: 'Eclipse S-CORE for Linux, QNX, AutoSD and EB corbos Linux targets, with remote cache and execution.', href: `${HIW}/build/` },
  Tests: { desc: 'Unit, integration and module tests, with virtual ECUs.', href: `${HIW}/build/` },
  Gates: { desc: 'Docs-as-code and traceability gates.', href: `${HIW}/build/` },
  'Signed release': { desc: 'Signed release bundles with a software bill of materials and provenance.', href: `${HIW}/build/` },
  Promotion: { desc: 'Tested combinations of modules are promoted.', href: `${HIW}/build/` },

  // Simulation and targets.
  'X-Verse': { desc: 'Co-simulation of the vehicle and its world; Officina SDV hosts it.', href: `${HIW}/simulation/` },
  'X-Verse|the world': { desc: 'X-Verse is the simulated world of the reference cockpit.', href: COCKPIT },
  CARLA: { desc: 'The simulated world: physics, sensors and traffic.', href: `${HIW}/simulation/` },
  'X-Verse + CARLA': { desc: 'The simulated world of the reference cockpit: physics, sensors and traffic.', href: COCKPIT },
  'Scenario runner': { desc: 'Drives the scenario in the simulated world.', href: `${HIW}/simulation/` },
  'S-CORE image': { desc: 'An Eclipse S-CORE image running as a virtual ECU.', href: `${HIW}/simulation/` },
  'QNX in QEMU': { desc: 'QNX as a virtual ECU in QEMU, or the QNX Hypervisor with its guests.', href: `${HIW}/simulation/` },
  Cuttlefish: { desc: 'Virtual Android Automotive, multi-VM.', href: `${HIW}/simulation/` },
  'Real ECU': { desc: 'The same scenario can run with a real ECU on a bench instead of a virtual one.', href: `${HIW}/hardware-in-the-loop/` },

  // Hardware in the loop.
  'Bench PC': { desc: 'The hardware-in-the-loop worker next to the boards.', href: `${HIW}/hardware-in-the-loop/` },
  'ECU board': { desc: 'The physical ECU under test: flashed with the build, wired to the bench buses.', href: `${HIW}/hardware-in-the-loop/` },
  'Time sync': { desc: 'Time synchronisation across the bench.', href: `${HIW}/hardware-in-the-loop/` },
  Available: { desc: 'The bench is free in the inventory of officina-bench.', href: `${HIW}/hardware-in-the-loop/#the-life-of-a-lease` },
  Leased: { desc: 'One pull-request job holds the bench. Runs from forks get no bench.', href: `${HIW}/hardware-in-the-loop/#the-life-of-a-lease` },
  Flashed: { desc: 'The board is flashed with the build under test.', href: `${HIW}/hardware-in-the-loop/#the-life-of-a-lease` },
  'Scenario runs': { desc: 'The scenario runs with the real ECU in the loop.', href: `${HIW}/hardware-in-the-loop/#the-life-of-a-lease` },
  Released: { desc: 'The job gives the bench back to the pool.', href: `${HIW}/hardware-in-the-loop/#the-life-of-a-lease` },

  // Evidence.
  Requirement: { desc: 'The requirement the change is tested against.', href: `${HIW}/evidence/` },
  Scenario: { desc: 'The scenario that tests it. A scenario names a rung, not a machine.', href: `${HIW}/evidence/` },
  Rung: { desc: 'Where on the test ladder it ran, from R0 to R4.', href: `${HIW}/workflows/#the-test-ladder` },
  Result: { desc: 'The verdict, with its logs and recordings.', href: `${HIW}/evidence/` },
  'Exact versions': { desc: 'The exact versions and digests of everything that ran.', href: `${HIW}/evidence/` },

  // Reference stack.
  'Delivery and workflows': { desc: 'Argo CD installs the platform by GitOps; Argo Workflows and Events run the jobs; Kueue admits them.', href: DOCS_COMPONENTS },
  Observability: { desc: 'Fluent Bit collects the audit log today; Prometheus, Loki, Tempo and Grafana are planned.', href: DOCS_COMPONENTS },
  'Identity and policy': { desc: 'Keycloak for single sign-on and roles; Kyverno for signed images and Pod Security.', href: '/docs/reference/roles/' },
  'Images and secrets': { desc: 'Harbor for signed images; OpenBao with External Secrets for secrets; cert-manager for certificates.', href: DOCS_COMPONENTS },
  'Storage and evidence': { desc: 'Rook-Ceph for block storage and S3 with object lock; CloudNativePG for databases.', href: DOCS_COMPONENTS },
  'Virtual machines': { desc: 'KubeVirt runs virtual machines as pods. Planned.', href: `${HIW}/reference-stack/` },
  'Kubernetes and network': { desc: 'RKE2 with Cilium for the network and the gateway.', href: '/docs/reference/network/' },
  Kubernetes: { desc: 'Open API: the cluster. Any conformant Kubernetes.', href: `${HIW}/reference-stack/` },
  S3: { desc: 'Open API: object storage, with object lock for evidence.', href: `${HIW}/reference-stack/` },
  OIDC: { desc: 'Open API: sign-in, through your identity provider.', href: `${HIW}/reference-stack/` },
  OCI: { desc: 'Open API: images and artefacts in a registry.', href: `${HIW}/reference-stack/` },

  // Platform layers.
  Entry: { desc: 'One front door per person: GitHub pull requests, the officina command line and the officina-lobby portal.', href: `${ARCH}/layers/#entry` },
  Core: { desc: 'Receives, authorises, queues, runs and records every job. The same for everyone.', href: `${ARCH}/layers/#core` },
  Mods: { desc: 'What the factory can do, one plug-in per software stack. New capability is a new mod, never a fork.', href: `${ARCH}/layers/#mods` },
  Infrastructure: { desc: 'On-premises, open APIs only. The same for everyone.', href: `${ARCH}/layers/#infrastructure` },
  Targets: { desc: 'Where the software under test runs: virtual targets, the simulated world and bench boards.', href: `${ARCH}/layers/#targets` },

  // The reference car and cockpit.
  QNX: { desc: 'The safety side of the reference cockpit: the radar ECU on QNX, under the S-CORE launch and health managers.', href: COCKPIT },
  'S-CORE': { desc: 'Eclipse S-CORE is the middleware of the reference cockpit.', href: COCKPIT },
  AOSP: { desc: 'AOSP Display Safety runs the cluster of the reference cockpit.', href: COCKPIT },
  'Zenoh bus': { desc: 'Carries the vehicle signals of the simulated world.', href: COCKPIT },
  'Zenoh ⇄ SOME/IP': { desc: 'The bridge that talks to the ECUs over SOME/IP.', href: COCKPIT },
  'S-CORE cruise': { desc: 'S-CORE cruise control and VCU, as virtual ECUs.', href: COCKPIT },
  'Cluster VM': { desc: 'Safety monitor and cluster UI. It keeps running when the infotainment VM hangs.', href: COCKPIT },
  'Infotainment VM': { desc: 'DriverUI and apps. A hang here never freezes the cluster.', href: COCKPIT },
  'QNX Hypervisor host': { desc: 'Runs the S-CORE launch manager and health monitor, and supervises the radar ECU.', href: COCKPIT },
  'Radar fusion ECU': { desc: 'Runs on QNX and computes the warning level from the distance.', href: COCKPIT },
  'Freshness gateway': { desc: 'Marks radar data stale when the sensor goes away, so the cluster never shows an old value.', href: COCKPIT },
  'Rich guest': { desc: 'The non-safety domain. If it hangs, the QNX host keeps the safety functions running.', href: COCKPIT },
  'Radar data': { desc: 'The distance from the simulated world.', href: COCKPIT },
  'Data still fresh?': { desc: 'The freshness gateway decides, on the QNX side, whether the data is still valid.', href: COCKPIT },
  'Cluster shows|the warning level': { desc: 'Fresh data: the cluster shows the warning level, 0 to 3.', href: COCKPIT },
  'Cluster shows|"radar unavailable"': { desc: 'Stale data: the cluster shows "radar unavailable" instead of an old value.', href: COCKPIT },

  // Deployment profiles.
  Laptop: { desc: 'A single machine with a small Kubernetes cluster and a board on the desk. Proves function, not availability.', href: PROFILES },
  'Small lab': { desc: 'Three servers with a replicated, write-once object store and a bench PC as the hardware-in-the-loop worker.', href: PROFILES },
  'Data centre': { desc: 'Dedicated node pools for build, remote execution, virtual ECUs and simulation, with quotas per tenant.', href: PROFILES },
  Fleet: { desc: 'A central site, bench sites as peers, supplier sites with their own installation, air-gapped sites through signed bundles.', href: PROFILES },
  'Central site': { desc: 'Holds the evidence and the images for the fleet.', href: PROFILES },
  'Bench site': { desc: 'A site with benches, working as a peer of the central site.', href: PROFILES },
  'Supplier site': { desc: 'A supplier with its own installation; evidence is exchanged between installations, with supplier IP protected.', href: PROFILES },
  'Air-gapped site': { desc: 'A site with no network link, fed through signed bundles.', href: PROFILES },

  // Block diagram chips not covered above.
  'GitHub pull request': { desc: 'Opens the flow; it gets one required check per rung of the test ladder.', href: `${HIW}/github/` },
  'officina CLI': { desc: 'Command-line client: log in, submit, wait, logs, artefacts, scenarios, evidence.', href: `${HIW}/core/` },
  'officina-lobby': { desc: 'Web portal: tools, administration, one page per mod and the live run view.', href: `${HIW}/core/` },
  'Live run view': { desc: 'Cluster, infotainment and world side by side, with a live verdict.', href: `${ARCH}/layers/#entry` },
  'Argo Events + Workflows': { desc: 'The only job engine: events start workflows, and every job runs in Argo Workflows.', href: `${HIW}/workflows/` },
  Kueue: { desc: 'Sets quotas and admits a job only when the licences it needs are available.', href: `${HIW}/workflows/#admission` },
  'officina-mirror · stash': { desc: 'Mirrors for offline sites, and Bazel remote cache and execution.', href: `${HIW}/build/` },
  'officina-radar': { desc: 'Metrics, logs, traces and dashboards.', href: `${ARCH}/layers/#core` },
  'officina-deck': { desc: 'Browser workspaces and devcontainers.', href: `${ARCH}/layers/#core` },
  'officina-forge-qnx': { desc: 'QNX images and hypervisor configurations.', href: `${HIW}/build/` },
  'officina-forge-aaos': { desc: 'Android Automotive builds, CTS and VTS.', href: `${HIW}/build/` },
  Simulation: { desc: 'Hosts X-Verse co-simulation, with CARLA and scenario runners.', href: `${HIW}/simulation/` },
  'Cilium + Gateway API': { desc: 'Network and ingress for the cluster.', href: '/docs/reference/network/' },
  'Rook-Ceph': { desc: 'Block storage and S3 with object lock, for evidence that cannot be changed.', href: DOCS_COMPONENTS },
  Harbor: { desc: 'The registry for signed images.', href: DOCS_COMPONENTS },
  'OpenBao + ESO': { desc: 'Secrets and PKI, delivered to workloads with External Secrets.', href: DOCS_COMPONENTS },
  Keycloak: { desc: 'Identity and single sign-on over OIDC; roles come from groups.', href: '/docs/reference/roles/' },
  KubeVirt: { desc: 'Virtual machines as pods. Planned.', href: `${HIW}/reference-stack/` },
  'Node pools': { desc: 'Pools for build, virtual ECUs, simulation and real-time hardware in the loop.', href: '/docs/reference/node-pools/' },
  'QNX Hypervisor in QEMU/KVM': { desc: 'The QNX Hypervisor with its guests, virtual.', href: `${HIW}/simulation/` },
  'Bench boards': { desc: 'Physical ECUs on a leased bench.', href: `${HIW}/hardware-in-the-loop/` },
};

export const lookup = (label: string, sub?: string): Entry | undefined => (sub && g[`${label}|${sub}`]) || g[label];
