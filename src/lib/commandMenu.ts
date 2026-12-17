// Tiny shared module so the header can open the menu without pulling its code into the page.
export const OPEN_COMMAND_MENU = "open-command-menu";
export const openCommandMenu = () => window.dispatchEvent(new Event(OPEN_COMMAND_MENU));
