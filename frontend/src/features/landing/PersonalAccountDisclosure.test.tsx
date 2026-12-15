import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { PersonalAccountDisclosure } from "./PersonalAccountDisclosure";

it("offers distinct account privacy information and an approved private address", async () => {
  const user = userEvent.setup();
  render(<PersonalAccountDisclosure />);
  await user.click(screen.getByText("Personal Account privacy and support"));
  expect(screen.getByText(/Amazon Cognito handles sign-in/)).toBeVisible();
  expect(screen.getByText(/Backup and operational log copies/)).toBeVisible();
  expect(screen.getByText(/Full export and account deletion require recent sign-in/)).toBeVisible();
  expect(screen.getByRole("link", { name: "hireflux.support@proton.me" })).toHaveAttribute(
    "href", "mailto:hireflux.support@proton.me",
  );
  expect(screen.getAllByRole("link")).toHaveLength(1);
});
