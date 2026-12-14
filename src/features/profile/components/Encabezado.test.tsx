// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import type { Perfil } from "../types";
import Encabezado from "./Encabezado";

afterEach(cleanup);

const base: Perfil = {
  nickname: "ana",
  perfumeCount: 2,
  followerCount: 1,
  followingCount: 0,
  collection: [],
  showCollection: true,
  favoritePerfume: null,
  isPremium: false,
  communityStreakRank: null,
};

it("no muestra distintivos cuando no los hay", () => {
  render(<Encabezado perfil={base} />);

  expect(screen.queryByText("Premium")).toBeNull();
  expect(screen.queryByText(/en rachas/)).toBeNull();
});

it("muestra Premium y el puesto en rachas", () => {
  render(<Encabezado perfil={{ ...base, isPremium: true, communityStreakRank: 3 }} />);

  expect(screen.getByText("Premium")).toBeDefined();
  expect(screen.getByText("#3 en rachas")).toBeDefined();
});
