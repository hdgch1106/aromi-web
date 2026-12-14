// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import FavoritoBoton from "./FavoritoBoton";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it("marca y desmarca el favorito al hacer clic", () => {
  render(<FavoritoBoton perfumeId="p1" />);
  const boton = screen.getByRole("button");

  expect(boton.textContent).toContain("☆");
  fireEvent.click(boton);
  expect(boton.textContent).toContain("★");
  fireEvent.click(boton);
  expect(boton.textContent).toContain("☆");
});

it("recuerda el favorito al volver a dibujar, solo para ese perfume", () => {
  render(<FavoritoBoton perfumeId="p1" />);
  fireEvent.click(screen.getByRole("button"));
  cleanup(); // como recargar la página

  render(<FavoritoBoton perfumeId="p1" />);
  expect(screen.getByRole("button").textContent).toContain("★");
  cleanup();

  render(<FavoritoBoton perfumeId="p2" />);
  expect(screen.getByRole("button").textContent).toContain("☆");
});
