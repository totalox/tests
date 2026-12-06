import request from "supertest";
import { beforeEach, vi } from "vitest";
import { app } from "../server/app";

export function httpRequest() {
  return request(app);
}

export function setupHttpTestEnvironment() {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });
}
