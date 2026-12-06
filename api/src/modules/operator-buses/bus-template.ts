// Predefined seat layouts an operator can choose from when adding a bus.
// "A" is a seat and "." is the aisle.
export interface BusTemplate {
  id: string;
  name: string;
  seatsLeft: number;
  seatsRight: number;
  rows: number;
}

export const BUS_TEMPLATES: BusTemplate[] = [
  { id: "2x2-9", name: "2 + 2, 9 rows", seatsLeft: 2, seatsRight: 2, rows: 9 },
  { id: "2x2-10", name: "2 + 2, 10 rows", seatsLeft: 2, seatsRight: 2, rows: 10 },
  { id: "2x2-11", name: "2 + 2, 11 rows", seatsLeft: 2, seatsRight: 2, rows: 11 },
  { id: "2x1-10", name: "2 + 1, 10 rows", seatsLeft: 2, seatsRight: 1, rows: 10 },
  { id: "2x1-12", name: "2 + 1, 12 rows", seatsLeft: 2, seatsRight: 1, rows: 12 },
];

export const findTemplate = (id: unknown) => BUS_TEMPLATES.find((template) => template.id === id);

export const buildLayout = ({ rows, seatsLeft, seatsRight }: BusTemplate) => {
  const row = "A".repeat(seatsLeft) + "." + "A".repeat(seatsRight);
  return Array.from({ length: rows }, () => row);
};

export const toTemplateResponse = (template: BusTemplate) => ({
  id: template.id,
  name: template.name,
  layout: buildLayout(template),
  seatCount: template.rows * (template.seatsLeft + template.seatsRight),
});

// Names every seat by row number and position: "1A", "1B", "1C", "1D", "2A", ...
// The aisle is null.
export const buildSeatRows = (layout: string[]) =>
  layout.map((row, rowIndex) => {
    let seatIndex = 0;
    return [...row].map((cell) =>
      cell === "." ? null : `${rowIndex + 1}${String.fromCharCode(65 + seatIndex++)}`
    );
  });
