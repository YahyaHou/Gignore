import stringWidth from "string-width";

function getMaxWidthAndColumns(
  list: string[],
  terminalWidth: number
): [number, number] {
  let maxWidth = 0;

  for (const item of list) {
    const width = stringWidth(item);
    if (width > maxWidth) {
      maxWidth = width;
    }
  }

  const columns = Math.floor((terminalWidth + 1) / (maxWidth + 1)) || 1;
  return [maxWidth, columns];
}

export function printInColumns(list: string[], terminalWidth: number): void {
  const [maxWidth, columns] = getMaxWidthAndColumns(list, terminalWidth);

  for (let index = 0; index < list.length; index += 1) {
    const item = list[index];
    const itemWidth = stringWidth(item);
    const spaces = " ".repeat(Math.max(0, maxWidth - itemWidth));
    process.stdout.write(item + spaces);

    if (index % columns === columns - 1 || index === list.length - 1) {
      process.stdout.write("\n");
    } else {
      process.stdout.write(" ");
    }
  }
}
