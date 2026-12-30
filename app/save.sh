#!/bin/sh
# Copies the source and the built page to the project's shared folder
rm -rf /mnt/project-files/app/src && mkdir -p /mnt/project-files/app/src/screens /mnt/project-files/app/dist /mnt/project-files/app/test
cp src/*.* /mnt/project-files/app/src/ && cp src/screens/* /mnt/project-files/app/src/screens/ && cp build.mjs package.json package-lock.json save.sh /mnt/project-files/app/ && cp dist/index.html /mnt/project-files/app/dist/ && cp -r test/. /mnt/project-files/app/test/ && mkdir -p /mnt/project-files/app/tools && cp tools/* /mnt/project-files/app/tools/ && mkdir -p /mnt/project-files/app/matcher && cp matcher/* /mnt/project-files/app/matcher/; [ -f README.md ] && cp README.md /mnt/project-files/app/; true
