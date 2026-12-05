# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
FROM ghcr.io/astral-sh/uv:bookworm-slim

# Copy the project into the image
ADD . /app

# Sync the project into a new environment, asserting the lockfile is up to date
WORKDIR /app
RUN uv sync --locked

CMD ["uv", "run", "start_proxy.py"]
