import type { Bindings } from "../src/index";

declare global {
  namespace Cloudflare {
    // What `env` from "cloudflare:test" holds: the Worker's own bindings. Only an interface
    // can merge into the library's Env, so a type alias would not work here.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface Env extends Bindings {}
  }
}
