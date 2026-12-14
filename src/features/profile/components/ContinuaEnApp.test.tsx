// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import ContinuaEnApp from "./ContinuaEnApp";

afterEach(cleanup);

it("abre en la app el perfil que se está viendo", () => {
  render(<ContinuaEnApp nickname="milko" />);
  const enlace = screen.getByRole("link", { name: "Ver perfil en Aromi" });

  expect(enlace.getAttribute("href")).toBe("aromi://miaromi.app/u/milko");
});
