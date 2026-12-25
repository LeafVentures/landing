export { absenderAus, innerhalbDerGrenze } from "./grenze";

export const istEmailAdresse = (text: string): boolean => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>.]{2,}$/.test(text);
