import { UnifiedViteWeappTailwindcssPlugin } from "weapp-tailwindcss/vite";
import { TDesignResolver } from "weapp-vite/auto-import-components/resolvers";
import { defineConfig } from "weapp-vite/config";

export default defineConfig({
  weapp: {
    srcRoot: "src",
    enhance: {
      autoImportComponents: {
        globs: ["components/**/*"],
        resolvers: [TDesignResolver()],
        output: false,
      },
    },
    generate: {
      extensions: {
        js: "ts",
        wxss: "scss",
      },
      dirs: {
        component: "src/components",
        page: "src/pages",
      },
      filenames: {
        component: "index",
        page: "index",
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ["legacy-js-api", "import"],
      },
    },
  },
  plugins: [
    UnifiedViteWeappTailwindcssPlugin({
      rem2rpx: true,
    }),
  ],
});
