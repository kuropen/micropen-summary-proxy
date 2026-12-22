FROM public.ecr.aws/awsguru/aws-lambda-adapter:1.1.0 AS aws-lambda-adapter

FROM oven/bun:1.5.0-debian AS base

WORKDIR "/var/task"

FROM base AS builder

COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile

COPY . ./

RUN bun compile src/index.ts --outfile dist/summary-proxy

FROM base AS runner

ENV PORT=8080
WORKDIR "/var/task"

COPY --from=aws-lambda-adapter /lambda-adapter /opt/extensions/lambda-adapter
COPY --from=builder /var/task/dist/summary-proxy /var/task/summary-proxy

ENTRYPOINT ["/var/task/summary-proxy"]
