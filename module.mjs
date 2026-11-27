// @ts-check
import { appRoot } from "@prisma/composer";
import myProjectService from "./service.mjs";

export default appRoot("prisma-postgres-cerise-grass", ({ provision }) => {
  provision(myProjectService, { id: "myproject" });
});
