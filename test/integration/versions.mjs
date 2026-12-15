/*
 * Copyright Fastly, Inc.
 * Licensed under the MIT license. See LICENSE file for details.
 */

import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The combinations of @fastly/js-compute and hono that the integration tests
// build and run against: the minimum supported SDK 3.x (also the latest 3.x)
// and the minimum supported SDK 4.x, each with the latest hono 4.x and the
// latest hono 5.x.
// Pinned so that runs are reproducible; bump them when new versions ship.
const DEFAULT_TARGETS = [
  { sdk: '3.46.0', hono: '4.13.24' },
  { sdk: '3.46.0', hono: '5.0.0' },
  { sdk: '4.0.1', hono: '4.13.24' },
  { sdk: '4.0.1', hono: '5.0.0' },
];

// Set SDK_VERSIONS and/or HONO_VERSIONS (comma-separated versions or ranges) to
// override, e.g. SDK_VERSIONS="^3,^4" HONO_VERSIONS="^4,^5". The tests then run
// each SDK version with each hono version. If only one of the two is set, the
// other is the list of versions in DEFAULT_TARGETS. A variable that is empty or
// has only commas and spaces is the same as an unset variable.
function parseList(value) {
  const list = (value ?? '').split(',')
    .map((version) => version.trim())
    .filter((version) => version !== '');
  return list.length > 0 ? list : undefined;
}

function defaultVersions(key) {
  return [...new Set(DEFAULT_TARGETS.map((target) => target[key]))];
}

// The hono versions in DEFAULT_TARGETS. CI (ci.yaml) runs the type checks and
// unit tests once for each of these versions.
export const DEFAULT_HONO_VERSIONS = defaultVersions('hono');

const sdkVersions = parseList(process.env.SDK_VERSIONS);
const honoVersions = parseList(process.env.HONO_VERSIONS);

export const TARGETS = (sdkVersions == null && honoVersions == null)
  ? DEFAULT_TARGETS
  : (sdkVersions ?? defaultVersions('sdk')).flatMap((sdk) =>
      (honoVersions ?? defaultVersions('hono')).map((hono) => ({ sdk, hono })));

// Scratch directory for the packed tarball and per-target app builds (gitignored).
export const WORK_DIR = join(dirname(fileURLToPath(import.meta.url)), '.work');

// Where the app for a target is installed and built.
export function targetWorkDir({ sdk, hono }) {
  const safe = (version) => version.replace(/[^\w.]/g, '_');
  return join(WORK_DIR, `sdk-${safe(sdk)}-hono-${safe(hono)}`);
}
