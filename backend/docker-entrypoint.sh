#!/bin/sh
set -eu

/server migrate up
exec /server runserver "$@"
