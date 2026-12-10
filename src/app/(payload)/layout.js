
import config from "@payload-config";
import { RootLayout } from "@payloadcms/next/layouts";
import { handleServerFunctions } from "@payloadcms/next/layouts";
import { importMap } from "./admin/importMap.js";

import "@payloadcms/next/css";


const serverFunction = async (args) => {
  "use server";
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
};

export default function PayloadLayout({ children }) {
  return RootLayout({
    children,
    config,
    importMap,
    serverFunction,
  });
}
