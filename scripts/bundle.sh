#!/usr/bin/env bash

# Script to build and bundle FMD Server.
# This script should produce reproducible ZIPs (if the same version of Go is used!).

export LC_ALL=C # Reproducibility

set -eu

REF=${1-}

if [[ -z "$REF" ]]; then
    echo "Error: missing git ref to build" >&2
    echo "Usage: $0 <git-ref>" >&2
    exit 1
fi

ZIPNAME="fmd-server-${REF}.zip"
HASHNAME="fmd-server-${REF}.zip.sha256sum"

OUTDIR="$PWD"
BUILDDIR=/tmp/fmdbuild

# -f is needed because some of git's file a write-protected by default
rm -rf $BUILDDIR || true
mkdir $BUILDDIR
pushd $BUILDDIR

# Do a clean checkout to avoid that uncomitted files sneak into the build
git clone --quiet "https://gitlab.com/fmd-foss/fmd-server.git" fmd-server
pushd fmd-server
git checkout --quiet "$REF"

# Reproducibility: Disable cgo.
# cgo use glibc, which will result in different binaries when compiled on different OSes.
export CGO_ENABLED=0
export GOOS=linux

# Build web frontend first (required for Go embed)
echo "Building web frontend..."
pushd web
export NODE_ENV=production
pnpm install --frozen-lockfile
pnpm build
popd

# go tool dist list
for ARCH in "amd64" "arm" "arm64"; do
    export GOARCH=$ARCH

    # Reproducibility: Trim metadata.
    # https://xnacly.me/posts/2023/go-metadata/
    echo "Compiling Go for GOOS=$GOOS GOARCH=$GOARCH..."
    go build -ldflags="-w -s -buildid=" -trimpath -tags sqlite3_flock -o "fmd-server-$GOARCH"
    go build -ldflags="-w -s -buildid=" -trimpath -tags sqlite3_flock -o "fmd-server-ctl-$GOARCH" ./ctl
done

# Reproducibility: Include go version in ZIP.
go version | cut -d " " -f 3 > goversion.txt

# Reproducibility: Workaround to recursively include files in web/.
# We cannot use "zip -r" because on some systems, this includes depth-first while on other
# systems it does breadth-first. This results in different orderings in the ZIP file.
WEBFILES=$(find web/dist/ -type f | sort --stable | tr '\n' ' ')

# Reproducibility: Set the timestamp of all files to the timestamp of the commit from which we build
GITTIME=$(git log -1 --format="%aI")
find . -type f -exec touch -d "$GITTIME" {} +

# Reproducibility: normalize file permissions (different build systems can have a different umask)
find . -type f -exec chmod 640 {} \;
find . -type d -exec chmod 750 {} \;

echo "Zipping file..."

# Package all files
# Shellcheck ignore reason: we need the variable to split words by string
# shellcheck disable=SC2086
# Reproducibility: Fix timezone.
# Reproducibility: Use -X to remove subfields such as 0x7875.
TZ=utc zip -X "$ZIPNAME" \
    fmd-server-amd64 \
    fmd-server-arm \
    fmd-server-arm64 \
    fmd-server-ctl-amd64 \
    fmd-server-ctl-arm \
    fmd-server-ctl-arm64 \
    $WEBFILES \
    config.example.yml \
    certs/gen_cert.sh \
    LICENSE \
    nginx-example.conf \
    goversion.txt

cp "$ZIPNAME" "$OUTDIR"

# Output integrity checksum
sha256sum "$ZIPNAME" > "$OUTDIR/$HASHNAME"

popd
popd

rm -rf $BUILDDIR
