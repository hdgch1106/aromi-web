// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import FavoritoBoton from "./FavoritoBoton";

afterEach(cleanup);

it("marca y desmarca el favorito al hacer clic", () => {
  render(<FavoritoBoton />);
  const boton = screen.getByRole("button");

  expect(boton.textContent).toContain("☆");
  fireEvent.click(boton);
  expect(boton.textContent).toContain("★");
  fireEvent.click(boton);
  expect(boton.textContent).toContain("☆");
});
