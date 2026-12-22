/* qnvo-load-env */
(() => {
  const fs = require("fs");
  const path = require("path");
  const apply = (file, preferFile) => {
    const full = path.join(process.cwd(), file);
    if (!fs.existsSync(full)) return;
    for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq < 1) continue;
      const key = trimmed.slice(0, eq).trim();
      if (!key) continue;
      let value = trimmed.slice(eq + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      const existing = (process.env[key] || "").trim();
      if (existing && !preferFile) continue;
      if (!preferFile && existing) continue;
      if (preferFile || !existing) process.env[key] = value;
    }
  };
  apply(".env", false);
  apply(".env.local", true);
})();
const path = require('path')

const dir = path.join(__dirname)

process.env.NODE_ENV = 'production'
process.chdir(__dirname)

const currentPort = parseInt(process.env.PORT, 10) || 3000
const hostname = process.env.HOSTNAME || '0.0.0.0'

let keepAliveTimeout = parseInt(process.env.KEEP_ALIVE_TIMEOUT, 10)
const nextConfig = {"env":{},"webpack":null,"eslint":{"ignoreDuringBuilds":false},"typescript":{"ignoreBuildErrors":false,"tsconfigPath":"tsconfig.json"},"typedRoutes":false,"distDir":"./.next","cleanDistDir":true,"assetPrefix":"","cacheMaxMemorySize":52428800,"configOrigin":"next.config.ts","useFileSystemPublicRoutes":true,"generateEtags":true,"pageExtensions":["tsx","ts","jsx","js"],"poweredByHeader":false,"compress":true,"images":{"deviceSizes":[640,750,828,1080,1200],"imageSizes":[64,96,128,256,384],"path":"/_next/image/","loader":"default","loaderFile":"","domains":[],"disableStaticImages":false,"minimumCacheTTL":2592000,"formats":["image/avif","image/webp"],"maximumResponseBody":50000000,"dangerouslyAllowSVG":false,"contentSecurityPolicy":"script-src 'none'; frame-src 'none'; sandbox;","contentDispositionType":"attachment","remotePatterns":[],"unoptimized":false},"devIndicators":false,"onDemandEntries":{"maxInactiveAge":60000,"pagesBufferLength":5},"amp":{"canonicalBase":""},"basePath":"","sassOptions":{},"trailingSlash":true,"i18n":null,"productionBrowserSourceMaps":false,"excludeDefaultMomentLocales":true,"serverRuntimeConfig":{},"publicRuntimeConfig":{},"reactProductionProfiling":false,"reactStrictMode":true,"reactMaxHeadersLength":6000,"httpAgentOptions":{"keepAlive":true},"logging":{},"compiler":{},"expireTime":31536000,"staticPageGenerationTimeout":60,"output":"standalone","modularizeImports":{"@mui/icons-material":{"transform":"@mui/icons-material/{{member}}"},"lodash":{"transform":"lodash/{{member}}"}},"outputFileTracingRoot":"/home/runner/work/qnvotech/qnvotech","allowedDevOrigins":["127.0.0.1","localhost"],"experimental":{"useSkewCookie":false,"cacheLife":{"default":{"stale":300,"revalidate":900,"expire":4294967294},"seconds":{"stale":30,"revalidate":1,"expire":60},"minutes":{"stale":300,"revalidate":60,"expire":3600},"hours":{"stale":300,"revalidate":3600,"expire":86400},"days":{"stale":300,"revalidate":86400,"expire":604800},"weeks":{"stale":300,"revalidate":604800,"expire":2592000},"max":{"stale":300,"revalidate":2592000,"expire":4294967294}},"cacheHandlers":{},"cssChunking":true,"multiZoneDraftMode":false,"appNavFailHandling":false,"prerenderEarlyExit":true,"serverMinification":true,"serverSourceMaps":false,"linkNoTouchStart":false,"caseSensitiveRoutes":false,"clientSegmentCache":false,"clientParamParsing":false,"dynamicOnHover":false,"preloadEntriesOnStart":true,"clientRouterFilter":true,"clientRouterFilterRedirects":false,"fetchCacheKeyPrefix":"","middlewarePrefetch":"flexible","optimisticClientCache":true,"manualClientBasePath":false,"cpus":3,"memoryBasedWorkersCount":false,"imgOptConcurrency":null,"imgOptTimeoutInSeconds":7,"imgOptMaxInputPixels":268402689,"imgOptSequentialRead":null,"isrFlushToDisk":true,"workerThreads":false,"optimizeCss":false,"nextScriptWorkers":false,"scrollRestoration":false,"externalDir":false,"disableOptimizedLoading":false,"gzipSize":true,"craCompat":false,"esmExternals":true,"fullySpecified":false,"swcTraceProfiling":false,"forceSwcTransforms":false,"largePageDataBytes":128000,"typedEnv":false,"parallelServerCompiles":false,"parallelServerBuildTraces":false,"ppr":false,"authInterrupts":false,"webpackMemoryOptimizations":false,"optimizeServerReact":true,"viewTransition":false,"routerBFCache":false,"removeUncaughtErrorAndRejectionListeners":false,"validateRSCRequestHeaders":false,"staleTimes":{"dynamic":0,"static":300},"serverComponentsHmrCache":true,"staticGenerationMaxConcurrency":8,"staticGenerationMinPagesPerWorker":25,"cacheComponents":false,"inlineCss":false,"useCache":false,"globalNotFound":false,"devtoolSegmentExplorer":true,"browserDebugInfoInTerminal":false,"optimizeRouterScrolling":false,"middlewareClientMaxBodySize":10485760,"optimizePackageImports":["zod","sweetalert2","lucide-react","date-fns","lodash-es","ramda","antd","react-bootstrap","ahooks","@ant-design/icons","@headlessui/react","@headlessui-float/react","@heroicons/react/20/solid","@heroicons/react/24/solid","@heroicons/react/24/outline","@visx/visx","@tremor/react","rxjs","@mui/material","@mui/icons-material","recharts","react-use","effect","@effect/schema","@effect/platform","@effect/platform-node","@effect/platform-browser","@effect/platform-bun","@effect/sql","@effect/sql-mssql","@effect/sql-mysql2","@effect/sql-pg","@effect/sql-sqlite-node","@effect/sql-sqlite-bun","@effect/sql-sqlite-wasm","@effect/sql-sqlite-react-native","@effect/rpc","@effect/rpc-http","@effect/typeclass","@effect/experimental","@effect/opentelemetry","@material-ui/core","@material-ui/icons","@tabler/icons-react","mui-core","react-icons/ai","react-icons/bi","react-icons/bs","react-icons/cg","react-icons/ci","react-icons/di","react-icons/fa","react-icons/fa6","react-icons/fc","react-icons/fi","react-icons/gi","react-icons/go","react-icons/gr","react-icons/hi","react-icons/hi2","react-icons/im","react-icons/io","react-icons/io5","react-icons/lia","react-icons/lib","react-icons/lu","react-icons/md","react-icons/pi","react-icons/ri","react-icons/rx","react-icons/si","react-icons/sl","react-icons/tb","react-icons/tfi","react-icons/ti","react-icons/vsc","react-icons/wi"],"trustHostHeader":false,"isExperimentalCompile":false},"htmlLimitedBots":".*","bundlePagesRouterDependencies":false,"configFileName":"next.config.ts","skipTrailingSlashRedirect":true,"turbopack":{"root":"/home/runner/work/qnvotech/qnvotech"},"_originalRedirects":[{"source":"/privacy-policy","destination":"/privacy/","statusCode":301},{"source":"/privacy-policy/","destination":"/privacy/","statusCode":301},{"source":"/terms-of-use","destination":"/terms/","statusCode":301},{"source":"/terms-of-use/","destination":"/terms/","statusCode":301},{"source":"/accessibility-statement","destination":"/accessibility/","statusCode":301},{"source":"/accessibility-statement/","destination":"/accessibility/","statusCode":301},{"source":"/cookie-policy","destination":"/cookies/","statusCode":301},{"source":"/cookie-policy/","destination":"/cookies/","statusCode":301},{"source":"/cookies-policy","destination":"/cookies/","statusCode":301},{"source":"/cookies-policy/","destination":"/cookies/","statusCode":301},{"source":"/security.txt","destination":"/.well-known/security.txt","statusCode":301},{"source":"/process","destination":"/how-we-deliver/","statusCode":301},{"source":"/process/","destination":"/how-we-deliver/","statusCode":301},{"source":"/services/ai-agents","destination":"/services/ai-agent-development/","statusCode":301},{"source":"/services/ai-agents/","destination":"/services/ai-agent-development/","statusCode":301},{"source":"/services/erp-development","destination":"/services/erp-solutions/","statusCode":301},{"source":"/services/erp-development/","destination":"/services/erp-solutions/","statusCode":301},{"source":"/services/ai-automation-services","destination":"/services/ai-automation/","statusCode":301},{"source":"/services/ai-automation-services/","destination":"/services/ai-automation/","statusCode":301},{"source":"/services/web-development-services","destination":"/services/web-development/","statusCode":301},{"source":"/services/web-development-services/","destination":"/services/web-development/","statusCode":301},{"source":"/services/custom-software-development","destination":"/services/enterprise-software-development/","statusCode":301},{"source":"/services/custom-software-development/","destination":"/services/enterprise-software-development/","statusCode":301},{"source":"/services/technical-seo-audit","destination":"/services/technical-seo/","statusCode":301},{"source":"/services/technical-seo-audit/","destination":"/services/technical-seo/","statusCode":301},{"source":"/index.html","destination":"/","statusCode":301},{"source":"/about.html","destination":"/about/","statusCode":301},{"source":"/contact.html","destination":"/contact/","statusCode":301},{"source":"/insights.html","destination":"/insights/","statusCode":301},{"source":"/services.html","destination":"/services/","statusCode":301},{"source":"/services/calling-agent.html","destination":"/services/ai-agent-development/","statusCode":301},{"source":"/services/websites.html","destination":"/services/web-development/","statusCode":301},{"source":"/services/automation.html","destination":"/services/ai-automation/","statusCode":301},{"source":"/services/free-website-audit","destination":"/free-website-audit/","statusCode":301},{"source":"/services/free-website-audit/","destination":"/free-website-audit/","statusCode":301},{"source":"/services/saas-product-development","destination":"/services/saas-development/","statusCode":301},{"source":"/services/saas-product-development/","destination":"/services/saas-development/","statusCode":301},{"source":"/products/ayrochat","destination":"/products/qnvochat/","statusCode":301},{"source":"/products/ayrochat/","destination":"/products/qnvochat/","statusCode":301},{"source":"/products/ayrolink","destination":"/products/qnvolink/","statusCode":301},{"source":"/products/ayrolink/","destination":"/products/qnvolink/","statusCode":301},{"source":"/products/ayrovoice","destination":"/products/qnvovoice/","statusCode":301},{"source":"/products/ayrovoice/","destination":"/products/qnvovoice/","statusCode":301}]}

process.env.__NEXT_PRIVATE_STANDALONE_CONFIG = JSON.stringify(nextConfig)

require('next')
const { startServer } = require('next/dist/server/lib/start-server')

if (
  Number.isNaN(keepAliveTimeout) ||
  !Number.isFinite(keepAliveTimeout) ||
  keepAliveTimeout < 0
) {
  keepAliveTimeout = undefined
}

startServer({
  dir,
  isDev: false,
  config: nextConfig,
  hostname,
  port: currentPort,
  allowRetry: false,
  keepAliveTimeout,
}).catch((err) => {
  console.error(err);
  process.exit(1);
});