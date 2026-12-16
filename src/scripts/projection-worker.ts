import { project, type Projection } from "../lib/local-analysis";
self.onmessage = (event: MessageEvent<Projection>) => {
  try {
    self.postMessage({ report: project(event.data) });
  } catch (error) {
    self.postMessage({
      error:
        error instanceof Error ? error.message : "Não foi possível simular.",
    });
  }
};
