import { defineConfig } from "@tarojs/cli";

export default defineConfig({
  plugins: [
    "@tarojs/plugin-platform-h5",
    "@tarojs/plugin-platform-weapp",
    "@tarojs/plugin-framework-react",
  ],
  projectName: "study-hero-taro",
  date: "2026-01-08",
  designWidth: 750,
  deviceRatio: {
    375: 2,
    640: 2.34,
    750: 1,
    828: 1.81,
  },
  sourceRoot: "src",
  outputRoot: "dist",
  copy: {
    patterns: [{ from: "src/assets", to: "dist/assets" }],
    options: {},
  },
  framework: "react",
  compiler: "webpack5",
  h5: {
    publicPath: "/",
    esnextModules: ["@tarojs/components"],
    router: {
      mode: "hash",
    },
    webpackChain(chain) {
      chain.merge({
        ignoreWarnings: [
          /You don't need `webpackExports` if the usage of dynamic import is statically analyse-able/,
        ],
      });
    },
  },
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
      url: {
        enable: true,
        config: {
          limit: 10240,
        },
      },
    },
  },
});
