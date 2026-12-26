
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ChartCard from "./components/ChartCard";

describe("ChartCard Component", () => {
  it("displays the chart title and content", () => {
    render(
      <ChartCard title="Department Performance">
        <p>Chart content</p>
      </ChartCard>
    );

    expect(
      screen.getByText("Department Performance")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Chart content")
    ).toBeInTheDocument();
  });
});
