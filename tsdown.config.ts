import { defineConfig } from "tsdown";

const tsdownConfig = defineConfig([
  {
    entry: "src/iconv-nano.ts",
    deps: {
      onlyBundle: ["iconv-nano"],
      alwaysBundle: ["iconv-nano"],
    },
  },
  {
    entry: "src/iconv-lite.ts",
    deps: {
      onlyBundle: ["iconv-lite", "safer-buffer"],
      alwaysBundle: ["iconv-lite"],
    },
  },
]);

export default tsdownConfig;
